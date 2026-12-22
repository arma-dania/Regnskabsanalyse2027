import React, { useState } from "react";
import { findNoegletal, maalestok, tilTal, GRUPPER } from "./data.js";
import { UDDYBNING } from "./noegletal-uddybning.js";

export function RegnskabTabel({ titel, rows }) {
  return (
    <div className="ra-tablewrap">
      <h5>{titel}</h5>
      <table className="ra-table">
        <thead><tr><th>Post</th><th className="num">2024</th><th className="num">2025</th></tr></thead>
        <tbody>{rows.map((r, i) => (<tr key={i}><td>{r[0]}</td><td className="num">{r[1]}</td><td className="num">{r[2]}</td></tr>))}</tbody>
      </table>
    </div>
  );
}

// 2024 → 2025 som en streg. Stregen siger kun retning og størrelse; om det er
// godt eller skidt, er den studerendes arbejde på trin 3. Derfor ingen grøn og rød.
function Streg({ a, b, maal, farve }) {
  const v = [tilTal(a), tilTal(b)];
  const alle = maal ? [...v, maal.v] : v;
  const stoerst = Math.max(...alle.map(Math.abs)) || 1;
  const spaend = Math.max(Math.max(...alle) - Math.min(...alle), stoerst * 0.25);
  const midt = (Math.max(...alle) + Math.min(...alle)) / 2;
  const y = (x) => 14 - ((x - midt) / spaend) * 18;
  return (
    <svg width="64" height="28" viewBox="0 0 64 28" aria-hidden="true" className="ra-streg">
      {maal && <line x1="2" x2="62" y1={y(maal.v)} y2={y(maal.v)} stroke="var(--gold)" strokeWidth="1.5" strokeDasharray="4 3" />}
      <line x1="8" x2="56" y1={y(v[0])} y2={y(v[1])} stroke={farve} strokeWidth="2" />
      <circle cx="8" cy={y(v[0])} r="3" fill="#fff" stroke={farve} strokeWidth="2" />
      <circle cx="56" cy={y(v[1])} r="3.5" fill={farve} />
    </svg>
  );
}

// Nøgletallene for ét område. Et tryk på navnet åbner en kort forklaring på
// stedet, så den studerende ikke skal forlade opgaven for at slå op.
export function NoegletalTabel({ omr, raekker, visUdvikling, tilNoegletal }) {
  const [aaben, setAaben] = useState(null);
  const farve = GRUPPER[omr].farve;
  const maal = visUdvikling ? raekker.map((r) => maalestok(r.n, raekker)) : [];
  return (
    <div className="ra-tablewrap" style={{ borderTop: `3px solid ${farve}` }}>
      <h5>{GRUPPER[omr].navn}</h5>
      <table className="ra-table ra-ng">
        <thead><tr><th>Nøgletal</th><th className="num">2024</th><th className="num">2025</th>{visUdvikling && <th>Udvikling</th>}</tr></thead>
        <tbody>{raekker.map((x, i) => {
          const n = findNoegletal(x.n);
          const er = aaben === x.n;
          return (
            <React.Fragment key={x.n}>
              <tr>
                <td>{n ? <button className="ra-ngknap" aria-expanded={er} onClick={() => setAaben(er ? null : x.n)}>{x.n}</button> : x.n}</td>
                <td className="num">{x.a}</td><td className="num">{x.b}</td>
                {visUdvikling && <td className="udv"><Streg a={x.a} b={x.b} maal={maal[i]} farve={farve} /><span>{x.udv}</span></td>}
              </tr>
              {er && (
                <tr className="ra-nghjaelp"><td colSpan={visUdvikling ? 4 : 3}>
                  <p>{UDDYBNING[n.id]?.kortSagt || n.beskrivelse}</p>
                  <p className="ra-mono">{n.formel}</p>
                  <button className="ra-link" onClick={() => tilNoegletal(n.id)}>Læs mere om {n.navn.toLowerCase()}</button>
                </td></tr>
              )}
            </React.Fragment>
          );
        })}</tbody>
      </table>
      {visUdvikling ? (
        maal.some(Boolean) && <p className="ra-tabelnote"><i /> Stiplet: {raekker.filter((_, i) => maal[i]).map((r, i) => maal.filter(Boolean)[i].tekst).join(", ")}</p>
      ) : <p className="ra-tabelnote">Udviklingen vises, når du selv har skrevet trin 1.</p>}
    </div>
  );
}
