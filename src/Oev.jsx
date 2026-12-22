import React from "react";
import { casesTilValg, SIMULERINGER, Simulering } from "./Simuleringer.jsx";
import FindFejlen from "./FindFejlen.jsx";
import { hent, useGemt } from "./gem.js";

// Øv dig: simuleringerne og Find fejlen. Undersiden står i adressen, så
// underviseren kan sende et link direkte til en af dem.
export default function OevView({ bruger, under, gaaTil }) {
  const [caseId, setCaseId] = useGemt(bruger, "oevcase", "mellem");
  const cases = casesTilValg(hent(bruger, "udkast").aiCase);
  const c = cases.find((x) => x.id === caseId) || cases[1];
  const sim = SIMULERINGER.find((s) => s.id === under);

  if (!sim && under !== "find-fejlen")
    return (
      <div className="ra-fade">
        <h2 className="ra-h2">Øv dig</h2>
        <p className="ra-lead">Gæt først, se så, hvad der sker, og forklar det med dine egne ord. Tallene kommer fra casene, så du kan bruge det, du opdager, i din analyse.</p>
        <div className="oev-liste">
          {SIMULERINGER.map((s) => (<button key={s.id} onClick={() => gaaTil("oev", s.id)}><b>{s.navn}</b><span>{s.kort}</span></button>))}
          <button onClick={() => gaaTil("oev", "find-fejlen")}><b>Find fejlen</b><span>Elleve korte tekster med hver sin svage sætning</span></button>
        </div>
      </div>
    );

  return (
    <div className="ra-fade">
      <button className="ra-link" onClick={() => gaaTil("oev")}>Alle øvelser</button>
      <h2 className="ra-h2">{sim ? sim.navn : "Find fejlen"}</h2>
      {sim ? (
        <>
          <div className="ra-chips" role="group" aria-label="Vælg case">
            {cases.map((x) => (<button key={x.id} aria-pressed={x === c} className={"ra-chip" + (x === c ? " active" : "")} onClick={() => setCaseId(x.id)}>{x.navn}</button>))}
          </div>
          <Simulering id={sim.id} c={c} bruger={bruger} />
        </>
      ) : <FindFejlen bruger={bruger} />}
    </div>
  );
}
