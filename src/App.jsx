import React, { useState, useEffect, useCallback } from "react";
import { api, noter } from "./api.js";
import { Styles } from "./stil.jsx";
import { hent, gem } from "./gem.js";
import StartView from "./Start.jsx";
import TrappenView from "./Trappen.jsx";
import NoegletalView from "./Noegletal.jsx";
import DuPontView from "./DuPont.jsx";
import OevView from "./Oev.jsx";
import AnalyseView from "./Analyse.jsx";
import StemView from "./Stem.jsx";

/*
  Rammen: login, faner og adresser. Hver fane har sin egen adresse efter #, så
  browserens tilbageknap virker, og underviseren kan sende et link til en
  bestemt side, fx #oev/broen eller #noegletal/ag.
*/
const TABS = [
  { id: "start", label: "Start" },
  { id: "trappen", label: "Formuleringstrappen" },
  { id: "noegletal", label: "Nøgletal" },
  { id: "dupont", label: "DuPont" },
  { id: "oev", label: "Øv dig" },
  { id: "analyse", label: "Analyseopgave" },
  { id: "stem", label: "Stem" },
];
function laesAdresse() {
  const [fane, under] = decodeURIComponent(location.hash.slice(1)).split("/");
  return { fane: TABS.some((t) => t.id === fane) ? fane : "start", under: under || null };
}

function LoginView({ onLogin }) {
  const [kode, setKode] = useState("");
  const [fejl, setFejl] = useState("");
  const [venter, setVenter] = useState(false);

  async function logInd(e) {
    e.preventDefault();
    if (!kode.trim()) { setFejl("Skriv din adgangskode."); return; }
    setVenter(true); setFejl("");
    try {
      const svar = await api("POST", "/api/login", { kode });
      if (svar.underviser) { window.location.href = "/underviser"; return; }
      onLogin(await api("GET", "/api/mig"));
    } catch (err) {
      setFejl(err.message);
    } finally { setVenter(false); }
  }

  return (
    <form className="ra-login ra-fade" onSubmit={logInd}>
      <h2>Log ind</h2>
      <p>Brug den kode, du har fået af din underviser. Den ser sådan ud: <span className="ra-mono">abcd-2345</span>.</p>
      <input className="ra-input ra-mono" value={kode} onChange={(e) => setKode(e.target.value)}
        placeholder="xxxx-xxxx" autoComplete="off" autoCapitalize="off" spellCheck={false} autoFocus />
      <button className="ra-btn" type="submit" disabled={venter}>
        {venter ? <><span className="ra-spinner" />Logger ind…</> : "Log ind"}
      </button>
      {fejl && <div className="ra-err">{fejl}</div>}
      <p className="ra-login-underviser">Underviser? <a href="/underviser">Log ind på underviserens side</a></p>
      <p className="ra-login-note">
        Din underviser kan se, hvor aktiv du er, og hvor langt op ad formuleringstrappen
        du er nået på hvert område – men ikke det, du skriver. Teksterne bruges kun til
        at give dig feedback og gemmes ikke.
      </p>
    </form>
  );
}

export default function App() {
  const [sted, setSted] = useState(laesAdresse);
  // undefined = vi ved det ikke endnu, null = ikke logget ind.
  const [bruger, setBruger] = useState(undefined);
  // Analyseopgaven bliver i baggrunden, når den har været åbnet, så en
  // feedback, der er på vej, ikke går tabt ved et faneskift.
  const [analyse, setAnalyse] = useState({ aaben: false, nr: 0 });
  const [noteret] = useState(() => new Set());

  useEffect(() => { api("GET", "/api/mig").then(setBruger).catch(() => setBruger(null)); }, []);
  useEffect(() => {
    const flyt = () => { setSted(laesAdresse()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", flyt);
    return () => window.removeEventListener("hashchange", flyt);
  }, []);

  // Hver fane noteres første gang i et besøg – ikke ved hvert klik – så
  // underviseren kan se, hvad der bliver brugt.
  useEffect(() => {
    if (!bruger) return;
    if (sted.fane === "analyse") setAnalyse((a) => ({ ...a, aaben: true }));
    const set = hent(bruger, "set", []);
    if (!set.includes(sted.fane)) gem(bruger, "set", [...set, sted.fane]);
    if (!noteret.has(sted.fane)) { noteret.add(sted.fane); noter("fane", sted.fane); }
  }, [bruger, sted.fane]);

  // På en telefon ruller fanerne sidelæns. Den valgte skal kunne ses.
  useEffect(() => {
    const a = document.querySelector(".ra-hoved nav a[aria-current]");
    if (a) a.parentElement.scrollLeft = a.offsetLeft - 60;
  }, [bruger, sted.fane]);

  const gaaTil = useCallback((fane, under, caseId) => {
    if (caseId) {
      const u = hent(bruger, "udkast");
      if (u.caseId !== caseId) { gem(bruger, "udkast", { ...u, caseId, omr: "rentabilitet" }); setAnalyse((a) => ({ ...a, nr: a.nr + 1 })); }
    }
    location.hash = fane + (under ? "/" + under : "");
  }, [bruger]);

  async function logUd() {
    await api("POST", "/api/logud").catch(() => {});
    setBruger(null); setAnalyse({ aaben: false, nr: 0 }); noteret.clear(); location.hash = "";
  }

  const { fane, under } = sted;
  return (
    <div className="ra-root">
      <Styles />
      <header className="ra-hoved">
        <div>
          <a href="#start" className="ra-logo">Regnskabsanalyse</a>
          {bruger && <span className="ra-bruger"><span>{bruger.navn}{bruger.hold && <span className="hold">, {bruger.hold}</span>}</span><button className="ra-link" onClick={logUd}>Log ud</button></span>}
        </div>
        {bruger && (
          <nav aria-label="Sider">
            {TABS.map((t) => (<a key={t.id} href={"#" + t.id} aria-current={fane === t.id ? "page" : undefined}>{t.label}</a>))}
          </nav>
        )}
      </header>
      <div className="ra-wrap">
        {bruger === undefined && <p className="ra-sub"><span className="ra-spinner dark" />Henter…</p>}
        {bruger === null && (
          <div className="ra-forside">
            <div>
              <h1 className="ra-h1">Fra tal til argument</h1>
              <p className="ra-lead">Her træner du at læse et regnskab: Hvad er der sket, hvorfor, er det godt eller skidt, og hvad betyder det for måden, virksomheden tjener penge på?</p>
              <p className="ra-sub">Erhvervsakademi Dania, Markedsføringsøkonom, Sprint 2</p>
            </div>
            <LoginView onLogin={setBruger} />
          </div>
        )}
        {bruger && (
          <main>
            {fane === "start" && <StartView bruger={bruger} gaaTil={gaaTil} />}
            {fane === "trappen" && <TrappenView bruger={bruger} tilAnalyse={() => gaaTil("analyse")} />}
            {fane === "noegletal" && <NoegletalView key={under} aabnet={under} />}
            {fane === "dupont" && <DuPontView bruger={bruger} />}
            {fane === "oev" && <OevView bruger={bruger} under={under} gaaTil={gaaTil} />}
            {fane === "stem" && <StemView />}
            {(fane === "analyse" || analyse.aaben) && (
              <div hidden={fane !== "analyse"}>
                <AnalyseView key={analyse.nr} bruger={bruger} visTrappen={() => gaaTil("trappen")} tilNoegletal={(id) => gaaTil("noegletal", id)} />
              </div>
            )}
          </main>
        )}
        <footer className="ra-footer">Nøgletallene følger lærebogens Bilag 2. Feedback og vejledende besvarelser laves af Claude og kan tage fejl. Hold dem op mod tallene.</footer>
      </div>
    </div>
  );
}
