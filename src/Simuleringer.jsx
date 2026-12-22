import React, { useState, useEffect, useRef } from "react";
import { CASES } from "./data.js";
import { noter } from "./api.js";
import { useGemt } from "./gem.js";
import {
  caseTal, bro, stress, stressGaet, rejse, rejseGaet, frigjort, ekf, muligt2026, BESLUTNINGER, f0, f1, f2, fortegn,
} from "./simulering.js";

/*
  Simuleringerne. Alle følger samme rækkefølge, og den er hele pointen:

    1. Gæt      – den studerende binder sig til et svar
    2. Se       – bevægelsen viser, hvad der sker
    3. Forklar  – den studerende skriver hvorfor, før siden gør det

  På storskærmen er gættet klassens afstemning, og forklaringen tages mundtligt.
*/

const roligt = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

// Går fra 0 til 1, når den startes. Uden bevægelse springer den til slutningen.
function useForloeb(ms = 2200) {
  const [t, setT] = useState(0);
  const ramme = useRef(0);
  useEffect(() => () => cancelAnimationFrame(ramme.current), []);
  function koer() {
    cancelAnimationFrame(ramme.current);
    if (roligt()) { setT(1); return; }
    let start;
    const trin = (nu) => {
      start ??= nu;
      const x = Math.min(1, (nu - start) / ms);
      setT(x);
      if (x < 1) ramme.current = requestAnimationFrame(trin);
    };
    setT(0);
    ramme.current = requestAnimationFrame(trin);
  }
  return [t, koer];
}
const bloed = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const del = (t, fra, til) => bloed((t - fra) / (til - fra));

/* ---------- Rammen om hver simulering ---------- */
function Ramme({ id, gaet, forklaring, huskesaetning, skaerm, koer, t, children }) {
  const [valgt, setValgt] = useState(null);
  const [startet, setStartet] = useState(!!skaerm);
  const [tekst, setTekst] = useState("");
  const [vis, setVis] = useState(false);
  useEffect(() => { if (skaerm) koer(); }, []);

  function se() { setStartet(true); koer(); noter("simulering", id); }
  const faerdig = startet && t >= 1;
  const ramt = valgt === gaet.svar;

  return (
    <div className="sm-ramme">
      {!skaerm && (
        <section className="sm-gaet">
          <p className="sm-skridt"><b>1</b> Gæt først</p>
          <p className="sm-spm">{gaet.spoergsmaal}</p>
          <div className="sm-valg">
            {gaet.valg.map((v, i) => (
              <button key={v} disabled={startet} aria-pressed={valgt === i}
                className={(valgt === i ? "valgt" : "") + (faerdig && i === gaet.svar ? " svar" : "")}
                onClick={() => setValgt(i)}>{v}</button>
            ))}
          </div>
          {!startet && <button className="ra-btn accent" disabled={valgt === null} onClick={se}>Se, hvad der sker</button>}
        </section>
      )}
      {startet && (
        <section className="sm-scene">
          {!skaerm && <p className="sm-skridt"><b>2</b> Se, hvad der sker</p>}
          {children(faerdig)}
          {faerdig && <button className="ra-link" onClick={koer}>Afspil igen</button>}
        </section>
      )}
      {faerdig && (
        <section className="sm-forklar">
          {!skaerm && (
            <>
              <p className="sm-skridt"><b>3</b> Forklar det selv</p>
              <p className="sm-ramt">{ramt ? "Dit gæt holdt." : `Du gættede på “${gaet.valg[valgt]}”. Det blev “${gaet.valg[gaet.svar]}”.`} Hvorfor går det sådan?</p>
              <textarea className="ra-ta sm-ta" value={tekst} onChange={(e) => setTekst(e.target.value)} aria-label="Din forklaring"
                placeholder="Skriv en eller to sætninger, før du læser forklaringen." />
            </>
          )}
          {!vis ? (
            <button className="ra-btn sec sm" disabled={!skaerm && tekst.trim().length < 20} onClick={() => setVis(true)}>Vis forklaringen</button>
          ) : (
            <div className="ra-callout sm-svar">
              {forklaring}
              <p><b>Tag med til din analyse:</b> {huskesaetning}</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

function Skyder({ navn, vaerdi, min, max, step, saet, vis }) {
  return (
    <label className="sm-skyder">
      <span>{navn}<b>{vis(vaerdi)}</b></span>
      <input type="range" min={min} max={max} step={step} value={vaerdi} onChange={(e) => saet(Number(e.target.value))} />
    </label>
  );
}

/* ---------- Broen ---------- */
function Broen({ c, d, skaerm }) {
  const [t, koer] = useForloeb(2600);
  const b = bro(d.n);
  const maks = Math.max(b.fra, b.til, b.fra + b.ogEffekt) * 1.18;
  const y = (x) => 230 - (x / maks) * 200;
  const midt = b.fra + b.ogEffekt;
  const soejler = [
    { navn: "2024", fra: 0, til: b.fra, tekst: f1(b.fra) + " %", farve: "var(--o-rent)", t: del(t, 0, 0.2) },
    { navn: "Overskudsgraden", fra: b.fra, til: midt, tekst: fortegn(b.ogEffekt), farve: "var(--o-indt)", t: del(t, 0.25, 0.5) },
    { navn: "Omsætningshastigheden", fra: midt, til: b.til, tekst: fortegn(b.aohEffekt), farve: "var(--o-kap)", t: del(t, 0.55, 0.8) },
    { navn: "2025", fra: 0, til: b.til, tekst: f1(b.til) + " %", farve: "var(--o-rent)", t: del(t, 0.85, 1) },
  ];
  const op = b.til >= b.fra;
  return (
    <Ramme id="broen" t={t} koer={koer} skaerm={skaerm}
      gaet={{
        spoergsmaal: `${c.navn}: Afkastningsgraden ${op ? "steg" : "faldt"} fra ${f1(b.fra)} % til ${f1(b.til)} %. Hvad flyttede den mest?`,
        valg: ["Overskudsgraden: hvad de beholder af hver krone", "Omsætningshastigheden: hvor hårdt kapitalen arbejder", "Nogenlunde lige meget af hver"], svar: b.svar,
      }}
      forklaring={<p>Overskudsgraden gik fra {f1(d.n[0].og)} % til {f1(d.n[1].og)} %, og omsætningshastigheden fra {f2(d.n[0].aoh)} til {f2(d.n[1].aoh)}. Ganges ændringen i overskudsgraden med omsætningshastigheden i 2024, får du {fortegn(b.ogEffekt)} procentpoint. Resten, {fortegn(b.aohEffekt)}, kommer fra omsætningshastigheden.{d.fuld ? "" : " Begge er her regnet på bruttofortjenesten, fordi omsætningen ikke er oplyst."}</p>}
      huskesaetning="Broen siger, hvilken gren af pyramiden årsagen ligger på. Hvorfor grenen flyttede sig, undersøger du under indtjeningsevne eller kapitaltilpasning.">
      {() => (
        <svg viewBox="0 0 640 290" className="sm-svg" role="img" aria-label={`Afkastningsgraden fra ${f1(b.fra)} til ${f1(b.til)} procent: overskudsgraden ${fortegn(b.ogEffekt)}, omsætningshastigheden ${fortegn(b.aohEffekt)} procentpoint`}>
          <line x1="20" x2="620" y1="230" y2="230" stroke="var(--line)" strokeWidth="1.5" />
          {soejler.map((s, i) => {
            const til = s.fra + (s.til - s.fra) * s.t;
            const top = y(Math.max(s.fra, til)), h = Math.max(s.t > 0 ? 2 : 0, Math.abs(y(s.fra) - y(til)));
            const x = 45 + i * 150;
            return (
              <g key={s.navn}>
                <rect x={x} y={top} width="100" height={h} rx="4" fill={s.farve} />
                {i < 3 && s.t >= 1 && <line x1={x + 100} x2={x + 150} y1={y(s.til)} y2={y(s.til)} stroke="var(--slate)" strokeDasharray="4 4" />}
                <text x={x + 50} y={top - 9} textAnchor="middle" className="sm-tal" opacity={s.t}>{s.tekst}</text>
                <text x={x + 50} y="254" textAnchor="middle" className="sm-akse">{s.navn.length > 15 ? "Omsætnings-" : s.navn}</text>
                {s.navn.length > 15 && <text x={x + 50} y="271" textAnchor="middle" className="sm-akse">hastigheden</text>}
              </g>
            );
          })}
        </svg>
      )}
    </Ramme>
  );
}

/* ---------- Stresstest ---------- */
function Stresstest({ c, d, skaerm }) {
  const [t, koer] = useForloeb(2000);
  const [v, setV] = useState({ salg: -10, margin: 0, kap: 0 });
  const p = d.p[1];
  const g = stressGaet(p);
  const s = stress(p, t < 1 ? { salg: -10 * bloed(t) } : v);
  const aendring = ((s.R - p.R) / Math.abs(p.R)) * 100;
  const raekker = [["Omsætning", p.O, s.O], ["Vareforbrug", p.VF, s.VF], ["Kapacitetsomkostninger", p.KAP, s.KAP], ["Resultat af primær drift", p.R, s.R]];
  const saet = (k) => (x) => setV((o) => ({ ...o, [k]: x }));
  return (
    <Ramme id="stress" t={t} koer={() => { setV({ salg: -10, margin: 0, kap: 0 }); koer(); }} skaerm={skaerm}
      gaet={{ spoergsmaal: `${c.navn} mister 10 % af omsætningen. Hvor meget falder resultatet af primær drift?`, valg: g.valg, svar: g.svar }}
      forklaring={<p>Vareforbruget falder med salget, men kapacitetsomkostningerne på {f0(p.KAP)} t.kr. bliver stående. De mistede {f0((p.BR / p.O) * p.O * 0.1)} t.kr. i bruttoresultat rammer derfor resultatet krone for krone, og det falder {f1(g.fald)} %. Sikkerhedsmarginen siger det samme: Omsætningen kan falde {f1(stress(p).sm)} %, før overskuddet er væk.</p>}
      huskesaetning="Høje kapacitetsomkostninger gør resultatet følsomt – i begge retninger. Brug sikkerhedsmarginen som målestok på trin 3.">
      {(faerdig) => (
        <>
          <div className="sm-storetal">
            <div><span>Resultat af primær drift</span><b>{f0(s.R)}</b><small>{Math.abs(aendring) < 0.05 ? "som i 2025" : `${fortegn(aendring)} % mod 2025`}</small></div>
            <div><span>Afkastningsgrad</span><b>{f1(s.ag)} %</b><small>2025: {f1(d.n[1].ag)} %</small></div>
            <div><span>Sikkerhedsmargin</span><b>{f1(s.sm)} %</b><small>2025: {f1(d.n[1].sm)} %</small></div>
          </div>
          <div className="sm-bjaelker">
            {raekker.map(([navn, foer, nu], i) => (
              <div key={navn}>
                <span>{navn}</span>
                <div className="spor"><i className="foer" style={{ width: `${(foer / p.O) * 80}%` }} /><i className={"nu" + (i === 3 ? " res" : "") + (nu < 0 ? " minus" : "")} style={{ width: `${Math.min(100, (Math.abs(nu) / p.O) * 80)}%` }} /></div>
                <b>{f0(nu)}</b>
              </div>
            ))}
            <p className="sm-note">Den lyse bjælke er 2025. Beløb i 1.000 kr.</p>
          </div>
          {faerdig && (
            <div className="sm-skydere">
              <Skyder navn="Omsætning" vaerdi={v.salg} min={-40} max={30} step={1} saet={saet("salg")} vis={(x) => `${x > 0 ? "+" : ""}${x} %`} />
              <Skyder navn="Bruttomargin" vaerdi={v.margin} min={-8} max={8} step={0.5} saet={saet("margin")} vis={(x) => `${fortegn(x)} pct.point`} />
              <Skyder navn="Kapacitetsomkostninger" vaerdi={v.kap} min={-25} max={25} step={1} saet={saet("kap")} vis={(x) => `${x > 0 ? "+" : ""}${x} %`} />
              <p className="sm-note">Prøv: Hvor meget skal kapacitetsomkostningerne ned, før resultatet er tilbage på {f0(p.R)}? Vareforbrug og lager følger salget, mens anlæg og likvider holdes fast.</p>
            </div>
          )}
        </>
      )}
    </Ramme>
  );
}

/* ---------- Pengenes rejse ---------- */
function Rejsen({ c, d, skaerm }) {
  const [t, koer] = useForloeb(3200);
  const [v, setV] = useState({ lager: 0, debitor: 0, kreditor: 0 });
  const p = d.p[1];
  const [r24, r25] = d.n.map(rejse);
  const g = rejseGaet(r25.ialt, c.navn.length);
  const nu = { lager: r25.lager - v.lager, debitor: r25.debitor - v.debitor, kreditor: r25.kreditor + v.kreditor };
  const laengde = nu.lager + nu.debitor;
  const skala = 100 / Math.max(r24.lager + r24.debitor, r25.lager + r25.debitor, laengde, nu.kreditor);
  const dag = laengde * Math.min(1, t * 1.05);
  const penge = frigjort(p, v);
  const saet = (k) => (x) => setV((o) => ({ ...o, [k]: x }));
  return (
    <Ramme id="rejsen" t={t} koer={koer} skaerm={skaerm}
      gaet={{ spoergsmaal: `${c.navn} betaler for varer i dag. Hvor mange dage går der, før pengene er hjemme igen (2025)?`, valg: g.valg, svar: g.svar }}
      forklaring={<p>Varerne ligger {f0(r25.lager)} dage på lager, og kunden betaler {f0(r25.debitor)} dage efter salget. Leverandøren venter {f0(r25.kreditor)} dage på sine penge, så virksomheden skal selv finansiere de sidste {f0(r25.ialt)} dage. I 2024 var det {f0(r24.ialt)} dage.</p>}
      huskesaetning="Tiden kan gøres kortere tre steder: lageret, kunderne og leverandørerne. Hver dag koster likviditet, også når der er overskud.">
      {(faerdig) => (
        <>
          <div className="sm-storetal">
            <div><span>Dag</span><b>{f0(dag)}</b><small>{dag < nu.lager ? "varen ligger på lager" : dag < laengde ? "kunden har ikke betalt" : "pengene er hjemme"}</small></div>
            <div><span>Dage, I selv betaler</span><b>{f0(nu.lager + nu.debitor - nu.kreditor)}</b><small>2024: {f0(r24.ialt)} · 2025: {f0(r25.ialt)}</small></div>
          </div>
          <div className="sm-rejse">
            <div className="linje">
              <i className="lager" style={{ width: `${nu.lager * skala}%` }}>Lager {f0(nu.lager)}</i>
              <i className="debitor" style={{ width: `${nu.debitor * skala}%` }}>Kunder {f0(nu.debitor)}</i>
              <span className="moent" style={{ left: `${dag * skala}%` }}>kr</span>
            </div>
            <div className="linje under">
              <i className="kreditor" style={{ width: `${nu.kreditor * skala}%` }}>Leverandør {f0(nu.kreditor)}</i>
              <i className="selv" style={{ width: `${Math.max(0, laengde - nu.kreditor) * skala}%` }}>Jeres egne penge</i>
            </div>
          </div>
          {faerdig && (
            <div className="sm-skydere">
              <Skyder navn="Færre dage på lager" vaerdi={v.lager} min={0} max={Math.floor(r25.lager * 0.5)} step={1} saet={saet("lager")} vis={(x) => `${x} dage`} />
              <Skyder navn="Kortere kredit til kunderne" vaerdi={v.debitor} min={0} max={Math.floor(r25.debitor * 0.5)} step={1} saet={saet("debitor")} vis={(x) => `${x} dage`} />
              <Skyder navn="Længere kredit hos leverandøren" vaerdi={v.kreditor} min={0} max={30} step={1} saet={saet("kreditor")} vis={(x) => `${x} dage`} />
              <p className="sm-frigjort">Det frigør <b>{f0(penge)} t.kr.</b> Til sammenligning havde virksomheden {f0(p.LK)} t.kr. i likvider. Hvem kommer til at betale for det?</p>
            </div>
          )}
          <p className="sm-note">Lagerdage er regnet på vareforbruget, kundernes dage på omsætningen og leverandørens på varekøbet.</p>
        </>
      )}
    </Ramme>
  );
}

/* ---------- Gearingsvippen ---------- */
function Vippen({ c, d, skaerm }) {
  const n = d.n[1];
  const [t, koer] = useForloeb(2000);
  const [ag, setAg] = useState(n.ag - 2);
  const [gearing, setGearing] = useState(n.gearing);
  const agNu = t < 1 ? n.ag - 2 * bloed(t) : ag;
  const e0 = ekf(n.ag, n.fkf, n.gearing), e = ekf(agNu, n.fkf, gearing);
  const marginal = agNu - n.fkf;
  const vinkel = Math.max(-14, Math.min(14, -marginal * 1.6));
  return (
    <Ramme id="vippen" t={t} skaerm={skaerm}
      koer={() => { setAg(n.ag - 2); setGearing(n.gearing); koer(); }}
      gaet={{
        spoergsmaal: `${c.navn}: Afkastningsgraden falder 2 procentpoint, fra ${f1(n.ag)} % til ${f1(n.ag - 2)} %. Hvad sker der med egenkapitalens forrentning (før skat)?`,
        valg: ["Den falder mindre end 2 procentpoint", "Den falder præcis 2 procentpoint", "Den falder mere end 2 procentpoint"], svar: 2,
      }}
      forklaring={<p>For hver krone egenkapital er der lånt {f2(n.gearing)} kr. Långiverne skal have deres {f1(n.fkf)} %, uanset hvordan det går, så ejerne bærer faldet for begge dele. Egenkapitalens forrentning falder derfor 2 × (1 + {f2(n.gearing)}) = {f1(2 * (1 + n.gearing))} procentpoint.{n.ag > n.fkf && n.ag - 2 < n.fkf ? " Samtidig kom afkastningsgraden under lånerenten, og så trækker gælden ned i stedet for at løfte." : ""}</p>}
      huskesaetning="Sammenlign altid afkastningsgraden med fremmedkapitalens forrentning, før du kalder gearing god eller dårlig.">
      {(faerdig) => (
        <>
          <div className="sm-storetal">
            <div><span>Egenkapitalens forrentning, før skat</span><b>{f1(e)} %</b><small>{Math.abs(e - e0) < 0.05 ? "udgangspunktet" : `${fortegn(e - e0)} pct.point`}</small></div>
            <div><span>Forskel til lånerenten</span><b>{fortegn(marginal)}</b><small>{marginal > 0.05 ? "gælden løfter ejernes afkast" : marginal < -0.05 ? "gælden trækker ejernes afkast ned" : "gælden gør hverken til eller fra"}</small></div>
          </div>
          <svg viewBox="0 0 640 250" className="sm-svg" role="img" aria-label={`Vippe: afkastningsgrad ${f1(agNu)} procent mod lånerente ${f1(n.fkf)} procent`}>
            <path d="M320 128 L290 214 L350 214 Z" fill="var(--navy)" />
            <g transform={`rotate(${vinkel} 320 128)`}>
              <rect x="80" y="122" width="480" height="12" rx="6" fill="var(--slate)" />
              <rect x="86" y="62" width="150" height="60" rx="8" fill="var(--o-sol)" />
              <text x="161" y="87" textAnchor="middle" className="sm-hvid">Lånerente</text>
              <text x="161" y="109" textAnchor="middle" className="sm-hvid stor">{f1(n.fkf)} %</text>
              <rect x="404" y="62" width="150" height="60" rx="8" fill="var(--o-rent)" />
              <text x="479" y="87" textAnchor="middle" className="sm-hvid">Afkastningsgrad</text>
              <text x="479" y="109" textAnchor="middle" className="sm-hvid stor">{f1(agNu)} %</text>
            </g>
            <text x="320" y="238" textAnchor="middle" className="sm-akse">Lånte kroner pr. egen krone: {f2(gearing)}</text>
          </svg>
          {faerdig && (
            <div className="sm-skydere">
              <Skyder navn="Afkastningsgrad" vaerdi={ag} min={-5} max={Math.ceil(n.ag + 10)} step={0.1} saet={setAg} vis={(x) => `${f1(x)} %`} />
              <Skyder navn="Finansiel gearing" vaerdi={gearing} min={0} max={5} step={0.1} saet={setGearing} vis={f2} />
              <p className="sm-note">Prøv: Sæt afkastningsgraden lig med lånerenten, og træk så i gearingen. Hvad sker der? Lånerenten holdes fast på {f1(n.fkf)} %.</p>
            </div>
          )}
        </>
      )}
    </Ramme>
  );
}

/* ---------- Ledelsesrummet ---------- */
function Ledelsesrummet({ c, d, bruger }) {
  const [alle, saetAlle] = useGemt(bruger, "ledelse");
  const mit = alle[c.id] || { valg: {}, hvorfor: {}, vist: false };
  const saet = (ny) => saetAlle((a) => ({ ...a, [c.id]: { ...(a[c.id] || { valg: {}, hvorfor: {}, vist: false }), ...ny } }));
  const klar = BESLUTNINGER.every((b) => mit.valg[b.id] && (mit.hvorfor[b.id] || "").trim().length >= 25);
  const p = d.p[1], n = d.n[1];
  const m = muligt2026(p, mit.valg);
  const raekker = [
    ["Omsætning (1.000 kr.)", f0(p.O), f0(m.O)], ["Resultat af primær drift (1.000 kr.)", f0(p.R), f0(m.R)],
    ["Overskudsgrad", f1(n.og) + " %", f1(m.og) + " %"], ["Aktivernes omsætningshastighed", f2(n.aoh), f2(m.aoh)],
    ["Afkastningsgrad", f1(n.ag) + " %", f1(m.ag) + " %"], ["Egenkapitalens forrentning", f1(n.ekf) + " %", f1(m.ekf) + " %"],
    ["Soliditetsgrad", f1(n.sol) + " %", f1(m.sol) + " %"], ["Gæld i alt (1.000 kr.)", f0(p.A - p.EK), f0(m.gaeld)],
  ];
  return (
    <div className="sm-ledelse">
      <p className="ra-lead" style={{ marginTop: 0 }}>I er ledelsen i {c.navn}. Træf tre beslutninger for 2026, og begrund hver af dem med tal fra analysen. Så ser I et muligt 2026.</p>
      {BESLUTNINGER.map((b, i) => (
        <fieldset key={b.id} disabled={mit.vist}>
          <legend><span className="ra-trin-nr">{i + 1}</span>{b.spoergsmaal}</legend>
          <div className="sm-kort">
            {b.valg.map((v) => (
              <label key={v.id} className={mit.valg[b.id] === v.id ? "valgt" : ""}>
                <input type="radio" name={`${c.id}-${b.id}`} checked={mit.valg[b.id] === v.id} onChange={() => saet({ valg: { ...mit.valg, [b.id]: v.id } })} />
                <b>{v.navn}</b><span>Antagelse: {v.antagelse}</span>
              </label>
            ))}
          </div>
          <textarea className="ra-ta sm-ta" value={mit.hvorfor[b.id] || ""} aria-label={`Begrundelse for beslutning ${i + 1}`}
            onChange={(e) => saet({ hvorfor: { ...mit.hvorfor, [b.id]: e.target.value } })} placeholder="Vi vælger det, fordi … (nævn mindst ét nøgletal)" />
        </fieldset>
      ))}
      {!mit.vist ? (
        <>
          <button className="ra-btn accent" disabled={!klar} onClick={() => { saet({ vist: true }); noter("simulering", "ledelsen"); }}>Se et muligt 2026</button>
          {!klar && <p className="sm-note">Knappen åbner, når alle tre beslutninger er truffet og begrundet.</p>}
        </>
      ) : (
        <div className="sm-2026">
          <h4>Et muligt 2026</h4>
          <div className="ra-tablewrap"><table className="ra-table">
            <thead><tr><th>Nøgletal</th><th className="num">2025</th><th className="num">Muligt 2026</th></tr></thead>
            <tbody>{raekker.map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="num">{r[1]}</td><td className="num"><b>{r[2]}</b></td></tr>)}</tbody>
          </table></div>
          <p className="sm-note">Det er en beregning på de antagelser, der står på kortene, og ikke en prognose. Renten er den samme som i 2025, og skatten er 22 %.</p>
          <label className="sm-efter"><b>Hvilken antagelse tror I mindst på, og hvad sker der, hvis den ikke holder?</b>
            <textarea className="ra-ta sm-ta" value={mit.hvorfor.efter || ""} onChange={(e) => saet({ hvorfor: { ...mit.hvorfor, efter: e.target.value } })} />
          </label>
          <button className="ra-btn sec sm" onClick={() => saet({ vist: false })}>Ændr beslutningerne</button>
          <p className="sm-note">Beslutninger og begrundelser kommer med i Word-rapporten for {c.navn}.</p>
        </div>
      )}
    </div>
  );
}
export function ledelseTekst(mit) {
  if (!mit?.vist) return "";
  const led = BESLUTNINGER.map((b) => `${b.titel}: ${b.valg.find((v) => v.id === mit.valg[b.id])?.navn}. ${mit.hvorfor[b.id] || ""}`);
  if (mit.hvorfor.efter) led.push(`Den svageste antagelse: ${mit.hvorfor.efter}`);
  return led.join("\n\n");
}

/* ---------- Oversigten ---------- */
export const SIMULERINGER = [
  { id: "broen", navn: "Broen", kort: "Hvad flyttede afkastningsgraden?", C: Broen },
  { id: "stress", navn: "Stresstest", kort: "Hvad sker der, når salget svigter?", C: Stresstest, fuld: true },
  { id: "rejsen", navn: "Pengenes rejse", kort: "Hvor længe er pengene væk?", C: Rejsen, fuld: true },
  { id: "vippen", navn: "Gearingsvippen", kort: "Hvornår løfter gælden, og hvornår trækker den ned?", C: Vippen },
  { id: "ledelsen", navn: "Ledelsesrummet", kort: "Tre beslutninger og et muligt 2026", C: Ledelsesrummet, fuld: true },
];

export function Simulering({ id, c, skaerm, bruger }) {
  const s = SIMULERINGER.find((x) => x.id === id);
  const d = caseTal(c);
  if (!d || (s.fuld && !d.fuld))
    return <div className="ra-callout">{c?.navn} oplyser ikke sin omsætning, og den skal bruges her. Vælg en anden case, eller undersøg, hvad I selv kan finde ud af om omsætningen.</div>;
  return <s.C key={id + c.id + (c.navn || "")} c={c} d={d} skaerm={skaerm} bruger={bruger} />;
}

export const casesTilValg = (aiCase) => (aiCase ? [...CASES, aiCase] : CASES);
