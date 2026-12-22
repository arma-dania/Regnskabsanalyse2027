// Deler Claudes feedback op, så hver bemærkning kan stå ved sit trin, og så
// forslaget først vises, når den studerende har svaret på spørgsmålet.
//
// Modellen er bedt om en fast form. Holder den den ikke, returneres null, og
// feedbacken vises samlet: en studerende må aldrig miste feedback, fordi
// opdelingen slog fejl.
const LED = [
  ["t1", /^\**\s*Trin 1\b[^:]*:/i], ["t2", /^\**\s*Trin 2\b[^:]*:/i], ["t3", /^\**\s*Trin 3\b[^:]*:/i],
  ["spoergsmaal", /^\**\s*Spørgsmål til dig\s*\**:/i], ["naeste", /^\**\s*Næste skridt\s*\**:/i],
];

export function delFeedback(tekst) {
  const ud = {};
  let nu = null;
  for (const linje of String(tekst ?? "").split("\n")) {
    const led = LED.find(([, re]) => re.test(linje.trim()));
    if (led) {
      nu = led[0];
      ud[nu] = linje.trim().replace(led[1], "").replace(/^[\s*]+/, "");
    } else if (nu && linje.trim()) ud[nu] += " " + linje.trim();
  }
  if (!ud.t1 || !ud.t2 || !ud.t3) return null;
  // Niveauet vises som mærke ved trinnet og gentages ikke i teksten.
  for (const id of ["t1", "t2", "t3"]) ud[id] = ud[id].replace(/^(nået|delvist|mangler)\b\**\s*[–—:.-]*\s*/i, "");
  const stort = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  return Object.fromEntries(Object.entries(ud).map(([k, v]) => [k, stort(v)]));
}
