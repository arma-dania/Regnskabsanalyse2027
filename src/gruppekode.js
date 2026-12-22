// Pakker en studerendes afsnit til en tekstkode, som gruppen kan sende rundt.
const START = "RA1:";
export function pak(data) {
  const b = new TextEncoder().encode(JSON.stringify(data));
  let s = "";
  b.forEach((x) => { s += String.fromCharCode(x); });
  return START + btoa(s);
}
export function pakUd(kode) {
  const ren = String(kode).replace(/\s+/g, "");
  const i = ren.indexOf(START);
  if (i === -1) return null;
  try {
    const bytes = Uint8Array.from(atob(ren.slice(i + START.length)), (c) => c.charCodeAt(0));
    const d = JSON.parse(new TextDecoder().decode(bytes));
    return d && typeof d.afsnit === "object" && d.afsnit ? d : null;
  } catch { return null; }
}
