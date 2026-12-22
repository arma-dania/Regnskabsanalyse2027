import React, { useState, useEffect } from "react";
import { api, noter } from "./api.js";
import { TRIN, NIVEAUER, NIVEAUNAVN, MAKS_TRINTEGN, MAKS_KONKLUSIONSTEGN } from "../netlify/functions/lib/trappe.mjs";
import { trinNiveau, paaVej } from "../netlify/functions/lib/overblik.mjs";
import { GRUPPER, CASES, TIPS, omraaderI } from "./data.js";
import { buildReportHTML } from "./rapport.js";
import { delFeedback } from "./feedback.js";
import { hent, gem } from "./gem.js";
import { RegnskabTabel, NoegletalTabel } from "./Tabel.jsx";
import Gruppe from "./Gruppe.jsx";
import EsgSpor, { esgTekst } from "./Esg.jsx";
import { ledelseTekst } from "./Simuleringer.jsx";

/*
  Analyseopgaven som et arbejdsbord: tallene bliver stående til venstre, mens
  den studerende skriver til højre. Rækkefølgen er
    skriv → vurdér dig selv → få feedback ved hvert trin → svar på spørgsmålet
    → se forslaget → sammenlign med en vejledende besvarelse.
*/

const OMR_TRIN = TRIN.filter((t) => t.id !== "t4");
const TRIN4 = TRIN.find((t) => t.id === "t4");
const tomtSvar = () => ({ t1: "", t2: "", t3: "" });
export const harTekst = (sv) => !!sv && OMR_TRIN.some((t) => (sv[t.id] || "").trim().length > 0);

function Maerke({ niveau }) {
  if (!niveau) return null;
  return <span className={"ra-maerke " + niveau}>{NIVEAUNAVN[niveau]}</span>;
}

// Tre små trin, der fyldes op nedefra. Vises på områdeknapperne, så den
// studerende kan se, hvor langt de er nået på hvert område.
export function Trappe({ niveau, paaVej }) {
  return (
    <span className="ra-trappe" aria-label={`Nået til trin ${niveau} af 3`}>
      {[1, 2, 3].map((n) => (
        <i key={n} className={n <= niveau ? "fuld" : n === niveau + 1 && paaVej ? "halv" : ""} style={{ height: 4 + n * 3 }} />
      ))}
    </span>
  );
}


// Den studerende vurderer sig selv, før feedbacken kommer. Bagefter står de to
// vurderinger ved siden af hinanden: forskellen er det, der er værd at tale om.
function SelvVurdering({ id, vaerdi, saet, laast }) {
  return (
    <div className="ra-selv" role="group" aria-label="Din egen vurdering af trinnet">
      <span>Hvor langt er du selv?</span>
      {[...NIVEAUER].reverse().map((n) => (
        <button key={n} disabled={laast} aria-pressed={vaerdi === n} className={vaerdi === n ? "valgt" : ""} onClick={() => saet(id, n)}>{NIVEAUNAVN[n]}</button>
      ))}
    </div>
  );
}

function Sammenlign({ selv, claude, krav }) {
  if (!selv || !claude) return null;
  if (selv === claude) return <p className="ra-sammen">Du vurderede det selv til “{NIVEAUNAVN[selv]}”. Feedbacken er enig.</p>;
  return <p className="ra-sammen"><b>Du sagde “{NIVEAUNAVN[selv]}”, feedbacken siger “{NIVEAUNAVN[claude]}”.</b> Hold din tekst op mod kravet, og afgør, hvem du er enig med: {krav.replace(/^Trinnet er nået, når /, "Trinnet er nået, når ")}</p>;
}

function TrinFelt({ trin, vaerdi, onChange, niveau, bemaerkning, aeldre, selv, saetSelv, selvVedFeedback, placeholder }) {
  return (
    <div className="ra-trin">
      <div className="ra-trin-hoved">
        <span className="ra-trin-nr">{trin.nr}</span>
        <div className="ra-trin-titel"><b>{trin.navn}</b><span>{trin.spoergsmaal}</span></div>
        <Maerke niveau={niveau} />
      </div>
      <p className="ra-trin-hjaelp">{trin.hjaelp}</p>
      <textarea className="ra-ta ra-ta-trin" value={vaerdi} maxLength={MAKS_TRINTEGN} aria-label={`Trin ${trin.nr} – ${trin.navn}`}
        onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {vaerdi.trim() && <SelvVurdering id={trin.id} vaerdi={selv} saet={saetSelv} />}
      {bemaerkning && (
        <div className="ra-trinfb">
          <h5>{aeldre ? "Feedback på din forrige tekst" : "Feedback"}</h5>
          <p>{bemaerkning}</p>
          <Sammenlign selv={selvVedFeedback} claude={niveau} krav={trin.krav} />
        </div>
      )}
    </div>
  );
}

// Spørgsmålet først, forslaget bagefter: den studerende skal have tænkt
// tanken selv, før den bliver sagt.
function DinTur({ d, svar, saet, vist, visForslag }) {
  if (!d?.naeste) return null;
  return (
    <div className="ra-dintur">
      {d.spoergsmaal && !vist && (
        <>
          <h5>Et spørgsmål til dig</h5>
          <p>{d.spoergsmaal}</p>
          <textarea className="ra-ta sm-ta" value={svar} onChange={(e) => saet(e.target.value)} aria-label="Dit svar på spørgsmålet" placeholder="Svar med en sætning, så vises forslaget." />
          <button className="ra-btn sec sm" disabled={svar.trim().length < 15} onClick={visForslag}>Vis forslaget</button>
        </>
      )}
      {(vist || !d.spoergsmaal) && (
        <>
          {d.spoergsmaal && <p className="ra-sammen"><b>{d.spoergsmaal}</b><br />Dit svar: {svar}</p>}
          <h5>Næste skridt</h5><p>{d.naeste}</p>
          <p className="ra-sammen">Ret din tekst, og få feedback igen, når du er klar.</p>
        </>
      )}
    </div>
  );
}

export default function AnalyseView({ bruger, visTrappen, tilNoegletal }) {
  const [udkast] = useState(() => hent(bruger, "udkast"));
  const [caseId, setCaseId] = useState(udkast.caseId || "let");
  const [aiCase, setAiCase] = useState(udkast.aiCase || null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiErr, setAiErr] = useState("");
  const [omr, setOmr] = useState(udkast.omr || "rentabilitet");
  const [svar, setSvar] = useState(udkast.svar || {});
  // fb[noegle] = { raa, trin, selv, tekst } – feedbacken med den vurdering, den
  // studerende selv havde givet, og den tekst, den gælder.
  const [fb, setFb] = useState(udkast.fb || {});
  const [vurd, setVurd] = useState(udkast.vurd || {});
  const [model, setModel] = useState(udkast.model || {});
  const [selv, setSelv] = useState(udkast.selv || {});
  const [dinTur, setDinTur] = useState(udkast.dinTur || {});
  const [esg, setEsg] = useState(udkast.esg || {});
  const [skjulModel, setSkjulModel] = useState({});
  const [fbLoading, setFbLoading] = useState(false);
  const [fbErr, setFbErr] = useState("");
  const [modelLoading, setModelLoading] = useState(false);
  const [modelErr, setModelErr] = useState("");
  const [visTips, setVisTips] = useState(false);
  const [visRegnskab, setVisRegnskab] = useState(false);
  const [visModel, setVisModel] = useState(udkast.visModel || {});
  const [konklusion, setKonklusion] = useState(udkast.konklusion || {});
  const [konkFb, setKonkFb] = useState(udkast.konkFb || {});
  const [konkVurd, setKonkVurd] = useState(udkast.konkVurd || {});
  const [konkFbLoading, setKonkFbLoading] = useState(false);
  const [konkFbErr, setKonkFbErr] = useState("");

  useEffect(() => {
    gem(bruger, "udkast", { caseId, omr, svar, fb, vurd, model, selv, dinTur, esg, visModel, konklusion, konkFb, konkVurd, aiCase });
  }, [caseId, omr, svar, fb, vurd, model, selv, dinTur, esg, visModel, konklusion, konkFb, konkVurd, aiCase]);

  // Henter det, den studerende allerede har nået, så trinmærkerne står der
  // igen efter en genindlæsning.
  useEffect(() => {
    api("GET", "/api/mine-trin").then((d) => {
      const v = {}, k = {};
      for (const t of d.trin) {
        // Alle AI-sæt hedder "ai" på serveren. Vurderingen kan derfor stamme
        // fra et tidligere sæt, og kun browserens egen gælder.
        if (t.caseId === "ai") continue;
        if (t.omr === "konklusion") k[t.caseId] = { trin: t.trin, bedste: t.bedste, paatvaers: t.paatvaers };
        else v[t.caseId + ":" + t.omr] = { trin: t.trin, bedste: t.bedste };
      }
      setVurd((gl) => ({ ...gl, ...v })); setKonkVurd((gl) => ({ ...gl, ...k }));
    }).catch(() => {});
  }, []);

  const activeCase = (caseId === "ai" ? aiCase : CASES.find((c) => c.id === caseId)) || CASES[0];
  const omraader = omraaderI(activeCase);
  const g = GRUPPER[omr];
  const areaData = activeCase.analyse[omr] || null;
  const key = caseId + ":" + omr;
  const current = svar[key] || tomtSvar();
  const currentVurd = vurd[key];
  const niveauHer = currentVurd ? trinNiveau(currentVurd.bedste) : 0;
  const antalAnalyseret = omraader.filter((k) => harTekst(svar[caseId + ":" + k])).length;
  const currentKonk = konklusion[caseId] || "";
  const currentKonkFb = konkFb[caseId] || "";
  const currentKonkVurd = konkVurd[caseId];
  const currentFb = fb[key];
  const delt = currentFb ? delFeedback(currentFb.raa) : null;
  const tekstNu = OMR_TRIN.map((t) => current[t.id] || "").join("\n");
  const currentSelv = selv[key] || {};
  // På de lette tal er udviklingen givet. Ellers skal den studerende selv have
  // læst retningen, før tabellen siger den.
  const visUdvikling = activeCase.niveau === "Let" || (current.t1 || "").trim().length >= 40;
  const vejledendeAaben = !!currentFb || !!currentVurd;
  const modelSkjult = activeCase && activeCase.skjulModel && !visModel[caseId];

  function vaelgCase(id) {
    if (id === caseId) return;
    const ny = id === "ai" ? aiCase : CASES.find((c) => c.id === id);
    if (omr !== "esg" && !ny.analyse[omr]) setOmr("rentabilitet");
    setCaseId(id); setFbErr(""); setModelErr(""); setKonkFbErr("");
  }
  function vaelgOmr(k) { if (k === omr) return; setOmr(k); setFbErr(""); setModelErr(""); }
  function skrivTrin(id, tekst) { setSvar((s) => ({ ...s, [key]: { ...(s[key] || tomtSvar()), [id]: tekst } })); }

  // Det, serveren skal vide om casen for at bygge prompten.
  function kontekst() {
    return {
      caseId,
      virksomhed: activeCase.navn,
      branche: activeCase.branche || "",
      forretningsmodel: activeCase.forretningsmodel || "",
      note: activeCase.note || "",
      beretning: (activeCase.ledelsesberetning || "").trim(),
    };
  }

  function alleAnalyserTekst() {
    return omraader.map((k) => {
      const sv = svar[caseId + ":" + k];
      const tekst = harTekst(sv)
        ? OMR_TRIN.map((t) => `Trin ${t.nr} – ${t.navn}: ${(sv[t.id] || "").trim() || "(ikke skrevet)"}`).join("\n")
        : "(ikke skrevet endnu)";
      return `## ${GRUPPER[k].navn}\n${tekst}`;
    }).join("\n\n");
  }

  async function nytAiSaet() {
    setAiLoading(true); setAiErr("");
    try {
      const { saet } = await api("POST", "/api/nyt-saet", {});
      setAiCase(saet); setCaseId("ai"); setFbErr(""); setModelErr("");
      // Et nyt sæt er en ny virksomhed. Svar og vurderinger fra det forrige
      // AI-sæt hører ikke til det nye og ryddes.
      const ryd = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith("ai:")));
      for (const saet of [setSvar, setFb, setVurd, setModel, setSelv, setDinTur]) saet(ryd);
      const udenAi = ({ ai, ...rest }) => rest;
      setEsg(udenAi); setVisModel(udenAi); gem(bruger, "ledelse", udenAi(hent(bruger, "ledelse")));
      setKonklusion((k) => ({ ...k, ai: "" })); setKonkFb((k) => ({ ...k, ai: "" })); setKonkVurd((k) => ({ ...k, ai: undefined }));
    } catch (e) {
      setAiErr(e.message);
    } finally { setAiLoading(false); }
  }

  async function faaFeedback() {
    if (!areaData) return;
    const samlet = OMR_TRIN.map((t) => current[t.id] || "").join("").trim().length;
    if (samlet < 40) { setFbErr("Skriv lidt mere først – mindst et par sætninger – så kan du få brugbar feedback."); return; }
    if (OMR_TRIN.some((t) => (current[t.id] || "").trim() && !currentSelv[t.id])) { setFbErr("Vurdér først selv de trin, du har skrevet. Så kan du sammenligne bagefter."); return; }
    setFbErr(""); setFbLoading(true);
    try {
      const d = await api("POST", "/api/feedback", { ...kontekst(), omr, noegletal: areaData.noegletal, trin: current });
      setFb((f) => ({ ...f, [key]: { raa: d.feedback, trin: d.trin, selv: currentSelv, tekst: tekstNu } }));
      setDinTur((x) => { const n = { ...x }; delete n[key]; return n; });
      if (d.trin) setVurd((v) => ({ ...v, [key]: { trin: d.trin, bedste: d.bedste || d.trin } }));
    } catch (e) {
      setFbErr(e.message);
    } finally { setFbLoading(false); }
  }

  async function visVejledende() {
    if (!areaData) return;
    // Den hentede besvarelse bliver liggende, så den ikke skal laves igen.
    if (model[key]) { setSkjulModel((s) => ({ ...s, [key]: !s[key] })); return; }
    setModelErr(""); setModelLoading(true);
    try {
      const d = await api("POST", "/api/vejledende", { ...kontekst(), omr, noegletal: areaData.noegletal });
      setModel((m) => ({ ...m, [key]: d.tekst }));
    } catch (e) {
      setModelErr(e.message);
    } finally { setModelLoading(false); }
  }

  async function faaKonkFeedback() {
    if (!activeCase) return;
    if (currentKonk.trim().length < 40) { setKonkFbErr("Skriv lidt mere på den samlede konklusion først – mindst et par sætninger."); return; }
    setKonkFbErr(""); setKonkFbLoading(true);
    try {
      const d = await api("POST", "/api/konklusion", { ...kontekst(), omraadetekster: alleAnalyserTekst(), konklusion: currentKonk });
      setKonkFb((f) => ({ ...f, [caseId]: d.feedback }));
      if (d.trin) setKonkVurd((k) => ({ ...k, [caseId]: { trin: d.trin, bedste: d.bedste || d.trin, paatvaers: d.paatvaers } }));
    } catch (e) {
      setKonkFbErr(e.message);
    } finally { setKonkFbLoading(false); }
  }

  function downloadRapport() {
    if (!activeCase) return;
    const html = buildReportHTML(activeCase, svar, Object.fromEntries(Object.entries(fb).map(([k, v]) => [k, v.raa])), model, {
      esg: esgTekst(esg[caseId]), ledelse: ledelseTekst(hent(bruger, "ledelse")[caseId]), elevNavn: bruger?.navn, hold: bruger?.hold, konklusion: currentKonk, konkFb: currentKonkFb,
    });
    const blob = new Blob(["﻿" + html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const rens = (t) => String(t || "").replace(/[\/\\:*?"<>|]/g, "").trim();
    a.href = url; a.download = (bruger?.navn ? rens(bruger.navn) + " - " : "") + rens(activeCase.navn) + " - regnskabsanalyse.doc";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
    noter("rapport", caseId);
  }

  const enhed = "1.000 kr.";
  return (
    <div className="ra-fade">
      <div className="ra-chips" role="group" aria-label="Vælg case">
        {CASES.map((c) => (
          <button key={c.id} aria-pressed={caseId === c.id} className={"ra-chip" + (caseId === c.id ? " active" : "")} onClick={() => vaelgCase(c.id)}>{c.navn}<small>{c.niveau}</small></button>
        ))}
        {aiCase && <button aria-pressed={caseId === "ai"} className={"ra-chip" + (caseId === "ai" ? " active" : "")} onClick={() => vaelgCase("ai")}>{aiCase.navn}<small>AI</small></button>}
        <button className="ra-btn sec sm" onClick={nytAiSaet} disabled={aiLoading}>
          {aiLoading ? <><span className="ra-spinner dark" />Laver en ny virksomhed…</> : "Lav en ny virksomhed med AI"}
        </button>
      </div>
      {aiErr && <div className="ra-err">{aiErr}</div>}

      <section className="ra-company">
        <h2>{activeCase.navn} <span className="branche">{activeCase.branche}</span></h2>
        <p>{activeCase.beskrivelse}</p>
        {activeCase.note && <p className="ra-forbehold"><b>Om tallene:</b> {activeCase.note}</p>}
        {activeCase.forretningsmodel && (
          <details className="ra-fold" open={!modelSkjult && !antalAnalyseret}>
            <summary>Forretningsmodellen</summary>
            {modelSkjult ? (
              <>
                <p>Prøv først selv: Hvilken forretningsmodel peger tallene på? Kig på bruttomargin, aktivernes omsætningshastighed, anlægsgrad og debitordage, før du ser beskrivelsen.</p>
                <button className="ra-link" onClick={() => { setVisModel((m) => ({ ...m, [caseId]: true })); noter("model-vist", caseId); }}>Vis forretningsmodellen</button>
              </>
            ) : <><p>{activeCase.forretningsmodel}</p><p className="note">Brug den som målestok på trin 3, og vend tilbage til den i konklusionen.</p></>}
          </details>
        )}
        {activeCase.ledelsesberetning && (
          <details className="ra-fold">
            <summary>Ledelsesberetningen</summary>
            {activeCase.ledelsesberetning.trim().split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
            <p className="note">Beretningen er ledelsens egen forklaring. Bekræfter tallene den, modsiger de den, eller siger de noget, den ikke nævner?</p>
          </details>
        )}
        {activeCase.kilde && <p className="ra-forbehold">{activeCase.kilde.tekst} <a href={activeCase.kilde.url} target="_blank" rel="noreferrer">Åbn virksomheden i CVR</a></p>}
      </section>

      {activeCase.gruppe && <Gruppe c={activeCase} bruger={bruger} svar={svar} setSvar={setSvar} />}

      <div className="ra-omraader" role="group" aria-label="Vælg analyseområde">
        {omraader.map((k) => {
          const v = vurd[caseId + ":" + k];
          return (
            <button key={k} aria-pressed={omr === k} style={{ "--o": GRUPPER[k].farve }} onClick={() => vaelgOmr(k)}>
              {GRUPPER[k].navn}{v && <Trappe niveau={trinNiveau(v.bedste)} paaVej={paaVej(v.bedste)} />}
            </button>
          );
        })}
        <button aria-pressed={omr === "esg"} style={{ "--o": "var(--slate)" }} onClick={() => { vaelgOmr("esg"); noter("esg", caseId); }}>ESG-sporet</button>
      </div>

      <div className="ra-bord">
        <aside className="ra-tal" aria-label="Tallene">
          {areaData ? <NoegletalTabel key={key} omr={omr} raekker={areaData.noegletal} visUdvikling={visUdvikling} tilNoegletal={tilNoegletal} />
            : <NoegletalTabel key={caseId} omr="indtjeningsevne" raekker={activeCase.analyse.indtjeningsevne.noegletal} visUdvikling={activeCase.niveau === "Let"} tilNoegletal={tilNoegletal} />}
          {activeCase.regnskab && (
            <details className="ra-fold ra-regnskab" open={visRegnskab} onToggle={(e) => setVisRegnskab(e.currentTarget.open)}>
              <summary>Hele regnskabet</summary>
              <RegnskabTabel titel={`Resultatopgørelse (${enhed})`} rows={activeCase.regnskab.resultat} />
              <RegnskabTabel titel={`Aktiver (${enhed})`} rows={activeCase.regnskab.aktiver} />
              <RegnskabTabel titel={`Passiver (${enhed})`} rows={activeCase.regnskab.passiver} />
              {activeCase.regnskab.supplerende.length > 0 && <RegnskabTabel titel="Supplerende oplysninger" rows={activeCase.regnskab.supplerende} />}
            </details>
          )}
        </aside>

        <div className="ra-skriv">
          {!areaData ? <EsgSpor key={caseId} c={activeCase} v={esg[caseId]} saet={(x) => setEsg((e) => ({ ...e, [caseId]: x }))} /> : (
            <>
              <div className="ra-trappehoved">
                <h3>{g.navn}</h3>
                {currentVurd && <span className="ra-niveau"><Trappe niveau={niveauHer} paaVej={paaVej(currentVurd.bedste)} />{niveauHer === 3 ? "Alle tre trin nået" : `Nået til trin ${niveauHer} af 3`}</span>}
              </div>
              <p className="ra-trappeintro">{g.kort} <button className="ra-link" onClick={visTrappen}>Se trappen forklaret</button></p>

              {OMR_TRIN.map((t) => (
                <TrinFelt key={key + t.id} trin={t} vaerdi={current[t.id] || ""} onChange={(v) => skrivTrin(t.id, v)}
                  niveau={(currentFb?.trin || currentVurd?.trin)?.[t.id]} bemaerkning={delt?.[t.id]} aeldre={currentFb && currentFb.tekst !== tekstNu}
                  selv={currentSelv[t.id]} selvVedFeedback={currentFb?.selv?.[t.id]}
                  saetSelv={(id, n) => setSelv((s) => ({ ...s, [key]: { ...(s[key] || {}), [id]: n } }))}
                  placeholder={`${t.spoergsmaal}`} />
              ))}

              {currentFb && !delt && <div className="ra-fbbox"><h5>Feedback på dine trin</h5>{currentFb.raa}</div>}
              {delt && (
                <DinTur d={delt} svar={dinTur[key]?.svar || ""} vist={!!dinTur[key]?.vist}
                  saet={(x) => setDinTur((s) => ({ ...s, [key]: { ...(s[key] || {}), svar: x } }))}
                  visForslag={() => setDinTur((s) => ({ ...s, [key]: { ...s[key], vist: true } }))} />
              )}

              <div className="ra-btnrow">
                <button className="ra-btn accent" onClick={faaFeedback} disabled={fbLoading}>
                  {fbLoading ? <><span className="ra-spinner" />Læser din tekst…</> : currentFb ? "Få feedback igen" : "Få feedback"}
                </button>
                <button className="ra-btn sec" aria-expanded={visTips} onClick={() => { if (!visTips) noter("tips", omr); setVisTips((v) => !v); }}>{visTips ? "Skjul tips" : "Tips"}</button>
                <button className="ra-btn sec" onClick={visVejledende} disabled={modelLoading || !vejledendeAaben}>
                  {modelLoading ? <><span className="ra-spinner dark" />Henter…</> : (model[key] && !skjulModel[key] ? "Skjul vejledende besvarelse" : "Vejledende besvarelse")}
                </button>
              </div>
              {!vejledendeAaben && <p className="sm-note">Den vejledende besvarelse åbner, når du har fået feedback på dit eget forsøg.</p>}
              {fbErr && <div className="ra-err" role="alert">{fbErr}</div>}
              {modelErr && <div className="ra-err" role="alert">{modelErr}</div>}
              {visTips && <div className="ra-tips"><h5>Tips til {g.navn.toLowerCase()}</h5><ul>{TIPS[omr].map((t, i) => <li key={i}>{t}</li>)}</ul></div>}
              {model[key] && !skjulModel[key] && (
                <div className="ra-modelbox"><h5>Vejledende besvarelse</h5>{model[key]}
                  <p className="note">Et eksempel og ikke et facit. Find ét sted, hvor den er stærkere end din, og ét sted, hvor din er bedst.</p></div>
              )}
            </>
          )}
        </div>
      </div>

      <section className="ra-afslut">
        <div className="ra-trin ra-trin4">
          <div className="ra-trin-hoved">
            <span className="ra-trin-nr">{TRIN4.nr}</span>
            <div className="ra-trin-titel"><b>Samlet konklusion</b><span>{TRIN4.spoergsmaal}</span></div>
            <Maerke niveau={currentKonkVurd?.trin?.t4} />
          </div>
          <p className="ra-trin-hjaelp">{TRIN4.hjaelp} Holder ledelsens forklaring, når du ser på tallene?</p>
          {activeCase.gruppe && <p className="ra-trin-hjaelp"><b>Skriv den sammen,</b> når alle områder er hentet ind ovenfor.</p>}
          <textarea className="ra-ta ra-konk" value={currentKonk} maxLength={MAKS_KONKLUSIONSTEGN} aria-label="Samlet konklusion"
            onChange={(e) => setKonklusion((s) => ({ ...s, [caseId]: e.target.value }))}
            placeholder={`Bind områderne sammen for ${activeCase.navn}, og hold dem op mod forretningsmodellen.`} />
          {currentKonk.trim() && <SelvVurdering id="t4" vaerdi={selv[caseId + ":konklusion"]?.t4} saet={(id, n) => setSelv((s) => ({ ...s, [caseId + ":konklusion"]: { t4: n } }))} />}
          <div className="ra-btnrow">
            <button className="ra-btn accent" onClick={faaKonkFeedback} disabled={konkFbLoading || !selv[caseId + ":konklusion"]?.t4}>
              {konkFbLoading ? <><span className="ra-spinner" />Læser din konklusion…</> : "Få feedback på konklusionen"}
            </button>
          </div>
          {konkFbErr && <div className="ra-err" role="alert">{konkFbErr}</div>}
          {currentKonkFb && <div className="ra-fbbox"><h5>Feedback på konklusionen</h5>{currentKonkFb}<Sammenlign selv={selv[caseId + ":konklusion"]?.t4} claude={currentKonkVurd?.trin?.t4} krav={TRIN4.krav} /></div>}
        </div>

        <div className="ra-rapport">
          <div>
            <h3>Rapporten</h3>
            <p>{antalAnalyseret} af {omraader.length} områder er skrevet, og konklusionen {currentKonk.trim() ? "er med" : "mangler"}. Rapporten samler regnskab, nøgletal, dine tekster og den feedback, du har fået, i ét Word-dokument.</p>
          </div>
          <button className="ra-btn" onClick={downloadRapport}>Hent rapporten (Word)</button>
        </div>
      </section>
    </div>
  );
}
