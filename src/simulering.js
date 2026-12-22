// Regnestykkerne bag simuleringerne. Ingen brugerflade, så de kan prøves for
// sig. Alle beløb er i 1.000 kr., og alle grader er procenttal (12,2 = 12,2 %).
import { poster, noegletal, dage } from "../netlify/functions/lib/regnskab.mjs";

export const f0 = x => Math.round(x).toLocaleString("da-DK");
export const f1 = x => x.toLocaleString("da-DK", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const f2 = x => x.toLocaleString("da-DK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const fortegn = (x, f = f1) => (x < 0 ? "−" : "+") + f(Math.abs(x));

// Det, en simulering skal bruge om en case. Oplyser virksomheden ikke sin
// omsætning, findes kun de nøgletal, der kan regnes på bruttofortjenesten, og
// så er fuld = false.
export function caseTal(c) {
  if (c?.simNoegletal) return { fuld: false, n: c.simNoegletal, basis: "bruttofortjenesten" };
  if (!c?.regnskab) return null;
  const p = [poster(c.regnskab, 0), poster(c.regnskab, 1)];
  return { fuld: true, p, n: p.map(noegletal), basis: "omsætningen" };
}

/* ---------- Broen: fra sidste års afkastningsgrad til årets ---------- */
export function bro([a, b]) {
  const ogEffekt = ((b.og - a.og) * a.ag) / a.og; // ΔOG × omsætningshastigheden i 2024
  const aohEffekt = b.ag - a.ag - ogEffekt;       // resten: OG i 2025 × ΔAOH
  const [stor, lille] = [Math.max(Math.abs(ogEffekt), Math.abs(aohEffekt)), Math.min(Math.abs(ogEffekt), Math.abs(aohEffekt))];
  const svar = lille / stor > 0.75 ? 2 : Math.abs(ogEffekt) > Math.abs(aohEffekt) ? 0 : 1;
  return { fra: a.ag, til: b.ag, ogEffekt, aohEffekt, svar };
}

/* ---------- Stresstest ---------- */
// Vareforbrug og varelager følger mængden, debitorerne følger omsætningen.
// Kapacitetsomkostningerne ændrer sig kun, hvis man selv flytter dem – det er
// hele pointen. Egenkapital og anlæg holdes fast.
export function stress(p, { salg = 0, margin = 0, kap = 0 } = {}) {
  const m = 1 + salg / 100;
  const O = p.O * m;
  const bm = p.BR / p.O + margin / 100;
  const BR = O * bm, VF = O - BR;
  const KAP = p.KAP * (1 + kap / 100);
  const R = BR - KAP;
  const A = p.ANL + p.LG * m + p.DB * m + p.LK;
  const nulpunkt = bm > 0 ? KAP / bm : Infinity;
  return { O, VF, BR, KAP, R, foerSkat: R - p.NF, og: (R / O) * 100, ag: (R / ((p.GA * 2 - p.A + A) / 2)) * 100, nulpunkt, sm: ((O - nulpunkt) / O) * 100 };
}

const rund5 = x => Math.round(x / 5) * 5;

// Svarmuligheder om, hvor meget resultatet falder, når salget falder 10 %.
// 10 % er altid med, fordi det er det svar, intuitionen giver.
export function stressGaet(p) {
  const fald = (1 - stress(p, { salg: -10 }).R / p.R) * 100;
  const rigtig = Math.max(15, rund5(fald));
  const valg = [10, rigtig, rund5(rigtig * 1.7)];
  const midt = rund5((10 + rigtig) / 2);
  if (midt - 10 >= 10 && rigtig - midt >= 10) valg.push(midt);
  valg.sort((a, b) => a - b);
  return { fald, valg: valg.map(v => (v > 100 ? "Det bliver til underskud" : `Ca. ${v} %`)), svar: valg.indexOf(rigtig) };
}

/* ---------- Pengenes rejse ---------- */
export function rejse(n) {
  const lager = dage(n.lager), debitor = dage(n.debitor), kreditor = dage(n.kreditor);
  return { lager, debitor, kreditor, ialt: lager + debitor - kreditor };
}
export function rejseGaet(ialt, forskyd = 0) {
  const x = rund5(ialt);
  const andre = x < 40 ? [x - 25, x, x + 25, x + 50] : forskyd % 2 ? [x * 0.35, x * 0.65, x, x * 1.5] : [x * 0.5, x, x * 1.5, x * 2];
  const valg = andre.map(rund5);
  return { valg: valg.map(v => `Ca. ${v} dage`), svar: valg.indexOf(x) };
}
// Hvor mange penge der frigøres, hvis lager og kredittid afkortes.
export const frigjort = (p, { lager = 0, debitor = 0, kreditor = 0 }) =>
  (p.VF / 365) * lager + (p.O / 365) * debitor + (p.VK / 365) * kreditor;

/* ---------- Gearingsvippen ---------- */
export const ekf = (ag, fkf, gearing) => ag + (ag - fkf) * gearing;

/* ---------- Ledelsesrummet ---------- */
// Antagelserne står i valgmulighederne, så den studerende kan se og angribe
// dem. De er opdigtede og beskriver ikke en rigtig markedsreaktion.
export const BESLUTNINGER = [
  {
    id: "pris", titel: "Prisen", spoergsmaal: "Hvad gør I ved priserne?",
    valg: [
      { id: "op", navn: "Hæv priserne 3 %", antagelse: "Kunderne køber 5 % mindre.", virkning: { pris: 1.03, maengde: 0.95 } },
      { id: "hold", navn: "Hold priserne", antagelse: "Salget er uændret.", virkning: {} },
      { id: "ned", navn: "Sænk priserne 3 %", antagelse: "Kunderne køber 6 % mere.", virkning: { pris: 0.97, maengde: 1.06 } },
    ],
  },
  {
    id: "kapital", titel: "Kapitalbindingen", spoergsmaal: "Hvor skal pengene frigøres?",
    valg: [
      { id: "lager", navn: "Skær 15 % af varelageret", antagelse: "Færre varer på hylden koster 1 % af salget.", virkning: { lager: 0.85, maengde: 0.99 } },
      { id: "kredit", navn: "Giv kunderne 20 % kortere kredit", antagelse: "Nogle kunder går: 2 % af salget forsvinder.", virkning: { debitor: 0.8, maengde: 0.98 } },
      { id: "hold", navn: "Lad kapitalen være", antagelse: "Lager og kredit følger salget.", virkning: {} },
    ],
  },
  {
    id: "penge", titel: "Overskuddet", spoergsmaal: "Hvad skal årets overskud bruges til?",
    valg: [
      { id: "afdrag", navn: "Afdrag på gælden", antagelse: "Hele overskuddet bliver i virksomheden, og gælden falder.", virkning: { udbytte: 0 } },
      { id: "udbytte", navn: "Betal det halve ud til ejerne", antagelse: "Egenkapitalen vokser kun med den anden halvdel.", virkning: { udbytte: 0.5 } },
      { id: "invester", navn: "Investér i nyt anlæg", antagelse: "Anlægsaktiverne vokser 10 %, og kapacitetsomkostningerne falder 2 %.", virkning: { udbytte: 0, anlaeg: 1.1, kap: 0.98 } },
    ],
  },
];

export function muligt2026(p, valgt) {
  const v = { pris: 1, maengde: 1, lager: 1, debitor: 1, anlaeg: 1, kap: 1, udbytte: 0 };
  for (const b of BESLUTNINGER) {
    const virk = b.valg.find(x => x.id === valgt[b.id])?.virkning ?? {};
    for (const [k, x] of Object.entries(virk)) v[k] = k === "udbytte" ? x : v[k] * x;
  }
  const O = p.O * v.pris * v.maengde, VF = p.VF * v.maengde, KAP = p.KAP * v.kap;
  const R = O - VF - KAP;
  const LG = p.LG * v.maengde * v.lager, DB = p.DB * v.pris * v.maengde * v.debitor, ANL = p.ANL * v.anlaeg;
  const A = ANL + LG + DB + p.LK;
  const rente = p.NF / p.GFK;
  const gammelGaeld = p.A - p.EK;
  // Renten afhænger af gælden, og gælden af resultatet. Et par gennemløb er
  // nok til, at de to passer sammen.
  let NF = p.NF, AR = 0, EK = p.EK;
  for (let i = 0; i < 20; i++) {
    const foer = R - NF;
    AR = foer > 0 ? foer * 0.78 : foer;
    EK = p.EK + AR - Math.max(0, AR) * v.udbytte;
    NF = rente * ((gammelGaeld + (A - EK)) / 2);
  }
  const GA = (p.A + A) / 2, GEK = (p.EK + EK) / 2;
  return {
    O, R, AR, A, EK, gaeld: A - EK,
    ag: (R / GA) * 100, og: (R / O) * 100, aoh: O / GA, ekf: (AR / GEK) * 100, sol: (EK / A) * 100,
    gearing: (GA - GEK) / GEK,
  };
}
