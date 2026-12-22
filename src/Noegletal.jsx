import React, { useState, useMemo, useEffect } from "react";
import { GRUPPER, GRUPPE_NOEGLER, NOEGLETAL } from "./data.js";
import { UDDYBNING } from "./noegletal-uddybning.js";

export function Uddybning({ n, aabn }) {
  const u = UDDYBNING[n.id];
  return (
    <div className="ra-body ng-body">
      {u && <p className="ng-kort">{u.kortSagt}</p>}
      {u && <div className="ng-eks"><span>Eksempel</span>{u.eksempel}</div>}
      <div className="ra-row"><span className="lab">Definition</span><span>{n.beskrivelse}</span></div>
      {n.note && <div className="ra-row"><span className="lab">Husk</span><span className="ra-tip">{n.note}</span></div>}
      {u && (
        <>
          <h5 className="ng-h">Hvad måler det?</h5>
          <p className="ng-p">{u.forklaring}</p>
          <div className="ng-hl">
            <div><b>▲ Et højt tal</b><p>{u.hoej}</p></div>
            <div><b>▼ Et lavt tal</b><p>{u.lav}</p></div>
          </div>
          <h5 className="ng-h">Hvorfor er det vigtigt?</h5>
          <p className="ng-p">{u.vigtigt}</p>
          {u.model && <div className="ng-model"><b>Forretningsmodellen</b><p>{u.model}</p></div>}
          <div className="ng-fald"><b>⚠ Typisk faldgrube</b><p>{u.faldgrube}</p></div>
          <div className="ng-rel">
            <span>Hænger sammen med</span>
            {u.relateret.map((id) => {
              const r = NOEGLETAL.find((x) => x.id === id);
              return r ? <button key={id} className="ra-chip" onClick={() => aabn(id)}>{r.kort || r.navn}</button> : null;
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default function NoegletalView({ aabnet }) {
  const [filter, setFilter] = useState("alle");
  const start = NOEGLETAL.some((n) => n.id === aabnet) ? aabnet : null;
  const [open, setOpen] = useState(start);
  const [rul, setRul] = useState(start);
  const liste = useMemo(() => (filter === "alle" ? NOEGLETAL : NOEGLETAL.filter((n) => n.gruppe === filter)), [filter]);

  // Et klik på et relateret nøgletal åbner det og ruller hen til det – også
  // når det ligger i et andet analyseområde end det, der er filtreret på.
  function aabn(id) {
    const n = NOEGLETAL.find((x) => x.id === id);
    if (filter !== "alle" && n && n.gruppe !== filter) setFilter(n.gruppe);
    setOpen(id); setRul(id);
  }
  useEffect(() => {
    if (!rul) return;
    document.getElementById("ng-" + rul)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setRul(null);
  }, [rul, filter]);

  return (
    <div className="ra-fade">
      <h2 className="ra-h2">Nøgletal</h2>
      <p className="ng-intro">Åbn et nøgletal for at læse, hvad nøgletallet måler, hvad et højt og et lavt tal betyder, hvorfor det er vigtigt – og hvor man typisk tager fejl.</p>
      <div className="ra-chips">
        <button className={"ra-chip" + (filter === "alle" ? " active" : "")} onClick={() => setFilter("alle")}>Alle ({NOEGLETAL.length})</button>
        {GRUPPE_NOEGLER.map((key) => (
          <button key={key} style={{ "--o": GRUPPER[key].farve }} className={"ra-chip omr" + (filter === key ? " active" : "")} onClick={() => setFilter(key)}>{GRUPPER[key].navn}</button>
        ))}
      </div>
      <div className="ra-grid">
        {liste.map((n) => {
          const g = GRUPPER[n.gruppe]; const isOpen = open === n.id;
          return (
            <div id={"ng-" + n.id} className={"ra-card" + (isOpen ? " open" : "")} key={n.id} style={{ "--o": g.farve, scrollMarginTop: 120 }}>
              <h4><button className="ra-card-head" onClick={() => setOpen(isOpen ? null : n.id)} aria-expanded={isOpen}>
                <span className="navn">{n.navn}{n.kort && n.kort !== n.navn && <span className="kort"> {n.kort}</span>}<span className="omr">{g.navn}</span></span>
                <span className="ra-plus" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button></h4>
              <div className="ra-formel">{n.formel}</div>
              {isOpen && <Uddybning n={n} aabn={aabn} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
