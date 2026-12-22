import React, { useState } from "react";
import { TEMAER } from "../netlify/functions/lib/trappe.mjs";
import { noter } from "./api.js";
import { useGemt } from "./gem.js";

/*
  Find fejlen. Én opgave pr. tema – de samme temaer, som feedbacken og
  underviserens overblik bruger. Den studerende finder sætningen, sætter navn
  på fejlen, retter den selv og ser først derefter et forslag.

  Virksomheder og tal er opdigtede og hører ikke til nogen af casene.
  "andre" er de tre forkerte valg. De er valgt, så de ikke også kunne passe.
*/
export const OPGAVER = [
  { tema: "kun-tal", andre: ["aarsag-forvekslet", "beretning-ukritisk", "tommelfingerregel"], fejl: 1,
    s: ["Overskudsgraden steg 1,2 procentpoint til 7,4 %, så virksomheden beholder mere af hver omsætningskrone.", "Kapacitetsgraden er 1,32, og sikkerhedsmarginen er 24,2 %.", "Hvorfor marginen steg, undersøger jeg i bruttomarginen."],
    hvorfor: "Tallene står der, men læseren får hverken retning eller betydning. Er 1,32 mere eller mindre end sidste år, og hvad dækker det?",
    bedre: "Kapacitetsgraden steg fra 1,25 til 1,32, så bruttoresultatet nu dækker kapacitetsomkostningerne og giver 32 % oveni." },
  { tema: "manglende-aarsag", andre: ["tommelfingerregel", "beretning-ukritisk", "noegletal-misforstaaet"], fejl: 1,
    s: ["Afkastningsgraden faldt fra 12,0 % til 9,0 %.", "Det skyldes, at virksomhedens rentabilitet er blevet dårligere.", "Overskudsgraden var uændret på 6,0 %, mens omsætningshastigheden faldt fra 2,0 til 1,5."],
    hvorfor: "Dårligere rentabilitet ER en lavere afkastningsgrad. Sætningen siger det samme igen og kalder det en årsag.",
    bedre: "Det skyldes, at kapitalen arbejder langsommere: Omsætningshastigheden faldt fra 2,0 til 1,5, mens overskudsgraden var uændret." },
  { tema: "aarsag-forvekslet", andre: ["ingen-maalestok", "kun-tal", "tommelfingerregel"], fejl: 1,
    s: ["Varelageret voksede 30 %, mens vareforbruget kun voksede 5 %.", "Varelageret voksede, fordi varelagerets omsætningshastighed faldt.", "Den ekstra binding trækker på likviditeten."],
    hvorfor: "Rækkefølgen er byttet om. Omsætningshastigheden er regnet på lageret og kan ikke få det til at vokse.",
    bedre: "Varelagerets omsætningshastighed faldt, fordi lageret voksede hurtigere end vareforbruget." },
  { tema: "ingen-maalestok", andre: ["manglende-aarsag", "aarsag-forvekslet", "beretning-ukritisk"], fejl: 2,
    s: ["Afkastningsgraden på 8 % ligger over fremmedkapitalens forrentning på 5 %, så gælden bidrager til ejernes afkast.", "Soliditetsgraden faldt fra 27 % til 22 %.", "En soliditetsgrad på 22 % er alt for lav."],
    hvorfor: "For lav i forhold til hvad? Uden en navngiven målestok er det en mening.",
    bedre: "Med 22 % er bufferen mod tab mindre end sidste års 27 %, og den ligger under gennemsnittet i branchen på 35 %." },
  { tema: "noegletal-misforstaaet", andre: ["kun-tal", "beretning-ukritisk", "uklar-formulering"], fejl: 1,
    s: ["Likviditetsgrad I steg fra 95 % til 120 %.", "Det betyder, at virksomheden tjener 20 % mere, end den bruger.", "Stigningen kommer især fra flere likvide beholdninger."],
    hvorfor: "Likviditetsgraden måler betalingsevne og ikke indtjening. En virksomhed kan have høj likviditet og underskud.",
    bedre: "Det betyder, at likvider og tilgodehavender dækker den kortfristede gæld 1,2 gange." },
  { tema: "sammenhaeng-ubrugt", andre: ["ingen-maalestok", "beretning-ukritisk", "tommelfingerregel"], fejl: 2,
    s: ["Overskudsgraden var uændret på 5,0 %.", "Aktivernes omsætningshastighed faldt fra 2,4 til 1,8.", "Det er svært at sige, hvorfor afkastningsgraden faldt fra 12,0 % til 9,0 %."],
    hvorfor: "Svaret ligger i de to første sætninger: AG = OG × AOH. Når overskudsgraden er uændret, kommer hele faldet fra omsætningshastigheden.",
    bedre: "Da AG = OG × AOH, og overskudsgraden er uændret, skyldes hele faldet i afkastningsgraden, at kapitalen omsættes langsommere." },
  { tema: "paastand-uden-tal", andre: ["aarsag-forvekslet", "tommelfingerregel", "forretningsmodel-ubrugt"], fejl: 0,
    s: ["Virksomheden har fået meget bedre styr på sine debitorer.", "Varelagerets omsætningshastighed steg fra 4,0 til 5,0, så varerne nu ligger 73 dage mod 91 dage før.", "Begge dele frigør likviditet."],
    hvorfor: "Læseren kan ikke efterprøve påstanden. Hvilket tal viser det?",
    bedre: "Debitordagene faldt fra 48 til 39, så kunderne betaler ni dage hurtigere end sidste år." },
  { tema: "beretning-ukritisk", andre: ["aarsag-forvekslet", "kun-tal", "tommelfingerregel"], fejl: 1,
    s: ["Resultatet af primær drift faldt 18 %, selv om omsætningen steg 6 %.", "Ledelsen skriver, at året var tilfredsstillende, så udviklingen må være tilfredsstillende.", "Kapacitetsomkostningerne voksede 11 %."],
    hvorfor: "Beretningen er ledelsens egen fortælling. Her peger tallene en anden vej, og det skal analysen sige.",
    bedre: "Ledelsen kalder året tilfredsstillende, men nævner ikke, at resultatet af primær drift faldt 18 % trods vækst." },
  { tema: "tommelfingerregel", andre: ["manglende-aarsag", "beretning-ukritisk", "aarsag-forvekslet"], fejl: 2,
    s: ["Supermarkedet får betaling ved kassen og betaler leverandørerne efter 40 dage.", "Likviditetsgrad I er 65 %.", "Reglen siger mindst 100 %, så supermarkedet kan ikke betale sine regninger."],
    hvorfor: "Grænsen på 100 % er sat, fordi gælden skal kunne betales af penge, der snart kommer ind. Her kommer de ind hver dag, før regningerne forfalder.",
    bedre: "Likviditetsgrad I på 65 % ligger under tommelfingerreglen, men er mindre kritisk her, fordi kunderne betaler, længe før leverandørerne skal have deres penge." },
  { tema: "forretningsmodel-ubrugt", andre: ["kun-tal", "aarsag-forvekslet", "beretning-ukritisk"], fejl: 2,
    s: ["Discountkæden lever af at sælge meget til lave priser.", "Bruttomarginen er 14 %, og aktivernes omsætningshastighed er 4,1.", "Bruttomarginen er lav, så kæden bør hæve sine priser."],
    hvorfor: "Den lave margin er selve modellen. Højere priser fjerner grunden til, at kunderne kommer.",
    bedre: "En bruttomargin på 14 % passer til en volumenforretning. Det afgørende er, om omsætningshastigheden på 4,1 kan holdes." },
  { tema: "uklar-formulering", andre: ["tommelfingerregel", "beretning-ukritisk", "noegletal-misforstaaet"], fejl: 1,
    s: ["Den finansielle gearing steg fra 1,1 til 1,6.", "Det gør, at den bliver påvirket af det i forhold til det andet, hvilket både er godt og skidt.", "Afkastningsgraden på 7 % ligger fortsat over lånerenten på 4 %."],
    hvorfor: "Hvad bliver påvirket af hvad? Når “den” og “det” ikke peger på noget bestemt, kan læseren ikke følge argumentet.",
    bedre: "Den højere gearing løfter egenkapitalens forrentning, så længe afkastningsgraden ligger over lånerenten, men gør den også mere følsom." },
];

const navn = (id) => TEMAER.find((t) => t.id === id).navn;

export default function FindFejlen({ bruger }) {
  const [klaret, setKlaret] = useGemt(bruger, "findfejl", {});
  const [nr, setNr] = useState(() => Math.max(0, OPGAVER.findIndex((o) => !klaret[o.tema])));
  const [valgt, setValgt] = useState(null);
  const [type, setType] = useState(null);
  const [ret, setRet] = useState("");
  const [vis, setVis] = useState(false);
  const o = OPGAVER[nr];
  const fundet = valgt === o.fejl;
  // Rækkefølgen er fast, men følger ikke, hvad der er rigtigt.
  const muligheder = TEMAER.map((t) => t.id).filter((id) => id === o.tema || o.andre.includes(id));

  function gaaTil(i) { setNr(i); setValgt(null); setType(null); setRet(""); setVis(false); }
  function vaelgType(id) {
    setType(id);
    if (id === o.tema) { setKlaret((k) => ({ ...k, [o.tema]: true })); noter("find-fejl", o.tema); }
  }

  return (
    <div className="ff">
      <p className="ra-lead" style={{ marginTop: 0 }}>Hver tekst har én svag sætning. Find den, sæt navn på fejlen, og ret den. Fejltyperne er de samme, som din feedback bruger.</p>
      <div className="ff-prikker">
        {OPGAVER.map((x, i) => (
          <button key={x.tema} className={(i === nr ? "nu" : "") + (klaret[x.tema] ? " klar" : "")} onClick={() => gaaTil(i)}
            aria-label={`Opgave ${i + 1}${klaret[x.tema] ? ", løst" : ""}`} aria-current={i === nr}>{i + 1}</button>
        ))}
      </div>
      <div className="ff-tekst">
        <p className="sm-skridt"><b>1</b> Hvilken sætning er den svage?</p>
        {o.s.map((s, i) => (
          <button key={i} disabled={fundet} className={valgt === i ? (fundet ? "ramt" : "forbi") : ""} onClick={() => setValgt(i)}>{s}</button>
        ))}
        {valgt !== null && !fundet && <p className="ff-svar">Den sætning gør sit arbejde. Hvad kan du ikke efterprøve, eller hvad hænger ikke sammen i de andre?</p>}
      </div>
      {fundet && (
        <div className="ff-tekst">
          <p className="sm-skridt"><b>2</b> Hvad er der galt med den?</p>
          <div className="sm-valg">
            {muligheder.map((id) => (
              <button key={id} disabled={type === o.tema} className={type === id ? (id === o.tema ? "valgt svar" : "forbi") : ""} onClick={() => vaelgType(id)}>{navn(id)}</button>
            ))}
          </div>
          {type && type !== o.tema && <p className="ff-svar">Ikke helt. Læs sætningen igen: Hvad mangler læseren?</p>}
        </div>
      )}
      {type === o.tema && fundet && (
        <div className="ff-tekst">
          <p className="ff-svar"><b>Ja.</b> {o.hvorfor}</p>
          <p className="sm-skridt"><b>3</b> Skriv den bedre</p>
          <textarea className="ra-ta sm-ta" value={ret} onChange={(e) => setRet(e.target.value)} aria-label="Din rettelse" placeholder="Du må gerne finde på et tal, hvis der mangler et." />
          {!vis ? <button className="ra-btn sec sm" disabled={ret.trim().length < 20} onClick={() => setVis(true)}>Sammenlign med et forslag</button> : (
            <>
              <div className="ra-callout"><b>Et forslag:</b> {o.bedre}</div>
              {nr < OPGAVER.length - 1 ? <button className="ra-btn accent sm" onClick={() => gaaTil(nr + 1)}>Næste tekst</button> : <p className="ff-svar">Det var den sidste. Hvilken af de elleve laver du selv oftest?</p>}
            </>
          )}
        </div>
      )}
    </div>
  );
}
