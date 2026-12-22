import React, { useState } from "react";
import { GRUPPER, omraaderI } from "./data.js";
import { useGemt } from "./gem.js";

/*
  Gruppearbejde uden server: teksterne gemmes aldrig hos os, så gruppen deler
  dem ved at sende hinanden en tekstkode (Teams, mail, besked). Koden indeholder
  kun de afsnit, den studerende selv har fået tildelt.
*/
const START = "RA1:";
export function pak(data) {
  const b = new TextEncoder().encode(JSON.stringify(data));
  let s = "";
  b.forEach((x) => { s += String.fromCharCode(x); });
  return START + btoa(s);
}
export function pakUd(kode) {
  const ren = String(kode).replace(/\s+/g, "");
  const i = ren.indexOf(START);
  if (i === -1) return null;
  try {
    const bytes = Uint8Array.from(atob(ren.slice(i + START.length)), (c) => c.charCodeAt(0));
    const d = JSON.parse(new TextDecoder().decode(bytes));
    return d && typeof d.afsnit === "object" && d.afsnit ? d : null;
  } catch { return null; }
}

export default function Gruppe({ c, bruger, svar, setSvar }) {
  const [g, setG] = useGemt(bruger, "gruppe", {});
  const [kode, setKode] = useState("");
  const [besked, setBesked] = useState("");
  const [vis, setVis] = useState("");
  const omr = omraaderI(c);
  const mine = omr.filter((k) => g[k] === undefined || g[k].trim() === "" || g[k].trim().toLowerCase() === bruger.navn.toLowerCase());
  const harMit = omr.some((k) => (g[k] || "").trim().toLowerCase() === bruger.navn.toLowerCase());
  const skrevet = (k) => Object.values(svar[`${c.id}:${k}`] || {}).some((t) => String(t).trim());
  const modtaget = kode.trim() ? pakUd(kode) : null;

  async function kopier() {
    const del = (harMit ? mine.filter((k) => (g[k] || "").trim()) : omr).filter(skrevet);
    if (!del.length) { setBesked("Du har ikke skrevet noget på dine områder endnu."); return; }
    const t = pak({ caseId: c.id, navn: bruger.navn, afsnit: Object.fromEntries(del.map((k) => [k, svar[`${c.id}:${k}`]])) });
    try { await navigator.clipboard.writeText(t); setBesked(`Koden med ${del.length === 1 ? "dit afsnit" : `dine ${del.length} afsnit`} er kopieret. Send den til gruppen.`); setVis(""); }
    catch { setVis(t); setBesked("Markér koden herunder, og kopiér den."); }
  }
  function hent(k) {
    const x = modtaget.afsnit[k];
    const ren = Object.fromEntries(["t1", "t2", "t3"].map((t) => [t, String(x?.[t] ?? "").slice(0, 3000)]));
    setSvar((s) => ({ ...s, [`${c.id}:${k}`]: ren }));
    setBesked(`${GRUPPER[k].navn} fra ${modtaget.navn} er hentet.`);
  }

  return (
    <details className="ra-gruppe" open={!harMit}>
      <summary>Gruppearbejdet</summary>
      <p>Fordel områderne, skriv hver jeres, og saml dem hos alle, før I skriver konklusionen sammen. Teksterne gemmes ikke på serveren, så I sender dem til hinanden som en kode.</p>
      <div className="fordel">
        {omr.map((k) => (
          <label key={k}><span style={{ borderColor: GRUPPER[k].farve }}>{GRUPPER[k].navn}</span>
            <input className="ra-input" value={g[k] || ""} placeholder="Navn" onChange={(e) => setG((x) => ({ ...x, [k]: e.target.value }))} />
            {(g[k] || "").trim().toLowerCase() !== bruger.navn.toLowerCase() && <button className="ra-link" onClick={() => setG((x) => ({ ...x, [k]: bruger.navn }))}>Mig</button>}
          </label>
        ))}
      </div>
      <div className="ra-btnrow"><button className="ra-btn sec sm" onClick={kopier}>Kopiér mine afsnit</button></div>
      {vis && <textarea className="ra-ta sm-ta ra-mono" readOnly value={vis} onFocus={(e) => e.target.select()} aria-label="Kode til gruppen" />}
      <label className="modtag">Indsæt en kode fra gruppen
        <textarea className="ra-ta sm-ta ra-mono" value={kode} onChange={(e) => { setKode(e.target.value); setBesked(""); }} placeholder="RA1:…" />
      </label>
      {kode.trim() && !modtaget && <p className="ra-err">Koden kan ikke læses. Er hele koden kommet med?</p>}
      {modtaget && modtaget.caseId !== c.id && <p className="ra-err">Koden hører til en anden case.</p>}
      {modtaget && modtaget.caseId === c.id && (
        <ul>{omr.filter((k) => modtaget.afsnit[k]).map((k) => (
          <li key={k}><b>{GRUPPER[k].navn}</b> fra {String(modtaget.navn).slice(0, 80)} <button className="ra-btn sec sm" onClick={() => hent(k)}>{skrevet(k) ? "Erstat min tekst" : "Hent"}</button></li>
        ))}</ul>
      )}
      {besked && <p className="besked" role="status">{besked}</p>}
    </details>
  );
}
