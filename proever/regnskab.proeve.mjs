// Nøgletallene i de faste cases er skrevet i hånden, mens simuleringerne og
// AI-casene regner dem ud. Prøverne holder de to op mod hinanden.
import { test } from "node:test";
import assert from "node:assert/strict";
import { CASES } from "../src/data.js";
import { DBD_TAL } from "../src/done-by-deer.js";
import { beregnAnalyse, byggRegnskab, poster } from "../netlify/functions/lib/regnskab.mjs";
import { tolkNytSaet } from "../netlify/functions/lib/trappe.mjs";
import { aiSvar } from "./anthropic-attrap.mjs";

const parseTal = s => Number(s.match(/-?[\d.]+(,\d+)?/)[0].replace(/\./g, "").replace(",", "."));
const faste = CASES.filter(c => !c.gruppe);

test("de faste cases viser præcis de nøgletal, regnskabet giver", () => {
  assert.equal(faste.length, 3);
  for (const c of faste) {
    const regnet = beregnAnalyse(c.regnskab);
    for (const [omr, o] of Object.entries(c.analyse))
      o.noegletal.forEach((x, i) => {
        const y = regnet[omr].noegletal[i];
        assert.equal(y.n, x.n);
        // Sidste ciffer må afvige: 7,25 er rundet ned i hånden og op af maskinen.
        for (const k of ["a", "b"]) {
          const dec = (x[k].match(/,(\d+)/)?.[1] ?? "").length;
          assert.ok(Math.abs(parseTal(y[k]) - parseTal(x[k])) <= 1.001 / 10 ** dec, `${c.navn}: ${x.n} ${x[k]} ≠ ${y[k]}`);
        }
      });
  }
});

test("Done by Deer: balancen stemmer, og områderne uden grundlag er udeladt", () => {
  for (const [aar, x] of Object.entries(DBD_TAL)) {
    // Posterne er afrundet hver for sig til 1.000 kr.
    assert.ok(Math.abs(x.EK + x.KF - x.A) <= 1, `passiver ${aar}`);
    assert.ok(Math.abs(x.ANL + x.OA - x.A) <= 1, `aktiver ${aar}`);
  }
  const dbd = CASES.find(c => c.gruppe);
  assert.equal(dbd.analyse.boers, undefined);
  const ag = dbd.analyse.rentabilitet.noegletal[0];
  assert.deepEqual([ag.a, ag.b], ["6,8 %", "16,0 %"]);
});

test("et AI-sæt får regnskab og nøgletal regnet af appen", () => {
  const saet = tolkNytSaet(JSON.stringify(aiSvar));
  const p = poster(saet.regnskab, 1);
  assert.equal(p.EK + p.LF + p.KF, p.A);
  assert.equal(p.O - p.VF - p.KAP, p.R);
  assert.equal(saet.analyse.rentabilitet.noegletal.length, 6);
  assert.ok(!JSON.stringify(saet).includes("NaN") && !JSON.stringify(saet).includes("∞"));
});

test("et umuligt AI-regnskab afvises", () => {
  const r = aiSvar.regnskab;
  assert.ok(byggRegnskab(r));
  assert.equal(byggRegnskab({ ...r, egenkapital: [9e6, 9e6] }), null, "egenkapital over aktiverne");
  assert.equal(byggRegnskab({ ...r, vareforbrug: [9e6, 9e6] }), null, "vareforbrug over omsætningen");
  assert.equal(byggRegnskab({ ...r, varelager: undefined }), null, "manglende post");
  assert.equal(byggRegnskab({ ...r, kurs: ["10", 12] }), null, "tekst i stedet for tal");
});
