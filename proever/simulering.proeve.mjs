// Regnestykkerne bag simuleringerne, og at afstemningernes "rigtige svar"
// faktisk er det, simuleringen viser.
import { test } from "node:test";
import assert from "node:assert/strict";
import { CASES } from "../src/data.js";
import { AFSTEMNINGER } from "../netlify/functions/lib/afstemninger.mjs";
import { caseTal, bro, stress, stressGaet, rejse, rejseGaet, ekf, muligt2026, BESLUTNINGER } from "../src/simulering.js";

const tal = id => caseTal(CASES.find(c => c.id === id));
const naer = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);

test("broen lægger sammen fra det ene års afkastningsgrad til det andet", () => {
  for (const c of CASES) {
    const b = bro(caseTal(c).n);
    naer(b.fra + b.ogEffekt + b.aohEffekt, b.til, 1e-9);
  }
  const m = bro(tal("mellem").n);
  naer(m.ogEffekt, -4.43); naer(m.aohEffekt, -0.26);
});

test("stresstest uden ændringer giver regnskabets egne tal", () => {
  const { p, n } = tal("mellem");
  const s = stress(p[1]);
  naer(s.R, p[1].R); naer(s.ag, n[1].ag); naer(s.sm, n[1].sm);
  naer(stress(p[1], { salg: -10 }).R, 1982);
});

test("gættene har netop ét rigtigt svar og ingen dubletter", () => {
  for (const c of CASES) {
    const t = caseTal(c);
    if (!t.fuld) continue;
    for (const g of [stressGaet(t.p[1]), rejseGaet(rejse(t.n[1]).ialt), rejseGaet(rejse(t.n[1]).ialt, 1)]) {
      assert.ok(g.svar >= 0 && g.valg.length >= 3, c.navn);
      assert.equal(new Set(g.valg).size, g.valg.length, `${c.navn}: ${g.valg}`);
    }
  }
});

test("Ledelsesrummet: balancen hænger sammen, og valgene virker den vej, de skal", () => {
  for (const id of ["let", "mellem", "svaer"]) {
    const p = tal(id).p[1];
    const hold = muligt2026(p, { pris: "hold", kapital: "hold", penge: "afdrag" });
    naer(hold.O, p.O); naer(hold.R, p.R); naer(hold.EK + hold.gaeld, hold.A, 1e-6);
    naer(hold.ag, (hold.R / ((p.A + hold.A) / 2)) * 100, 1e-9);
    assert.ok(muligt2026(p, { pris: "hold", kapital: "lager", penge: "afdrag" }).A < hold.A);
    assert.ok(muligt2026(p, { pris: "hold", kapital: "hold", penge: "udbytte" }).sol < hold.sol);
    for (const a of BESLUTNINGER[0].valg) for (const b of BESLUTNINGER[1].valg) for (const c of BESLUTNINGER[2].valg)
      assert.ok(Object.values(muligt2026(p, { pris: a.id, kapital: b.id, penge: c.id })).every(Number.isFinite));
  }
});

test("afstemningernes svar er dem, simuleringerne viser", () => {
  for (const a of AFSTEMNINGER) {
    const t = tal(a.caseId);
    assert.ok(t && a.valg[a.svar], a.id);
    if (a.sim === "broen") assert.equal(bro(t.n).svar, a.svar, a.id);
    const tallet = Number(a.valg[a.svar].match(/\d+/)?.[0]);
    if (a.sim === "stress") naer((1 - stress(t.p[1], { salg: -10 }).R / t.p[1].R) * 100, tallet, 3);
    if (a.sim === "rejsen") naer(rejse(t.n[1]).ialt, tallet, 3);
    if (a.sim === "vippen") {
      const { ag, fkf, gearing } = t.n[1];
      assert.ok(ekf(ag, fkf, gearing) - ekf(ag - 2, fkf, gearing) > 2);
    }
  }
});
