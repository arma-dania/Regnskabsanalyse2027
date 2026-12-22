/*
  Done by Deer A/S (CVR 36456329) som gruppecase.

  Tallene er fra årsrapporterne for 2023-2025, i 1.000 kr., som de er gengivet
  på proff.dk (kilde: Årsrapporter, CVR/Virk). Selskabet oplyser ikke sin
  omsætning, kun bruttofortjenesten. Derfor regnes overskudsgrad og
  omsætningshastigheder på BRUTTOFORTJENESTEN, og de nøgletal, der kræver
  omsætning eller vareforbrug, er udeladt i stedet for at blive gættet.
  Aktien er ikke børsnoteret, så børsområdet findes ikke.

  I øvrigt følges appens egne definitioner: resultat af primær drift uden
  finansielle poster og gennemsnit af primo og ultimo.

  Nyt år: tilføj det i DBD_TAL, og ret de to årstal nederst. Virksomheden kan
  skiftes ud ved at lave en fil som denne og pege på den i data.js.
*/

export const DBD_TAL = {
  2023: { BF: 34479, PERS: 26021, AFS: 872, R: 7586, FO: 734, AR: 5340, ANL: 2187, LG: 28773, DB: 10391, LK: 325, OA: 39894, A: 42081, EK: 26725, BANK: 9291, KR: 2384, KF: 15356 },
  2024: { BF: 32570, PERS: 28505, AFS: 982, R: 3083, FO: 1122, AR: 1528, ANL: 1986, LG: 33492, DB: 12258, LK: 328, OA: 46733, A: 48719, EK: 18665, BANK: 24849, KR: 3382, KF: 30055 },
  2025: { BF: 40157, PERS: 31101, AFS: 781, R: 8275, FO: 1236, AR: 5592, ANL: 2577, LG: 37161, DB: 13795, LK: 558, OA: 52374, A: 54951, EK: 23898, BANK: 22386, KR: 3484, KF: 31053 },
};

const da = (x, d) => x.toLocaleString("da-DK", { minimumFractionDigits: d, maximumFractionDigits: d });
const udv = (a, b, enhed) => {
  if (enhed === "%") return Math.abs(b - a) < 0.05 ? "≈ uændret" : `${b > a ? "↑" : "↓"} ${da(Math.abs(b - a), 1)} pct.point`;
  return Math.abs(b / a - 1) < 0.02 ? "≈ uændret" : b > a ? "↑ stigende" : "↓ faldende";
};
const p = (n, a, b) => ({ n, a: da(a, 1) + " %", b: da(b, 1) + " %", udv: udv(a, b, "%") });
const g = (n, a, b, d = 2) => ({ n, a: da(a, d), b: da(b, d), udv: udv(a, b) });
const i = (n, a, b) => ({ n, a: "100", b: da((b / a) * 100, 1), udv: udv(a, b) });

export function dbdNoegletal(aar) {
  const x = DBD_TAL[aar], f = DBD_TAL[aar - 1];
  const GA = (x.A + f.A) / 2, GEK = (x.EK + f.EK) / 2, GFK = GA - GEK;
  return {
    ag: (x.R / GA) * 100, og: (x.R / x.BF) * 100, aoh: x.BF / GA, ekf: (x.AR / GEK) * 100,
    fkf: (x.FO / GFK) * 100, gearing: GFK / GEK, pers: (x.PERS / x.BF) * 100, anl: x.BF / x.ANL,
    sol: (x.EK / x.A) * 100, anlgrad: (x.ANL / x.A) * 100, kapbind: x.ANL / x.EK,
    likv1: ((x.OA - x.LG) / x.KF) * 100, likv2: (x.OA / x.KF) * 100,
  };
}

const [x, y] = [DBD_TAL[2024], DBD_TAL[2025]];
const [a, b] = [dbdNoegletal(2024), dbdNoegletal(2025)];
const r = (navn, k) => [navn, da(x[k], 0), da(y[k], 0)];

export const DONE_BY_DEER = {
  id: "dbd", navn: "Done by Deer", niveau: "Gruppecase", branche: "Design til babyer og småbørn", gruppe: true,
  beskrivelse: "En virkelig virksomhed fra Silkeborg med tal fra årsrapporterne. Fordel områderne i gruppen, og skriv konklusionen sammen.",
  // Det forbehold, både de studerende og feedbacken får.
  note: "Selskabet oplyser ikke sin omsætning. Overskudsgrad og omsætningshastigheder er derfor regnet på bruttofortjenesten og kan ikke sammenlignes med virksomheder, hvor de er regnet på omsætningen. Fremmedkapitalens forrentning bruger de finansielle udgifter uden fradrag af finansielle indtægter. Aktien er ikke børsnoteret, så casen har fire områder og ikke fem.",
  simNoegletal: [a, b],
  forretningsmodel: "Done by Deer designer og sælger spiseudstyr, legetøj og boligtekstil til mindre børn. Produkterne sælges gennem fysiske butikker og onlinepartnere i mere end 40 lande og gennem virksomhedens egen webshop til forbrugere i omkring 10 lande. Resten af forretningsmodellen undersøger I selv: Hvem betaler, hvad koster det at levere, og hvor bindes pengene?",
  ledelsesberetning: "",
  kilde: { tekst: "Årsrapporterne ligger offentligt i CVR. Find ledelsesberetningen for 2025, og hold ledelsens forklaring op mod jeres egen.", url: "https://datacvr.virk.dk/enhed/virksomhed/36456329" },
  regnskab: {
    resultat: [
      r("Bruttofortjeneste", "BF"), r("Personaleomkostninger", "PERS"), r("Afskrivninger", "AFS"), r("Resultat af primær drift", "R"),
      r("Finansielle udgifter", "FO"), r("Årets resultat", "AR"),
    ],
    aktiver: [
      r("Anlægsaktiver i alt", "ANL"), r("Varelager", "LG"), r("Varedebitorer", "DB"),
      r("Likvide beholdninger", "LK"), r("Omsætningsaktiver i alt", "OA"), r("Aktiver i alt", "A"),
    ],
    passiver: [r("Egenkapital", "EK"), r("Kortfristet gæld", "KF"), r("– heraf bankgæld", "BANK"), r("– heraf leverandørgæld", "KR"), r("Passiver i alt", "A")],
    supplerende: [],
  },
  analyse: {
    rentabilitet: { noegletal: [
      p("Afkastningsgrad", a.ag, b.ag), p("Overskudsgrad (af bruttofortjenesten)", a.og, b.og),
      g("Aktivernes omsætningshastighed (bruttofortjeneste)", a.aoh, b.aoh), p("Egenkapitalens forrentning", a.ekf, b.ekf),
      p("Fremmedkapitalens forrentning", a.fkf, b.fkf), g("Finansiel gearing", a.gearing, b.gearing),
    ] },
    indtjeningsevne: { noegletal: [
      i("Indekstal – bruttofortjeneste (2024=100)", x.BF, y.BF), i("Indekstal – personaleomkostninger (2024=100)", x.PERS, y.PERS),
      i("Indekstal – primært resultat (2024=100)", x.R, y.R), p("Personaleomkostninger / bruttofortjeneste", a.pers, b.pers),
    ] },
    kapital: { noegletal: [
      g("Anlægsaktivernes omsætningshastighed (bruttofortjeneste)", a.anl, b.anl), i("Indekstal – varelager (2024=100)", x.LG, y.LG),
      i("Indekstal – varedebitorer (2024=100)", x.DB, y.DB), i("Indekstal – leverandørgæld (2024=100)", x.KR, y.KR),
    ] },
    soliditet: { noegletal: [
      p("Soliditetsgrad", a.sol, b.sol), p("Anlægsgrad", a.anlgrad, b.anlgrad), g("Kapitalbindingsgrad", a.kapbind, b.kapbind),
      p("Likviditetsgrad I (ekskl. varelager)", a.likv1, b.likv1), p("Likviditetsgrad II (inkl. varelager)", a.likv2, b.likv2),
    ] },
  },
};
