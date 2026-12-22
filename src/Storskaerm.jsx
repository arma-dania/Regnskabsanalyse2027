import React, { useState, useEffect } from "react";
import { api } from "./api.js";
import { AFSTEMNINGER, findSpoergsmaal } from "../netlify/functions/lib/afstemninger.mjs";
import { CASES } from "./data.js";
import { Styles } from "./stil.jsx";
import { Fordeling } from "./Stem.jsx";
import { Simulering } from "./Simuleringer.jsx";

/*
  Storskærmen til undervisningen: klassen gætter, underviseren viser
  fordelingen, lader klassen argumentere og kører så simuleringen. Det rigtige
  svar markeres først, når simuleringen er kørt.
*/
export default function Storskaerm({ holdId, holdNavn, luk }) {
  const sti = `/admin-api/hold/${holdId}/afstemning`;
  const [d, setD] = useState(null);
  const [koert, setKoert] = useState(false);
  const [fejl, setFejl] = useState("");
  const kald = async (metode, ekstra = "", krop) => {
    try { setD(await api(metode, sti + ekstra, krop)); setFejl(""); } catch (e) { setFejl(e.message); }
  };
  useEffect(() => { kald("GET"); }, []);
  useEffect(() => {
    if (d?.fase !== "stem") return;
    const ur = setInterval(() => kald("GET"), 2500);
    return () => clearInterval(ur);
  }, [d?.runde, d?.fase]);

  const q = d?.runde ? findSpoergsmaal(d.spoergsmaal) : null;
  async function start(id) { setKoert(false); await kald("POST", "", { spoergsmaal: id }); }
  async function slut() { await kald("DELETE"); setKoert(false); }

  return (
    <div className="ra-root st-skaerm">
      <Styles />
      <div className="st-top"><span>{holdNavn}</span><button className="ra-link" onClick={async () => { if (q) await slut(); luk(); }}>Luk storskærmen</button></div>
      {fejl && <div className="ra-err">{fejl}</div>}
      {!d ? null : !q ? (
        <>
          <h2 className="ra-h2">Hvad skal klassen gætte på?</h2>
          <p className="ra-lead">De studerende svarer under fanen Stem på deres egen computer eller telefon.</p>
          <div className="oev-liste">{AFSTEMNINGER.map((a) => (<button key={a.id} onClick={() => start(a.id)}><b>{a.spoergsmaal}</b></button>))}</div>
        </>
      ) : (
        <>
          <p className="st-spm">{q.spoergsmaal}</p>
          {d.fase === "stem" ? (
            <>
              <ol className="st-muligheder">{q.valg.map((v) => <li key={v}>{v}</li>)}</ol>
              <p className="st-antal"><b>{d.antal}</b> {d.antal === 1 ? "svar" : "svar"}</p>
              <div className="ra-btnrow"><button className="ra-btn accent" onClick={() => kald("POST", "/vis")}>Vis fordelingen</button><button className="ra-btn sec" onClick={slut}>Afbryd</button></div>
            </>
          ) : (
            <>
              <Fordeling valg={q.valg} fordeling={d.fordeling} svar={koert ? q.svar : undefined} />
              {!koert ? (
                <><p className="ra-lead">Find en, der har svaret noget andet end dig, og overbevis vedkommende.</p>
                  <div className="ra-btnrow"><button className="ra-btn accent" onClick={() => setKoert(true)}>Kør simuleringen</button></div></>
              ) : <Simulering id={q.sim} c={CASES.find((c) => c.id === q.caseId)} skaerm />}
              <div className="ra-btnrow"><button className="ra-btn sec" onClick={slut}>Nyt spørgsmål</button></div>
            </>
          )}
        </>
      )}
    </div>
  );
}
