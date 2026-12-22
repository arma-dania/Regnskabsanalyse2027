// Den samlede Word-rapport. Bygges i browseren, så teksterne aldrig gemmes på serveren.
import { GRUPPER, GRUPPE_NOEGLER } from "./data.js";
import { TRIN } from "../netlify/functions/lib/trappe.mjs";


function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function par(t) {
  if (!t || !t.trim()) return '<p style="color:#8a8270;font-style:italic">(Ingen tekst endnu.)</p>';
  return t.trim().split(/\n{2,}/).map((b) => "<p>" + esc(b).replace(/\n/g, "<br>") + "</p>").join("");
}
function regnTabel(titel, rows) {
  const body = rows.map((r) => `<tr><td>${esc(r[0])}</td><td class="num">${esc(r[1])}</td><td class="num">${esc(r[2])}</td></tr>`).join("");
  return `<h3>${esc(titel)}</h3><table><tr><th>Post</th><th class="num">2024</th><th class="num">2025</th></tr>${body}</table>`;
}
function nogTabel(rows) {
  const body = rows.map((x) => `<tr><td>${esc(x.n)}</td><td class="num">${esc(x.a)}</td><td class="num">${esc(x.b)}</td><td>${esc(x.udv)}</td></tr>`).join("");
  return `<table><tr><th>Nøgletal</th><th class="num">2024</th><th class="num">2025</th><th>Udvikling</th></tr>${body}</table>`;
}
export function buildReportHTML(c, svar, fb, model, meta) {
  meta = meta || {};
  const dato = new Date().toLocaleDateString("da-DK", { year: "numeric", month: "long", day: "numeric" });
  let secs = "";
  if (c.regnskab) {
    secs += "<h2>Regnskab</h2>";
    secs += regnTabel("Resultatopgørelse (1.000 kr.)", c.regnskab.resultat);
    secs += regnTabel("Balance – Aktiver (1.000 kr.)", c.regnskab.aktiver);
    secs += regnTabel("Balance – Passiver (1.000 kr.)", c.regnskab.passiver);
    if (c.regnskab.supplerende?.length) secs += regnTabel("Supplerende oplysninger", c.regnskab.supplerende);
  } else {
    secs += '<h2>Regnskab</h2><p style="color:#8a8270;font-style:italic">Detaljerede regnskabstal er ikke tilgængelige for dette sæt.</p>';
  }
  if ((c.forretningsmodel || "").trim()) {
    secs += "<h2>Forretningsmodellen</h2>" + par(c.forretningsmodel);
  }
  if ((c.ledelsesberetning || "").trim()) {
    secs += "<h2>Ledelsesberetning (uddrag)</h2>" + par(c.ledelsesberetning);
  }
  secs += "<h2>Analyse pr. område</h2>";
  GRUPPE_NOEGLER.filter((k) => c.analyse[k]).forEach((k) => {
    const g = GRUPPER[k]; const key = c.id + ":" + k;
    secs += `<h3>${esc(g.navn)}</h3>`;
    secs += nogTabel(c.analyse[k].noegletal);
    const sv = svar[key] || {};
    TRIN.filter((t) => t.id !== "t4").forEach((t) => {
      secs += `<h4>Trin ${t.nr} – ${esc(t.navn)}</h4>${par(sv[t.id])}`;
    });
    if (fb[key]) secs += `<h4>Feedback</h4>${par(fb[key])}`;
    if (model[key]) secs += `<h4>Vejledende besvarelse</h4>${par(model[key])}`;
  });
  if ((meta.konklusion || "").trim() || (meta.konkFb || "").trim()) {
    secs += "<h2>Trin 4 – Samlet konklusion og forretningsmodellen</h2>";
    secs += par(meta.konklusion);
    if ((meta.konkFb || "").trim()) secs += `<h4>Feedback på den samlede konklusion</h4>${par(meta.konkFb)}`;
  }
  if ((meta.esg || "").trim()) secs += "<h2>ESG-sporet</h2>" + par(meta.esg);
  if ((meta.ledelse || "").trim()) secs += "<h2>Ledelsesrummet – beslutninger for 2026</h2>" + par(meta.ledelse);
  const css = `body{font-family:Calibri,Arial,sans-serif;color:#1C2B3A;font-size:11pt;line-height:1.5;}
h1{font-size:24pt;color:#1C2B3A;margin:0 0 4pt;border-bottom:2.25pt solid #6B2737;padding-bottom:6pt;}
h2{font-size:15pt;color:#6B2737;margin:22pt 0 6pt;}
h3{font-size:12.5pt;color:#1C2B3A;margin:14pt 0 4pt;}
h4{font-size:10.5pt;color:#6B2737;margin:10pt 0 2pt;text-transform:uppercase;letter-spacing:.04em;}
.sub{color:#2D4257;font-size:10.5pt;margin:2pt 0;}
table{border-collapse:collapse;width:100%;margin:4pt 0 10pt;font-size:10.5pt;}
th,td{border:0.75pt solid #c9c0ae;padding:4pt 8pt;text-align:left;}
th{background:#EDE8DE;color:#1C2B3A;}
td.num,th.num{text-align:right;}
p{margin:4pt 0;}`;
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>Regnskabsanalyse – ${esc(c.navn)}</title><style>${css}</style></head><body>`
    + `<h1>Regnskabsanalyse</h1>`
    + `<p class="sub"><b>${esc(c.navn)}</b> · ${esc(c.branche)}${c.niveau ? (" · niveau: " + esc(c.niveau)) : ""}</p>`
    + `<p class="sub">${esc(c.beskrivelse)}</p>`
    + ((meta.elevNavn || meta.hold) ? `<p class="sub">Udarbejdet af: <b>${esc(meta.elevNavn || "–")}</b>${meta.hold ? (" · hold: " + esc(meta.hold)) : ""}</p>` : "")
    + `<p class="sub">Udskrevet ${esc(dato)} · Erhvervsakademi Dania · Markedsføringsøkonom AK</p>`
    + secs
    + `<p class="sub" style="margin-top:18pt;border-top:0.75pt solid #c9c0ae;padding-top:6pt;">Analysen er skrevet på formuleringstrappen: konstatering → forklaring → vurdering → kobling til forretningsmodellen. Nøgletal og definitioner følger lærebogens Bilag 2. Feedback og vejledende besvarelser er udarbejdet med AI og er vejledende.</p>`
    + `</body></html>`;
}
