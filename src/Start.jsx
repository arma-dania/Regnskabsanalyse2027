import React from "react";
import { CASES, GRUPPER, NOEGLETAL, omraaderI } from "./data.js";
import { trinNiveau, paaVej } from "../netlify/functions/lib/overblik.mjs";
import { hent } from "./gem.js";
import { Trappe, harTekst } from "./Analyse.jsx";

// Startsiden er en rute og ikke en brugsanvisning: hvor er jeg, og hvad er
// det næste? Alt regnes ud fra det, der ligger i browseren.
export default function StartView({ bruger, gaaTil }) {
  const u = hent(bruger, "udkast");
  const fundet = Object.keys(hent(bruger, "findfejl")).length;
  const set = hent(bruger, "set", []);
  const trappe = hent(bruger, "trappe", []);
  const cases = u.aiCase ? [...CASES, u.aiCase] : CASES;
  const aktiv = cases.find((c) => c.id === u.caseId);
  const igang = aktiv && (Object.keys(u.svar || {}).length > 0);
  const status = (c) => omraaderI(c).map((k) => ({ k, v: u.vurd?.[`${c.id}:${k}`], skrevet: harTekst(u.svar?.[`${c.id}:${k}`]) }));

  const rute = [
    { id: "trappen", titel: "Lær trappen", tekst: "Fire spørgsmål, der gør tal til et argument.", stand: trappe.length ? `${trappe.length} af 4 trin øvet` : "", klar: trappe.length >= 4 },
    { id: "noegletal", titel: "Kend nøgletallene", tekst: `${NOEGLETAL.length} nøgletal i fem områder. Slå dem op, når du møder dem.`, stand: set.includes("noegletal") ? "Besøgt" : "", klar: set.includes("noegletal") },
    { id: "dupont", titel: "Se sammenhængen", tekst: "Træk i pyramiden, og se, hvordan bunden flytter toppen.", stand: set.includes("dupont") ? "Besøgt" : "", klar: set.includes("dupont") },
    { id: "oev", titel: "Øv dig", tekst: "Gæt, se, hvad der sker, og forklar det. Find fejlen i andres analyser.", stand: fundet ? `${fundet} af 11 fejl fundet` : set.includes("oev") ? "Besøgt" : "", klar: fundet >= 11 },
    { id: "analyse", titel: "Skriv din analyse", tekst: "Vælg en virksomhed, og skriv dig op ad trappen, område for område.", stand: igang ? "I gang" : "", klar: false },
  ];
  const naeste = igang ? "analyse" : rute.find((r) => !r.klar).id;

  return (
    <div className="ra-fade start">
      <section className="start-top">
        <h2>Hej {bruger.navn.split(" ")[0]}</h2>
        <p>AI kan regne nøgletallene ud. Din opgave er at forstå, hvad de siger om virksomheden, og at kunne argumentere for det.</p>
        {igang ? (
          <button className="ra-btn accent" onClick={() => gaaTil("analyse")}>Fortsæt med {aktiv.navn}{GRUPPER[u.omr] ? `: ${GRUPPER[u.omr].navn.toLowerCase()}` : ""}</button>
        ) : <button className="ra-btn accent" onClick={() => gaaTil(naeste)}>{set.length ? "Fortsæt" : "Begynd her"}: {rute.find((r) => r.id === naeste).titel.toLowerCase()}</button>}
      </section>

      <ol className="start-rute">
        {rute.map((r, i) => (
          <li key={r.id} className={(r.klar ? "klar" : "") + (r.id === naeste ? " naeste" : "")}>
            <button onClick={() => gaaTil(r.id)}>
              <span className="nr">{r.klar ? "✓" : i + 1}</span>
              <b>{r.titel}</b><span className="t">{r.tekst}</span>{r.stand && <span className="stand">{r.stand}</span>}
            </button>
          </li>
        ))}
      </ol>

      <section>
        <h3 className="ra-h3">Dine virksomheder</h3>
        <div className="start-cases">
          {cases.map((c) => {
            const s = status(c);
            return (
              <button key={c.id} onClick={() => gaaTil("analyse", null, c.id)}>
                <span className="niv">{c.niveau}</span><b>{c.navn}</b><span className="b">{c.branche}</span>
                <span className="omr">{s.map(({ k, v, skrevet }) => (
                  <span key={k} style={{ "--o": GRUPPER[k].farve }} className={skrevet ? "skrevet" : ""}>
                    {GRUPPER[k].navn.split(" ")[0].replace("sanalyse", "")}{v && <Trappe niveau={trinNiveau(v.bedste)} paaVej={paaVej(v.bedste)} />}
                  </span>))}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="ra-h3">Sådan hænger områderne sammen</h3>
        <div className="start-kaede">
          <div style={{ "--o": GRUPPER.rentabilitet.farve }}><b>Rentabilitet</b><span>{GRUPPER.rentabilitet.kort}</span><i className="ra-mono">AG = OG × AOH</i></div>
          <div className="to">
            <div style={{ "--o": GRUPPER.indtjeningsevne.farve }}><em>Hvorfor flytter OG sig?</em><b>Indtjeningsevne</b><span>{GRUPPER.indtjeningsevne.kort}</span></div>
            <div style={{ "--o": GRUPPER.kapital.farve }}><em>Hvorfor flytter AOH sig?</em><b>Kapitaltilpasning</b><span>{GRUPPER.kapital.kort}</span></div>
          </div>
          <div className="to">
            <div style={{ "--o": GRUPPER.soliditet.farve }}><em>Kan de holde til det?</em><b>Soliditet og likviditet</b><span>{GRUPPER.soliditet.kort}</span></div>
            <div style={{ "--o": GRUPPER.boers.farve }}><em>Hvad tror markedet?</em><b>Børsrelaterede nøgletal</b><span>{GRUPPER.boers.kort}</span></div>
          </div>
        </div>
      </section>
    </div>
  );
}
