// Udkast i browseren. Det er en bekvemmelighed og ikke en aflevering: serveren
// gemmer ikke teksterne, og browseren kan tømme lageret. Nøglen følger den
// studerende, så to på samme computer ikke ser hinandens arbejde.
import { useState, useEffect } from "react";

const noegle = (bruger, navn) => `ra-${navn}:${bruger?.hold || ""}:${bruger?.navn || ""}`;

export function hent(bruger, navn, standard = {}) {
  try { return JSON.parse(localStorage.getItem(noegle(bruger, navn)) || "null") ?? standard; } catch { return standard; }
}
export function gem(bruger, navn, data) {
  try { localStorage.setItem(noegle(bruger, navn), JSON.stringify(data)); } catch { /* privat vindue o.l. */ }
}
export function useGemt(bruger, navn, standard = {}) {
  const [v, saet] = useState(() => hent(bruger, navn, standard));
  useEffect(() => { gem(bruger, navn, v); }, [v]);
  return [v, saet];
}
