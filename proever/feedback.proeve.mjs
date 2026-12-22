import { test } from "node:test";
import assert from "node:assert/strict";
import { delFeedback } from "../src/feedback.js";
import { CASES, NOEGLETAL, findNoegletal } from "../src/data.js";

test("feedbacken deles op pr. trin", () => {
  const d = delFeedback("Trin 1 – Konstatering: nået – tallene er med.\nTrin 2 – Forklaring: delvist – peg på årsagen.\nTrin 3 – Vurdering: mangler – ingen målestok.\n\nSpørgsmål til dig: Hvad koster lånet?\nNæste skridt: nævn renten.");
  assert.deepEqual(d, { t1: "tallene er med.", t2: "peg på årsagen.", t3: "ingen målestok.", spoergsmaal: "Hvad koster lånet?", naeste: "nævn renten." });
  assert.equal(delFeedback("**Trin 1 – Konstatering:** nået – a.\n**Trin 2 – Forklaring:** nået – b.\n**Trin 3 – Vurdering:** nået – c.").t2, "b.");
});

test("en feedback uden den faste form vises samlet", () => {
  assert.equal(delFeedback("Godt arbejde."), null);
  assert.equal(delFeedback("Trin 1 – Konstatering: nået – fint."), null);
});

test("alle rækker i de faste cases har en forklaring at slå op i", () => {
  for (const c of CASES.filter(c => !c.gruppe))
    for (const o of Object.values(c.analyse)) for (const r of o.noegletal) assert.ok(findNoegletal(r.n), r.n);
  assert.equal(NOEGLETAL.length, 28);
  assert.equal(findNoegletal("Likviditetsgrad II (inkl. varelager)").id, "likv2");
});
