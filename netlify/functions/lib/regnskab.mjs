// Nøgletallene regnet ud fra et regnskab – ét sted, så klienten, simuleringerne
// og de AI-genererede cases bruger samme formler (lærebogens Bilag 2).
//
// Et regnskab har samme form som i de faste cases: lister af [post, 2024, 2025]
// under resultat, aktiver, passiver og supplerende. Beløb i 1.000 kr.

export const tal = v => {
  const n = Number(String(v ?? "").replace(/\./g, "").replace(",", ".").replace(/−/g, "-"));
  return Number.isFinite(n) ? n : 0;
};

const da = (x, dec) => x.toLocaleString("da-DK", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: true });

// Posterne for ét år: 0 = 2024, 1 = 2025.
export function poster(regnskab, aar) {
  const find = (gruppe, start) => tal(regnskab[gruppe]?.find(r => r[0].startsWith(start))?.[aar + 1]);
  return {
    O: find("resultat", "Nettoomsætning"), VF: find("resultat", "Vareforbrug"), BR: find("resultat", "Bruttoresultat"),
    KAP: find("resultat", "Kapacitetsomkostninger"), R: find("resultat", "Resultat af primær drift"),
    NF: find("resultat", "Renteomkostninger"), AR: find("resultat", "Årets resultat"),
    IA: find("aktiver", "Immaterielle"), MA: find("aktiver", "Materielle"), ANL: find("aktiver", "Anlægsaktiver i alt"),
    LG: find("aktiver", "Varelager"), DB: find("aktiver", "Varedebitorer"), LK: find("aktiver", "Likvide"),
    OA: find("aktiver", "Omsætningsaktiver i alt"), A: find("aktiver", "Aktiver i alt"),
    EK: find("passiver", "Egenkapital"), LF: find("passiver", "Langfristede"), KF: find("passiver", "Kortfristet"),
    KR: find("passiver", "– heraf leverandørgæld"),
    GA: find("supplerende", "Gennemsnitlig balancesum"), GEK: find("supplerende", "Gennemsnitlig egenkapital"),
    GFK: find("supplerende", "Gennemsnitlig fremmedkapital"), VK: find("supplerende", "Varekøb"),
    PS: find("supplerende", "Pengestrøm"), AKT: find("supplerende", "Antal aktier"), KURS: find("supplerende", "Børskurs"),
  };
}

// De rå nøgletal – procenter som tal, fx 12,2 for 12,2 %.
export function noegletal(p) {
  const nulpunkt = p.KAP / (p.BR / p.O);
  const eps = (p.AR * 1000) / p.AKT;
  const indre = (p.EK * 1000) / p.AKT;
  return {
    ag: (p.R / p.GA) * 100, og: (p.R / p.O) * 100, aoh: p.O / p.GA, ekf: (p.AR / p.GEK) * 100,
    fkf: (p.NF / p.GFK) * 100, gearing: p.GFK / p.GEK,
    bm: (p.BR / p.O) * 100, dg: (p.KAP / (p.KAP + p.VF)) * 100, kg: p.BR / p.KAP, nulpunkt,
    sm: ((p.O - nulpunkt) / p.O) * 100,
    anl: p.O / p.ANL, immat: p.O / p.IA, mat: p.O / p.MA,
    lager: p.VF / p.LG, debitor: p.O / p.DB, kreditor: p.VK / p.KR, ps: (p.PS / p.O) * 100,
    sol: (p.EK / p.A) * 100, anlgrad: (p.ANL / p.A) * 100, kapbind: p.ANL / (p.EK + p.LF),
    likv1: ((p.OA - p.LG) / p.KF) * 100, likv2: (p.OA / p.KF) * 100,
    eps, pe: p.KURS / eps, indre, ki: p.KURS / indre,
  };
}

export const dage = hastighed => 365 / hastighed;

/* ---------- Tabellerne pr. område ---------- */
const pct = x => da(x, 1) + " %";
const udvPct = (a, b) => (Math.abs(b - a) < 0.05 ? "≈ uændret" : `${b > a ? "↑" : "↓"} ${da(Math.abs(b - a), 1)} pct.point`);
const udvTal = (a, b, [op, ned] = ["stigende", "faldende"]) =>
  Math.abs(b / a - 1) < 0.02 ? "≈ uændret" : b > a ? `↑ ${op}` : `↓ ${ned}`;

const raekkePct = (n, a, b) => ({ n, a: pct(a), b: pct(b), udv: udvPct(a, b) });
const raekkeTal = (n, a, b, dec = 2, enhed = "") => ({ n, a: da(a, dec) + enhed, b: da(b, dec) + enhed, udv: udvTal(a, b) });
const raekkeDage = (n, a, b) => ({
  n, a: `${da(a, 1)} (${da(dage(a), 0)} dage)`, b: `${da(b, 1)} (${da(dage(b), 0)} dage)`,
  udv: udvTal(a, b, ["hurtigere", "langsommere"]),
});
const raekkeIndeks = (n, a, b) => ({ n, a: "100", b: da((b / a) * 100, 1), udv: b >= a ? "↑ vækst" : "↓ fald" });

export function beregnAnalyse(regnskab) {
  const p = poster(regnskab, 0), q = poster(regnskab, 1);
  const a = noegletal(p), b = noegletal(q);
  return {
    rentabilitet: { noegletal: [
      raekkePct("Afkastningsgrad", a.ag, b.ag), raekkePct("Overskudsgrad", a.og, b.og),
      raekkeTal("Aktivernes omsætningshastighed", a.aoh, b.aoh), raekkePct("Egenkapitalens forrentning", a.ekf, b.ekf),
      raekkePct("Fremmedkapitalens forrentning", a.fkf, b.fkf), raekkeTal("Finansiel gearing", a.gearing, b.gearing),
    ] },
    indtjeningsevne: { noegletal: [
      raekkePct("Bruttomargin", a.bm, b.bm), raekkeIndeks("Indekstal – omsætning (2024=100)", p.O, q.O),
      raekkeIndeks("Indekstal – primært resultat (2024=100)", p.R, q.R), raekkePct("Driftsmæssig gearing", a.dg, b.dg),
      raekkeTal("Kapacitetsgrad", a.kg, b.kg), raekkeTal("Nulpunktsomsætning (1.000 kr.)", a.nulpunkt, b.nulpunkt, 0),
      raekkePct("Sikkerhedsmargin", a.sm, b.sm),
    ] },
    kapital: { noegletal: [
      raekkeTal("Anlægsaktivernes omsætningshastighed", a.anl, b.anl), raekkeTal("Immaterielle anlægsaktivers oms.hastighed", a.immat, b.immat),
      raekkeTal("Materielle omsætningshastighed", a.mat, b.mat), raekkeDage("Varelagerets omsætningshastighed", a.lager, b.lager),
      raekkeDage("Varedebitorernes oms.hastighed", a.debitor, b.debitor), raekkeDage("Varekreditorernes oms.hastighed", a.kreditor, b.kreditor),
      raekkePct("Pengestrøm fra primær drift / omsætning", a.ps, b.ps),
    ] },
    soliditet: { noegletal: [
      raekkePct("Soliditetsgrad", a.sol, b.sol), raekkePct("Anlægsgrad", a.anlgrad, b.anlgrad),
      raekkeTal("Kapitalbindingsgrad", a.kapbind, b.kapbind), raekkePct("Likviditetsgrad I (ekskl. varelager)", a.likv1, b.likv1),
      raekkePct("Likviditetsgrad II (inkl. varelager)", a.likv2, b.likv2),
    ] },
    boers: { noegletal: [
      raekkeTal("Resultat pr. aktie", a.eps, b.eps, 2, " kr."), raekkeTal("P/E-værdien", a.pe, b.pe, 1),
      raekkeTal("Indre værdi pr. aktie", a.indre, b.indre, 2, " kr."), raekkeTal("Kurs/Indre værdi", a.ki, b.ki),
    ] },
  };
}

/* ---------- Et AI-genereret regnskab ---------- */
// AI'en leverer kun de poster, der ikke kan regnes ud. Summerne regnes her, så
// balancen altid stemmer, og nøgletallene ikke kan være opfundet. Returnerer
// null, hvis posterne ikke kan blive til et muligt regnskab.
const AI_POSTER = ["omsaetning", "vareforbrug", "kapacitetsomkostninger", "renter", "immaterielle", "materielle", "varelager", "debitorer", "likvider", "egenkapital", "langfristet", "leverandoergaeld", "pengestroem", "kurs"];

export const aiRegnskabStruktur = () =>
  "{\n" + AI_POSTER.map(k => `    "${k}": [<2024>, <2025>]`).join(",\n") +
  `,\n    "antal_aktier": <tal>,\n    "aktiver_2023": <tal>,\n    "egenkapital_2023": <tal>,\n    "varelager_2023": <tal>\n  }`;

export function byggRegnskab(raa) {
  if (!raa || typeof raa !== "object") return null;
  const v = {};
  for (const k of AI_POSTER) {
    const par = raa[k];
    if (!Array.isArray(par) || par.length !== 2 || !par.every(x => Number.isFinite(x) && x > 0)) {
      // Pengestrømmen er den eneste post, der må være negativ.
      if (!(k === "pengestroem" && Array.isArray(par) && par.length === 2 && par.every(Number.isFinite))) return null;
    }
    v[k] = par;
  }
  for (const k of ["antal_aktier", "aktiver_2023", "egenkapital_2023", "varelager_2023"])
    if (!(Number.isFinite(raa[k]) && raa[k] > 0)) return null;
  if (raa.egenkapital_2023 >= raa.aktiver_2023) return null;

  const par = f => [0, 1].map(f);
  const br = par(i => v.omsaetning[i] - v.vareforbrug[i]);
  const drift = par(i => br[i] - v.kapacitetsomkostninger[i]);
  const foerSkat = par(i => drift[i] - v.renter[i]);
  const skat = par(i => Math.max(0, Math.round(foerSkat[i] * 0.22)));
  const anl = par(i => v.immaterielle[i] + v.materielle[i]);
  const oms = par(i => v.varelager[i] + v.debitorer[i] + v.likvider[i]);
  const aktiver = par(i => anl[i] + oms[i]);
  const kort = par(i => aktiver[i] - v.egenkapital[i] - v.langfristet[i]);
  // Uden positive resultater giver nulpunkt, P/E og indeks ingen mening på
  // dette niveau, og leverandørgælden er en del af den kortfristede gæld.
  if (br.some(x => x <= 0) || drift.some(x => x <= 0) || foerSkat.some(x => x <= 0)) return null;
  if (kort.some((x, i) => x < v.leverandoergaeld[i])) return null;

  const gns = (serie, start) => [(start + serie[0]) / 2, (serie[0] + serie[1]) / 2];
  const ga = gns(aktiver, raa.aktiver_2023), gek = gns(v.egenkapital, raa.egenkapital_2023);
  const koeb = [v.vareforbrug[0] + v.varelager[0] - raa.varelager_2023, v.vareforbrug[1] + v.varelager[1] - v.varelager[0]];
  if (koeb.some(x => x <= 0)) return null;
  const r = (navn, x, dec = 0) => [navn, da(x[0], dec), da(x[1], dec)];
  return {
    resultat: [
      r("Nettoomsætning", v.omsaetning), r("Vareforbrug", v.vareforbrug), r("Bruttoresultat", br),
      r("Kapacitetsomkostninger", v.kapacitetsomkostninger), r("Resultat af primær drift", drift),
      r("Renteomkostninger, netto", v.renter), r("Resultat før skat", foerSkat), r("Skat (22 %)", skat),
      r("Årets resultat", par(i => foerSkat[i] - skat[i])),
    ],
    aktiver: [
      r("Immaterielle anlægsaktiver", v.immaterielle), r("Materielle anlægsaktiver", v.materielle), r("Anlægsaktiver i alt", anl),
      r("Varelager", v.varelager), r("Varedebitorer", v.debitorer), r("Likvide beholdninger", v.likvider),
      r("Omsætningsaktiver i alt", oms), r("Aktiver i alt", aktiver),
    ],
    passiver: [
      r("Egenkapital", v.egenkapital), r("Langfristede forpligtelser", v.langfristet), r("Kortfristet gæld", kort),
      r("– heraf leverandørgæld", v.leverandoergaeld), r("Passiver i alt", aktiver),
    ],
    supplerende: [
      r("Gennemsnitlig balancesum", ga), r("Gennemsnitlig egenkapital", gek),
      r("Gennemsnitlig fremmedkapital", par(i => ga[i] - gek[i])), r("Varekøb", koeb),
      r("Pengestrøm fra primær drift", v.pengestroem), r("Antal aktier (stk.)", [raa.antal_aktier, raa.antal_aktier]),
      r("Børskurs ultimo (kr.)", v.kurs, v.kurs.every(Number.isInteger) ? 0 : 2),
    ],
  };
}
