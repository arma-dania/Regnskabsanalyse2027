import React, { useState, useEffect } from "react";
import { api } from "./api.js";
import { findSpoergsmaal } from "../netlify/functions/lib/afstemninger.mjs";

export function Fordeling({ valg, fordeling, svar, mit }) {
  const ialt = fordeling.reduce((a, b) => a + b, 0) || 1;
  return (
    <div className="st-fordeling">
      {valg.map((v, i) => (
        <div key={v} className={i === svar ? "svar" : ""}>
          <span>{v}{i === mit ? " (dit svar)" : ""}</span>
          <div><i style={{ width: `${(fordeling[i] / ialt) * 100}%` }} /></div>
          <b>{fordeling[i]}</b>
        </div>
      ))}
    </div>
  );
}

// Den studerendes side af afstemningen. Der spørges kun efter nyt, mens fanen
// er fremme, så klassens computere ikke kalder serveren i baggrunden.
export default function StemView() {
  const [d, setD] = useState(null);
  const [fejl, setFejl] = useState("");
  async function hentNu() {
    try { setD(await api("GET", "/api/afstemning")); setFejl(""); } catch (e) { setFejl(e.message); }
  }
  useEffect(() => {
    hentNu();
    const ur = setInterval(() => { if (!document.hidden) hentNu(); }, 4000);
    return () => clearInterval(ur);
  }, []);
  async function stem(valg) {
    try { await api("POST", "/api/stem", { runde: d.runde, valg }); setD((x) => ({ ...x, mitSvar: valg })); setFejl(""); }
    catch (e) { setFejl(e.message); hentNu(); }
  }
  const q = d?.runde ? findSpoergsmaal(d.spoergsmaal) : null;
  return (
    <div className="ra-fade st">
      <h2 className="ra-h2">Stem</h2>
      {fejl && <div className="ra-err">{fejl}</div>}
      {!d ? <p className="ra-sub">Henter…</p> : !q ? (
        <p className="ra-lead">Der er ingen afstemning lige nu. Spørgsmålet dukker op her, når din underviser starter den.</p>
      ) : (
        <>
          <p className="sm-spm">{q.spoergsmaal}</p>
          {d.fase === "stem" ? (
            <>
              <div className="sm-valg st-valg">{q.valg.map((v, i) => (<button key={v} aria-pressed={d.mitSvar === i} className={d.mitSvar === i ? "valgt" : ""} onClick={() => stem(i)}>{v}</button>))}</div>
              <p className="sm-note">{d.mitSvar === null ? "Vælg det svar, du tror mest på." : "Dit svar er med. Du kan ændre det, indtil svarene bliver vist. Hvordan vil du begrunde det for din sidemand?"}</p>
            </>
          ) : <><Fordeling valg={q.valg} fordeling={d.fordeling} mit={d.mitSvar} /><p className="sm-note">Se på storskærmen, hvad der sker.</p></>}
          <p className="sm-note">Skærmen viser kun, hvor mange der har valgt hvert svar. Hverken klassen eller underviseren kan se, hvem der har svaret hvad.</p>
        </>
      )}
    </div>
  );
}
