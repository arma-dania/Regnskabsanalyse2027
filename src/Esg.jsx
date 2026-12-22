import React from "react";
import { GRUPPER, omraaderI } from "./data.js";

/*
  ESG-sporet. Regnskaberne i casene indeholder ingen ESG-tal, og siden finder
  heller ikke på nogen. Den studerende vælger et forhold, følger det ind i
  regnskabet og skriver, hvad der skal undersøges. Derfor er der ingen
  AI-feedback og intet facit her.
*/
export const FORHOLD = [
  { id: "energi", del: "E", navn: "Energiforbrug", hjaelp: "Hvor i regnskabet betales energien, og hvad sker der, hvis prisen eller forbruget ændrer sig?" },
  { id: "svind", del: "E", navn: "Svind og spild", hjaelp: "Varer, der kasseres, er købt og betalt. Hvor ser man det?" },
  { id: "emballage", del: "E", navn: "Emballage og transport", hjaelp: "Hvem betaler, og kan regningen sendes videre til kunden?" },
  { id: "leverandoer", del: "S", navn: "Krav til leverandører", hjaelp: "Hvad koster det at stille krav, og hvad koster det at lade være?" },
  { id: "arbejde", del: "S", navn: "Arbejdsmiljø og fastholdelse", hjaelp: "Sygefravær og opsigelser koster. I hvilken post?" },
  { id: "ledelse", del: "G", navn: "Ledelse og åbenhed", hjaelp: "Hvad fortæller beretningen ikke, og hvem savner det svar?" },
];
const TOMT = { forhold: "", noegletal: "", retning: "", hvorfor: "", undersoeg: "" };

export default function EsgSpor({ c, v, saet }) {
  const x = { ...TOMT, ...v };
  const f = FORHOLD.find((o) => o.id === x.forhold);
  const opdater = (k) => (e) => saet({ ...x, [k]: e.target ? e.target.value : e });
  return (
    <div className="esg">
      <p className="ra-trappeintro">Et bæredygtighedsforhold bliver først til økonomi, når det rammer en post i regnskabet. Vælg ét, og følg det hele vejen til et nøgletal.</p>
      <p className="sm-skridt"><b>1</b> Hvilket forhold betyder mest for {c.navn}?</p>
      <div className="sm-valg">{FORHOLD.map((o) => (<button key={o.id} aria-pressed={x.forhold === o.id} className={x.forhold === o.id ? "valgt" : ""} onClick={() => opdater("forhold")(o.id)}><b>{o.del}</b> {o.navn}</button>))}</div>
      {f && (
        <>
          <p className="sm-note">{f.hjaelp}</p>
          <p className="sm-skridt"><b>2</b> Hvilket nøgletal rammer det først?</p>
          <div className="esg-to">
            <select className="ra-input" value={x.noegletal} onChange={opdater("noegletal")} aria-label="Nøgletal">
              <option value="">Vælg nøgletal</option>
              {omraaderI(c).map((k) => (<optgroup key={k} label={GRUPPER[k].navn}>{c.analyse[k].noegletal.map((n) => <option key={n.n}>{n.n}</option>)}</optgroup>))}
            </select>
            <select className="ra-input" value={x.retning} onChange={opdater("retning")} aria-label="Retning">
              <option value="">Vælg retning</option><option value="stiger">Det stiger</option><option value="falder">Det falder</option><option value="begge">Det falder først og stiger senere</option>
            </select>
          </div>
          <label className="esg-felt"><span className="sm-skridt"><b>3</b> Følg vejen fra forholdet til nøgletallet</span>
            <textarea className="ra-ta ra-ta-trin" value={x.hvorfor} onChange={opdater("hvorfor")} placeholder={`${f.navn} påvirker posten …, og derfor …`} /></label>
          <label className="esg-felt"><span className="sm-skridt"><b>4</b> Hvad ved I ikke endnu, og hvor kan I finde det?</span>
            <textarea className="ra-ta ra-ta-trin" value={x.undersoeg} onChange={opdater("undersoeg")} placeholder="Regnskabet siger ikke, hvor meget … Det kunne vi undersøge ved at …" /></label>
          <p className="sm-note">Sporet kommer med i Word-rapporten. Der er ingen AI-feedback her: Læs hinandens, og spørg, om vejen fra forhold til nøgletal holder.</p>
        </>
      )}
    </div>
  );
}
export function esgTekst(v) {
  const f = FORHOLD.find((o) => o.id === v?.forhold);
  if (!f) return "";
  const retning = { stiger: "stiger", falder: "falder", begge: "falder først og stiger senere" }[v.retning];
  return [`Forhold: ${f.navn}.`, v.noegletal && `Nøgletal: ${v.noegletal}${retning ? ` (${retning})` : ""}.`, v.hvorfor, v.undersoeg && `Skal undersøges: ${v.undersoeg}`].filter(Boolean).join("\n\n");
}
