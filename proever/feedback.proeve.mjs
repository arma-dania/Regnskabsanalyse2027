import { test } from "node:test";
import assert from "node:assert/strict";
import { delFeedback } from "../src/feedback.js";
import { pak, pakUd } from "../src/gruppekode.js";
import { CASES, NOEGLETAL, findNoegletal } from "../src/data.js";

test("feedbacken deles op pr. trin", () => {
  const d = delFeedback("Trin 1 – Konstatering: nået – tallene er med.\nTrin 2 – Forklaring: delvist – peg på årsagen.\nTrin 3 – Vurdering: mangler – ingen målestok.\n\nSpørgsmål til dig: Hvad koster lånet?\nNæste skridt: nævn renten.");
  assert.deepEqual(d, { t1: "Tallene er med.", t2: "Peg på årsagen.", t3: "Ingen målestok.", spoergsmaal: "Hvad koster lånet?", naeste: "Nævn renten." });
  assert.equal(delFeedback("**Trin 1 – Konstatering:** nået – a.\n**Trin 2 – Forklaring:** nået – b.\n**Trin 3 – Vurdering:** nået – c.").t2, "B.");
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

test("gruppekoden bærer dansk tekst og tåler linjeskift fra en mail", () => {
  const d = { caseId: "dbd", navn: "Åse Ø.", afsnit: { kapital: { t1: "Varelageret steg 11 % – æøå “citat” 😀", t2: "", t3: "" } } };
  const kode = pak(d);
  assert.deepEqual(pakUd("Hej, her er min:\n" + kode.replace(/(.{40})/g, "$1\n")), d);
  assert.equal(pakUd(kode.slice(0, 30)), null);
  assert.equal(pakUd("noget andet"), null);
});
