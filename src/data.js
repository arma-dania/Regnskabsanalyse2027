/*
  Appens faste indhold: de fem analyseområder, de 28 nøgletal, de tre faste
  cases, Done by Deer og tipsene. Ingen brugerflade her.

  Hvert analyseområde har sin egen farve, og den bruges overalt, hvor området
  optræder. Bordeaux er forbeholdt handling: knapper og valgte faner.
*/
import { DONE_BY_DEER } from "./done-by-deer.js";


export const GRUPPER = {
  rentabilitet: { navn: "Rentabilitetsanalyse", farve: "#2F5D8A",
    kort: "Forrenter virksomheden den investerede kapital?",
    formaal: "Måler afkastet i forhold til den bundne kapital – samlet (afkastningsgrad), for ejerne (egenkapitalens forrentning) og effekten af at låne (gearing)." },
  indtjeningsevne: { navn: "Indtjeningsevne", farve: "#3F6F3A",
    kort: "Hvor god er virksomheden til at tjene penge på omsætningen?",
    formaal: "Måler forholdet mellem indtægter og omkostninger – hvor meget af hver omsætningskrone der er tilbage, og hvor robust indtjeningen er over for fald i omsætningen." },
  kapital: { navn: "Kapitaltilpasning og pengestrømme", farve: "#8F560C",
    kort: "Er kapitalen tilpasset aktiviteten, og skaber driften penge?",
    formaal: "Måler hvor effektivt aktiverne (anlæg, lager, debitorer) skaber omsætning, og hvor godt driften omsættes til faktiske pengestrømme." },
  soliditet: { navn: "Soliditet og likviditet", farve: "#6A4C93",
    kort: "Hvor finansielt robust er virksomheden?",
    formaal: "Soliditeten viser bufferen mod tab. Likviditeten viser evnen til at betale den gæld, der forfalder på kort sigt." },
  boers: { navn: "Børsrelaterede nøgletal", farve: "#1F6F78",
    kort: "Hvordan vurderer markedet aktien?",
    formaal: "Sætter indtjening og egenkapital pr. aktie i forhold til børskursen – altså investorernes vurdering af virksomhedens fremtidige værdi." },
};
export const GRUPPE_NOEGLER = Object.keys(GRUPPER);

export const NOEGLETAL = [
  { id: "ag", navn: "Afkastningsgrad", kort: "AG", gruppe: "rentabilitet",
    formel: "Resultat af primær drift × 100 / Gennemsnitlig balancesum",
    beskrivelse: "Virksomhedens evne til at forrente den samlede investerede kapital. Gennemsnitlig balancesum = gennemsnitlige aktiver.",
    note: "Kan dekomponeres: AG = Overskudsgrad × Aktivernes omsætningshastighed." },
  { id: "og", navn: "Overskudsgrad", kort: "OG", gruppe: "rentabilitet",
    formel: "Resultat af primær drift × 100 / Omsætning",
    beskrivelse: "Det aktuelle indtægts-/omkostningsforhold – virksomhedens evne til at tjene penge på omsætningen." },
  { id: "aoh", navn: "Aktivernes omsætningshastighed", kort: "AOH", gruppe: "rentabilitet",
    formel: "Omsætning / Gennemsnitlig balancesum",
    beskrivelse: "Virksomhedens evne til at tilpasse kapitalens størrelse til den aktivitet, der er i virksomheden." },
  { id: "ekf", navn: "Egenkapitalens forrentning", kort: "EKF", gruppe: "rentabilitet",
    formel: "Årets resultat × 100 / Gennemsnitlig egenkapital",
    beskrivelse: "Virksomhedens evne til at forrente den kapital, ejerne har indskudt.",
    note: "Kan også beregnes før skat (årets resultat før skat i tælleren)." },
  { id: "fkf", navn: "Fremmedkapitalens forrentning", gruppe: "rentabilitet",
    formel: "Renteomkostninger netto × 100 / Gennemsnitlig fremmedkapital",
    beskrivelse: "Virksomhedens gennemsnitlige lånerente af fremmedkapital (gæld)." },
  { id: "gearing", navn: "Finansiel gearing", gruppe: "rentabilitet",
    formel: "Gennemsnitlig fremmedkapital / Gennemsnitlig egenkapital",
    beskrivelse: "Hvor mange kroner fremmedkapital (gældsforpligtelser) der er pr. krone egenkapital." },

  { id: "bruttomargin", navn: "Bruttomargin / Bruttoavanceprocent", kort: "Bruttomargin", gruppe: "indtjeningsevne",
    formel: "Bruttoresultat × 100 / Omsætning",
    beskrivelse: "Hvor mange procent af omsætningen der er tilbage til at dække kapacitetsomkostninger, renter, skat og overskud.",
    note: "Bruttomargin og bruttofortjeneste bruges synonymt (bruttoavanceprocent = bruttofortjeneste × 100 / omsætning)." },
  { id: "indekstal", navn: "Indekstal", gruppe: "indtjeningsevne",
    formel: "Årets tal × 100 / Basisårets tal",
    beskrivelse: "Supplerer analysen med tallenes udviklingsretning og -hastighed over tid." },
  { id: "driftsgearing", navn: "Driftsmæssig gearing", gruppe: "indtjeningsevne",
    formel: "Kapacitetsomkostninger × 100 / Samlede driftsomkostninger",
    beskrivelse: "Kapacitetsomkostningernes andel af de samlede driftsomkostninger." },
  { id: "kapacitetsgrad", navn: "Kapacitetsgrad", gruppe: "indtjeningsevne",
    formel: "Bruttoresultat / Kapacitetsomkostninger",
    beskrivelse: "Hvor meget hver afholdt krone kapacitetsomkostning giver i bruttoresultat – altså 'overdækningen' på kapacitetsomkostningerne." },
  { id: "nulpunkt", navn: "Nulpunktsomsætning", gruppe: "indtjeningsevne",
    formel: "Kapacitetsomkostninger × 100 / Bruttomargin",
    beskrivelse: "Den omsætning, hvor bruttoresultatet netop kan dække kapacitetsomkostningerne (inkl. afskrivninger) – hverken over- eller underskud." },
  { id: "sikkerhedsmargin", navn: "Sikkerhedsmargin", gruppe: "indtjeningsevne",
    formel: "(Faktisk omsætning − Nulpunktsomsætning) × 100 / Faktisk omsætning",
    beskrivelse: "Hvor mange procent omsætningen kan falde, før man rammer nulpunktsomsætningen." },

  { id: "anlaeg-oh", navn: "Anlægsaktivernes omsætningshastighed", gruppe: "kapital",
    formel: "Omsætning / Samlede anlægsaktiver ultimo",
    beskrivelse: "Hvor god virksomheden er til at skabe omsætning i forhold til de indsatte anlægsaktiver." },
  { id: "immat-oh", navn: "Immaterielle anlægsaktivers omsætningshastighed", gruppe: "kapital",
    formel: "Omsætning / Immaterielle anlægsaktiver ultimo",
    beskrivelse: "Evnen til at skabe omsætning i forhold til de immaterielle anlægsaktiver." },
  { id: "mat-oh", navn: "Materielle omsætningshastighed", gruppe: "kapital",
    formel: "Omsætning / Materielle anlægsaktiver ultimo",
    beskrivelse: "Evnen til at skabe omsætning i forhold til de materielle anlægsaktiver." },
  { id: "lager-oh", navn: "Varelagerets omsætningshastighed", gruppe: "kapital",
    formel: "Vareforbrug / Varelagre ultimo",
    beskrivelse: "Hvor mange gange varelageret i gennemsnit omsættes. Ved funktionsopdelt resultatopgørelse anvendes produktionsomkostninger." },
  { id: "debitor-oh", navn: "Varedebitorernes omsætningshastighed", gruppe: "kapital",
    formel: "Omsætning / Varedebitorer ultimo",
    beskrivelse: "Hvor mange gange varedebitorerne i gennemsnit 'udskiftes' pr. år." },
  { id: "kreditor-oh", navn: "Varekreditorernes omsætningshastighed", gruppe: "kapital",
    formel: "Varekøb / Leverandørgæld ultimo",
    beskrivelse: "Virksomhedens evne til at skaffe kredit hos leverandører.",
    note: "Varekøb = Vareforbrug + (Lager ultimo − Lager primo). Kendes vareforbrug ikke, kan produktionsomkostninger anvendes." },
  { id: "pengestrom", navn: "Pengestrøm fra primær drift / omsætning", gruppe: "kapital",
    formel: "Pengestrøm fra primær drift / Omsætning",
    beskrivelse: "Hvor god virksomheden er til at skabe pengestrømme ud fra omsætningen." },

  { id: "soliditetsgrad", navn: "Soliditetsgrad", gruppe: "soliditet",
    formel: "Egenkapital ultimo × 100 / Aktiver i alt ultimo",
    beskrivelse: "Hvor mange procent af aktiverne der kan gå tabt, før kreditorerne lider tab." },
  { id: "anlaegsgrad", navn: "Anlægsgrad", gruppe: "soliditet",
    formel: "Anlægsaktiver ultimo × 100 / Samlede aktiver ultimo",
    beskrivelse: "Hvor stor en del af de samlede aktiver der er anlægsaktiver." },
  { id: "kapitalbinding", navn: "Kapitalbindingsgrad", gruppe: "soliditet",
    formel: "Anlægsaktiver ultimo / (Egenkapital ultimo + Langfristede forpligtelser ultimo)",
    beskrivelse: "Hvor stor en del anlægsaktiverne udgør af den langfristede kapital." },
  { id: "likv1", navn: "Likviditetsgrad I", gruppe: "soliditet",
    formel: "Omsætningsaktiver ekskl. varelager ultimo × 100 / Kortfristet gæld ultimo",
    beskrivelse: "Om virksomheden kan betale den gæld, der forfalder inden for et år. Skal helst være 100 eller derover.",
    note: "Bemærk: Likviditetsgrad I er her EKSKL. varelager (den strenge test)." },
  { id: "likv2", navn: "Likviditetsgrad II", gruppe: "soliditet",
    formel: "Omsætningsaktiver ultimo × 100 / Kortfristet gæld ultimo",
    beskrivelse: "Som likviditetsgrad I, men hele omsætningsformuen indgår i tælleren – altså også varelageret." },

  { id: "eps", navn: "Resultat pr. aktie", kort: "EPS", gruppe: "boers",
    formel: "Årets resultat / Antal stk. aktier",
    beskrivelse: "Hvor meget overskud der er til hver enkelt aktie i virksomheden." },
  { id: "pe", navn: "P/E-værdien", kort: "P/E", gruppe: "boers",
    formel: "Børskurs / Resultat pr. aktie",
    beskrivelse: "Hvor meget en investor betaler for 1 kr. resultat." },
  { id: "indrevaerdi", navn: "Indre værdi pr. aktie", gruppe: "boers",
    formel: "Egenkapital / Antal aktier",
    beskrivelse: "Hvor meget egenkapital der er knyttet til 1 stk. aktie." },
  { id: "ki", navn: "Kurs/Indre værdi", kort: "K/I", gruppe: "boers",
    formel: "Børskurs / Indre værdi",
    beskrivelse: "Hvor meget man skal betale for 1 kr. egenkapital.",
    note: "P/E og Kurs/Indre værdi viser tilsammen investorernes vurdering af virksomhedens fremtidige værdi." },
];

export const CASES = [
  {
    id: "let", navn: "Klar Webshop ApS", niveau: "Let", branche: "E-handel (B2C)",
    beskrivelse: "En lille, veldrevet webshop i fremgang. Tallene viser en tydelig og entydig udvikling — god til at træne den grundlæggende argumentation.",
    forretningsmodel: "Klar Webshop køber mærkevarer og standardprodukter hjem og sælger dem videre til private gennem egen webshop. Indtjeningen skabes af en rimelig avance på et bredt sortiment kombineret med volumen: der er ingen butikker, kun lager, it og en webplatform, så anlægsaktiverne er små, og kapitalen sidder i varelager og likvider. En stor del af salget sker på faktura og delbetaling via en betalingsformidler, der først afregner med webshoppen efter en periode – derfor er der tilgodehavender, selvom kunderne er private. Kapacitetsomkostningerne er især løn, lagerleje og online markedsføring, og modellen står og falder med, at markedsføringskronerne bliver til trafik og salg, og at indkøbsaftalerne holder avancen oppe.",
    ledelsesberetning: `Regnskabsåret 2025 blev endnu et godt år for Klar Webshop ApS. Nettoomsætningen steg fra 12,0 til 15,0 mio. kr., svarende til en vækst på 25 %. Væksten er drevet af et udvidet sortiment og en målrettet investering i online markedsføring, der har øget både besøgstal og konverteringsrate.

Bruttomarginen steg fra 40 % til 42 % som følge af bedre indkøbsaftaler med vores leverandører og en gunstig produktsammensætning. Sammen med en disciplineret styring af kapacitetsomkostningerne løftede det resultatet af primær drift med 50 % til 2,7 mio. kr.

Selskabets likviditet og soliditet er fortsat meget stærk, og den rentebærende gæld er nedbragt i løbet af året. Ledelsen ser positivt på det kommende år og forventer fortsat lønsom vækst.`,
    regnskab: {
      resultat: [
        ["Nettoomsætning", "12.000", "15.000"],
        ["Vareforbrug", "7.200", "8.700"],
        ["Bruttoresultat", "4.800", "6.300"],
        ["Kapacitetsomkostninger", "3.000", "3.600"],
        ["Resultat af primær drift", "1.800", "2.700"],
        ["Renteomkostninger, netto", "150", "120"],
        ["Resultat før skat", "1.650", "2.580"],
        ["Skat (22 %)", "363", "568"],
        ["Årets resultat", "1.287", "2.012"]
      ],
      aktiver: [
        ["Immaterielle anlægsaktiver", "200", "300"],
        ["Materielle anlægsaktiver", "2.100", "2.200"],
        ["Anlægsaktiver i alt", "2.300", "2.500"],
        ["Varelager", "1.100", "1.200"],
        ["Varedebitorer", "1.300", "1.400"],
        ["Likvide beholdninger", "2.300", "3.900"],
        ["Omsætningsaktiver i alt", "4.700", "6.500"],
        ["Aktiver i alt", "7.000", "9.000"]
      ],
      passiver: [
        ["Egenkapital", "4.500", "6.000"],
        ["Langfristede forpligtelser", "1.100", "1.300"],
        ["Kortfristet gæld", "1.400", "1.700"],
        ["– heraf leverandørgæld", "700", "900"],
        ["Passiver i alt", "7.000", "9.000"]
      ],
      supplerende: [
        ["Gennemsnitlig balancesum", "6.500", "8.000"],
        ["Gennemsnitlig egenkapital", "4.050", "5.250"],
        ["Gennemsnitlig fremmedkapital", "2.450", "2.750"],
        ["Varekøb", "7.300", "8.800"],
        ["Pengestrøm fra primær drift", "1.500", "2.600"],
        ["Antal aktier (stk.)", "200.000", "200.000"],
        ["Børskurs ultimo (kr.)", "30", "45"]
      ]
    },
    analyse: {
    rentabilitet: { noegletal: [
      { n: "Afkastningsgrad", a: "27,7 %", b: "33,8 %", udv: "↑ 6,1 pct.point" },
      { n: "Overskudsgrad", a: "15,0 %", b: "18,0 %", udv: "↑ 3,0 pct.point" },
      { n: "Aktivernes omsætningshastighed", a: "1,85", b: "1,88", udv: "≈ uændret" },
      { n: "Egenkapitalens forrentning", a: "31,8 %", b: "38,3 %", udv: "↑ 6,6 pct.point" },
      { n: "Fremmedkapitalens forrentning", a: "6,1 %", b: "4,4 %", udv: "↓ 1,8 pct.point" },
      { n: "Finansiel gearing", a: "0,60", b: "0,52", udv: "↓ faldende" }
    ] },
    indtjeningsevne: { noegletal: [
      { n: "Bruttomargin", a: "40,0 %", b: "42,0 %", udv: "↑ 2,0 pct.point" },
      { n: "Indekstal – omsætning (2024=100)", a: "100", b: "125,0", udv: "↑ vækst" },
      { n: "Indekstal – primært resultat (2024=100)", a: "100", b: "150,0", udv: "↑ vækst" },
      { n: "Driftsmæssig gearing", a: "29,4 %", b: "29,3 %", udv: "≈ uændret" },
      { n: "Kapacitetsgrad", a: "1,60", b: "1,75", udv: "↑ stigende" },
      { n: "Nulpunktsomsætning (1.000 kr.)", a: "7.500", b: "8.571", udv: "↑ stiger" },
      { n: "Sikkerhedsmargin", a: "37,5 %", b: "42,9 %", udv: "↑ 5,4 pct.point" }
    ] },
    kapital: { noegletal: [
      { n: "Anlægsaktivernes omsætningshastighed", a: "5,22", b: "6,00", udv: "↑ stigende" },
      { n: "Immaterielle anlægsaktivers oms.hastighed", a: "60,00", b: "50,00", udv: "↓ faldende" },
      { n: "Materielle omsætningshastighed", a: "5,71", b: "6,82", udv: "↑ stigende" },
      { n: "Varelagerets omsætningshastighed", a: "6,5 (56 dage)", b: "7,2 (50 dage)", udv: "↑ hurtigere" },
      { n: "Varedebitorernes oms.hastighed", a: "9,2 (40 dage)", b: "10,7 (34 dage)", udv: "↑ hurtigere" },
      { n: "Varekreditorernes oms.hastighed", a: "10,4 (35 dage)", b: "9,8 (37 dage)", udv: "↓ langsommere" },
      { n: "Pengestrøm fra primær drift / omsætning", a: "12,5 %", b: "17,3 %", udv: "↑ 4,8 pct.point" }
    ] },
    soliditet: { noegletal: [
      { n: "Soliditetsgrad", a: "64,3 %", b: "66,7 %", udv: "↑ 2,4 pct.point" },
      { n: "Anlægsgrad", a: "32,9 %", b: "27,8 %", udv: "↓ 5,1 pct.point" },
      { n: "Kapitalbindingsgrad", a: "0,41", b: "0,34", udv: "↓ faldende" },
      { n: "Likviditetsgrad I (ekskl. varelager)", a: "257,1 %", b: "311,8 %", udv: "↑ 54,6 pct.point" },
      { n: "Likviditetsgrad II (inkl. varelager)", a: "335,7 %", b: "382,4 %", udv: "↑ 46,6 pct.point" }
    ] },
    boers: { noegletal: [
      { n: "Resultat pr. aktie", a: "6,43 kr.", b: "10,06 kr.", udv: "↑ stigende" },
      { n: "P/E-værdien", a: "4,7", b: "4,5", udv: "↓ faldende" },
      { n: "Indre værdi pr. aktie", a: "22,50 kr.", b: "30,00 kr.", udv: "↑ stigende" },
      { n: "Kurs/Indre værdi", a: "1,33", b: "1,50", udv: "↑ stigende" }
    ] }
    }
  },
  {
    id: "mellem", navn: "Fjordby Møbler A/S", niveau: "Mellem", branche: "Møbeldesign (B2B + B2C)",
    beskrivelse: "En SMV i vækst, men med pres på lønsomhed og likviditet. Signalerne peger ikke alle samme vej — der skal vejes og nuanceres.",
    forretningsmodel: "Fjordby Møbler designer og producerer egne møbler og sælger dem ad to veje: til møbelforhandlere og projektkunder på kredit (B2B), og fra 2025 direkte til private gennem egen webshop og showroom (B2C). Indtjeningen skal komme fra designet – mærket skal kunne bære en højere pris end standardmøbler – så bruttomarginen er modellens bærende nøgletal. Kapitalen er bundet i produktionsudstyr og showroom, i et lager af råvarer og færdige møbler og i tilgodehavender hos forhandlerne. En stor del af omkostningerne er faste (produktion, showroom, designere), så modellen er følsom over for et fald i marginen.",
    ledelsesberetning: `2025 var et år med solid vækst for Fjordby Møbler A/S. Nettoomsætningen steg 12,5 % til 54,0 mio. kr., båret af lanceringen af vores nye B2C-webshop og en udvidelse af showroomet, der har styrket mærket over for privatkunderne.

For at sikre leveringsevnen i en periode med lange leveringstider hos vores leverandører har vi bevidst opbygget varelageret. Årets indtjening er påvirket af stigende priser på træ og metal, som vi af konkurrencehensyn kun delvist har kunnet sende videre til kunderne. Vi betragter marginpresset som midlertidigt og forventer, at de igangsatte effektiviseringer i indkøb og produktion slår igennem i 2026.

Ledelsen er overordnet tilfreds med årets udvikling og fastholder en ambitiøs vækststrategi for de kommende år.`,
    regnskab: {
      resultat: [
        ["Nettoomsætning", "48.000", "54.000"],
        ["Vareforbrug", "28.800", "34.020"],
        ["Bruttoresultat", "19.200", "19.980"],
        ["Kapacitetsomkostninger", "14.400", "16.000"],
        ["Resultat af primær drift", "4.800", "3.980"],
        ["Renteomkostninger, netto", "800", "1.000"],
        ["Resultat før skat", "4.000", "2.980"],
        ["Skat (22 %)", "880", "656"],
        ["Årets resultat", "3.120", "2.324"]
      ],
      aktiver: [
        ["Immaterielle anlægsaktiver", "2.000", "2.400"],
        ["Materielle anlægsaktiver", "12.000", "13.500"],
        ["Anlægsaktiver i alt", "14.000", "15.900"],
        ["Varelager", "8.000", "11.000"],
        ["Varedebitorer", "6.000", "7.500"],
        ["Likvide beholdninger", "2.000", "1.100"],
        ["Omsætningsaktiver i alt", "16.000", "19.600"],
        ["Aktiver i alt", "30.000", "35.500"]
      ],
      passiver: [
        ["Egenkapital", "13.500", "15.000"],
        ["Langfristede forpligtelser", "8.000", "9.000"],
        ["Kortfristet gæld", "8.500", "11.500"],
        ["– heraf leverandørgæld", "4.000", "5.500"],
        ["Passiver i alt", "30.000", "35.500"]
      ],
      supplerende: [
        ["Gennemsnitlig balancesum", "28.500", "32.750"],
        ["Gennemsnitlig egenkapital", "12.750", "14.250"],
        ["Gennemsnitlig fremmedkapital", "15.750", "18.500"],
        ["Varekøb", "29.800", "37.020"],
        ["Pengestrøm fra primær drift", "5.200", "2.500"],
        ["Antal aktier (stk.)", "1.000.000", "1.000.000"],
        ["Børskurs ultimo (kr.)", "47", "42"]
      ]
    },
    analyse: {
    rentabilitet: { noegletal: [
      { n: "Afkastningsgrad", a: "16,8 %", b: "12,2 %", udv: "↓ 4,7 pct.point" },
      { n: "Overskudsgrad", a: "10,0 %", b: "7,4 %", udv: "↓ 2,6 pct.point" },
      { n: "Aktivernes omsætningshastighed", a: "1,68", b: "1,65", udv: "↓ faldende" },
      { n: "Egenkapitalens forrentning", a: "24,5 %", b: "16,3 %", udv: "↓ 8,2 pct.point" },
      { n: "Fremmedkapitalens forrentning", a: "5,1 %", b: "5,4 %", udv: "↑ 0,3 pct.point" },
      { n: "Finansiel gearing", a: "1,24", b: "1,30", udv: "↑ stigende" }
    ] },
    indtjeningsevne: { noegletal: [
      { n: "Bruttomargin", a: "40,0 %", b: "37,0 %", udv: "↓ 3,0 pct.point" },
      { n: "Indekstal – omsætning (2024=100)", a: "100", b: "112,5", udv: "↑ vækst" },
      { n: "Indekstal – primært resultat (2024=100)", a: "100", b: "82,9", udv: "↓ fald" },
      { n: "Driftsmæssig gearing", a: "33,3 %", b: "32,0 %", udv: "↓ 1,3 pct.point" },
      { n: "Kapacitetsgrad", a: "1,33", b: "1,25", udv: "↓ faldende" },
      { n: "Nulpunktsomsætning (1.000 kr.)", a: "36.000", b: "43.243", udv: "↑ stiger" },
      { n: "Sikkerhedsmargin", a: "25,0 %", b: "19,9 %", udv: "↓ 5,1 pct.point" }
    ] },
    kapital: { noegletal: [
      { n: "Anlægsaktivernes omsætningshastighed", a: "3,43", b: "3,40", udv: "≈ uændret" },
      { n: "Immaterielle anlægsaktivers oms.hastighed", a: "24,00", b: "22,50", udv: "↓ faldende" },
      { n: "Materielle omsætningshastighed", a: "4,00", b: "4,00", udv: "≈ uændret" },
      { n: "Varelagerets omsætningshastighed", a: "3,6 (101 dage)", b: "3,1 (118 dage)", udv: "↓ langsommere" },
      { n: "Varedebitorernes oms.hastighed", a: "8,0 (46 dage)", b: "7,2 (51 dage)", udv: "↓ langsommere" },
      { n: "Varekreditorernes oms.hastighed", a: "7,5 (49 dage)", b: "6,7 (54 dage)", udv: "↓ langsommere" },
      { n: "Pengestrøm fra primær drift / omsætning", a: "10,8 %", b: "4,6 %", udv: "↓ 6,2 pct.point" }
    ] },
    soliditet: { noegletal: [
      { n: "Soliditetsgrad", a: "45,0 %", b: "42,3 %", udv: "↓ 2,7 pct.point" },
      { n: "Anlægsgrad", a: "46,7 %", b: "44,8 %", udv: "↓ 1,9 pct.point" },
      { n: "Kapitalbindingsgrad", a: "0,65", b: "0,66", udv: "≈ uændret" },
      { n: "Likviditetsgrad I (ekskl. varelager)", a: "94,1 %", b: "74,8 %", udv: "↓ 19,3 pct.point" },
      { n: "Likviditetsgrad II (inkl. varelager)", a: "188,2 %", b: "170,4 %", udv: "↓ 17,8 pct.point" }
    ] },
    boers: { noegletal: [
      { n: "Resultat pr. aktie", a: "3,12 kr.", b: "2,32 kr.", udv: "↓ faldende" },
      { n: "P/E-værdien", a: "15,1", b: "18,1", udv: "↑ stigende" },
      { n: "Indre værdi pr. aktie", a: "13,50 kr.", b: "15,00 kr.", udv: "↑ stigende" },
      { n: "Kurs/Indre værdi", a: "3,48", b: "2,80", udv: "↓ faldende" }
    ] }
    }
  },
  {
    id: "svaer", navn: "NordVind Production A/S", niveau: "Svær", branche: "Industriel produktion (B2B)", skjulModel: true,
    beskrivelse: "En industrivirksomhed midt i en turnaround. Omsætningen falder, og signalerne peger ikke samme vej. Kræver en nuanceret vurdering.",
    forretningsmodel: "NordVind Production er underleverandør og fremstiller industrikomponenter efter ordre til erhvervskunder, der køber på kredit. Forretningen er kapitaltung: fabrik og maskiner udgør hovedparten af aktiverne og er i høj grad finansieret med langfristet gæld. Historisk har indtjeningen kommet fra volumen – at holde maskinerne i gang med mange ordrer til lave marginer. Turnaround-strategien vil ændre det til færre og mere rentable ordrer. Det kræver, at marginen stiger nok til at opveje den lavere udnyttelse af et anlæg, hvis afskrivninger og renter ikke falder med omsætningen.",
    ledelsesberetning: `2025 markerer det første år i den turnaround, bestyrelsen iværksatte i 2024. Vi har bevidst nedprioriteret lavmargin-ordrer og koncentreret produktionen om de mest rentable kundesegmenter. Det forklarer faldet i nettoomsætningen fra 60,0 til 52,0 mio. kr. — et fald, vi betragter som planlagt og sundt.

Strategien aflæses i indtjeningen: bruttomarginen er løftet fra 25 % til 28 %, og resultatet af primær drift er steget trods den lavere omsætning. Vi har samtidig nedbragt den langfristede gæld og styrket soliditeten, og afkastningsgraden overstiger nu igen selskabets gennemsnitlige låneomkostning.

Med en mere fokuseret forretning og en forbedret pengestrøm fra driften ser ledelsen frem til 2026 med fornyet tillid.`,
    regnskab: {
      resultat: [
        ["Nettoomsætning", "60.000", "52.000"],
        ["Vareforbrug", "45.000", "37.440"],
        ["Bruttoresultat", "15.000", "14.560"],
        ["Kapacitetsomkostninger", "12.000", "11.000"],
        ["Resultat af primær drift", "3.000", "3.560"],
        ["Renteomkostninger, netto", "2.400", "2.300"],
        ["Resultat før skat", "600", "1.260"],
        ["Skat (22 %)", "132", "277"],
        ["Årets resultat", "468", "983"]
      ],
      aktiver: [
        ["Immaterielle anlægsaktiver", "1.000", "1.000"],
        ["Materielle anlægsaktiver", "36.000", "34.000"],
        ["Anlægsaktiver i alt", "37.000", "35.000"],
        ["Varelager", "12.000", "9.000"],
        ["Varedebitorer", "9.500", "9.000"],
        ["Likvide beholdninger", "1.500", "3.000"],
        ["Omsætningsaktiver i alt", "23.000", "21.000"],
        ["Aktiver i alt", "60.000", "56.000"]
      ],
      passiver: [
        ["Egenkapital", "16.500", "17.000"],
        ["Langfristede forpligtelser", "28.000", "26.000"],
        ["Kortfristet gæld", "15.500", "13.000"],
        ["– heraf leverandørgæld", "8.000", "6.500"],
        ["Passiver i alt", "60.000", "56.000"]
      ],
      supplerende: [
        ["Gennemsnitlig balancesum", "62.000", "58.000"],
        ["Gennemsnitlig egenkapital", "16.250", "16.750"],
        ["Gennemsnitlig fremmedkapital", "45.750", "41.250"],
        ["Varekøb", "43.000", "34.440"],
        ["Pengestrøm fra primær drift", "4.000", "5.500"],
        ["Antal aktier (stk.)", "1.000.000", "1.000.000"],
        ["Børskurs ultimo (kr.)", "12", "14"]
      ]
    },
    analyse: {
    rentabilitet: { noegletal: [
      { n: "Afkastningsgrad", a: "4,8 %", b: "6,1 %", udv: "↑ 1,3 pct.point" },
      { n: "Overskudsgrad", a: "5,0 %", b: "6,8 %", udv: "↑ 1,8 pct.point" },
      { n: "Aktivernes omsætningshastighed", a: "0,97", b: "0,90", udv: "↓ faldende" },
      { n: "Egenkapitalens forrentning", a: "2,9 %", b: "5,9 %", udv: "↑ 3,0 pct.point" },
      { n: "Fremmedkapitalens forrentning", a: "5,2 %", b: "5,6 %", udv: "↑ 0,3 pct.point" },
      { n: "Finansiel gearing", a: "2,82", b: "2,46", udv: "↓ faldende" }
    ] },
    indtjeningsevne: { noegletal: [
      { n: "Bruttomargin", a: "25,0 %", b: "28,0 %", udv: "↑ 3,0 pct.point" },
      { n: "Indekstal – omsætning (2024=100)", a: "100", b: "86,7", udv: "↓ fald" },
      { n: "Indekstal – primært resultat (2024=100)", a: "100", b: "118,7", udv: "↑ vækst" },
      { n: "Driftsmæssig gearing", a: "21,1 %", b: "22,7 %", udv: "↑ 1,7 pct.point" },
      { n: "Kapacitetsgrad", a: "1,25", b: "1,32", udv: "↑ stigende" },
      { n: "Nulpunktsomsætning (1.000 kr.)", a: "48.000", b: "39.286", udv: "↓ falder" },
      { n: "Sikkerhedsmargin", a: "20,0 %", b: "24,5 %", udv: "↑ 4,5 pct.point" }
    ] },
    kapital: { noegletal: [
      { n: "Anlægsaktivernes omsætningshastighed", a: "1,62", b: "1,49", udv: "↓ faldende" },
      { n: "Immaterielle anlægsaktivers oms.hastighed", a: "60,00", b: "52,00", udv: "↓ faldende" },
      { n: "Materielle omsætningshastighed", a: "1,67", b: "1,53", udv: "↓ faldende" },
      { n: "Varelagerets omsætningshastighed", a: "3,8 (97 dage)", b: "4,2 (88 dage)", udv: "↑ hurtigere" },
      { n: "Varedebitorernes oms.hastighed", a: "6,3 (58 dage)", b: "5,8 (63 dage)", udv: "↓ langsommere" },
      { n: "Varekreditorernes oms.hastighed", a: "5,4 (68 dage)", b: "5,3 (69 dage)", udv: "≈ uændret" },
      { n: "Pengestrøm fra primær drift / omsætning", a: "6,7 %", b: "10,6 %", udv: "↑ 3,9 pct.point" }
    ] },
    soliditet: { noegletal: [
      { n: "Soliditetsgrad", a: "27,5 %", b: "30,4 %", udv: "↑ 2,9 pct.point" },
      { n: "Anlægsgrad", a: "61,7 %", b: "62,5 %", udv: "↑ 0,8 pct.point" },
      { n: "Kapitalbindingsgrad", a: "0,83", b: "0,81", udv: "↓ faldende" },
      { n: "Likviditetsgrad I (ekskl. varelager)", a: "71,0 %", b: "92,3 %", udv: "↑ 21,3 pct.point" },
      { n: "Likviditetsgrad II (inkl. varelager)", a: "148,4 %", b: "161,5 %", udv: "↑ 13,2 pct.point" }
    ] },
    boers: { noegletal: [
      { n: "Resultat pr. aktie", a: "0,47 kr.", b: "0,98 kr.", udv: "↑ stigende" },
      { n: "P/E-værdien", a: "25,6", b: "14,2", udv: "↓ faldende" },
      { n: "Indre værdi pr. aktie", a: "16,50 kr.", b: "17,00 kr.", udv: "↑ stigende" },
      { n: "Kurs/Indre værdi", a: "0,73", b: "0,82", udv: "↑ stigende" }
    ] }
    }
  },
  DONE_BY_DEER,
];

export const TIPS = {
  rentabilitet: [
    "Start med afkastningsgraden – sammenlign de to år og hold den op mod markedsrenten.",
    "Brug dekomponeringen AG = overskudsgrad × aktivernes omsætningshastighed til at forklare ÅRSAGEN til udviklingen.",
    "Forklar hvorfor egenkapitalens forrentning afviger fra afkastningsgraden ved hjælp af gearing og fremmedkapitalens forrentning (positiv gearing kræver AG > lånerente).",
    "Slut med en samlet vurdering: er rentabiliteten tilfredsstillende, og hvilken vej går det?",
  ],
  indtjeningsevne: [
    "Sammenhold omsætningens udvikling (indeks) med det primære resultats udvikling – vokser indtjeningen i takt med salget?",
    "Brug bruttomargin og kapacitetsgrad til at forklare, hvor presset eller styrken opstår.",
    "Forklar hvad sikkerhedsmargin og nulpunktsomsætning betyder for virksomhedens robusthed.",
    "Foreslå hvor der kan sættes ind: salgspriser, vareforbrug eller kapacitetsomkostninger.",
  ],
  kapital: [
    "Skel mellem anlægsaktiver og arbejdskapital (lager + debitorer) – hvor bindes eller frigøres kapitalen?",
    "Omregn gerne omsætningshastighederne til dage, så det bliver konkret.",
    "Kæd kapitalbindingen sammen med pengestrømmen fra driften.",
    "Kom med en konkret anbefaling til at frigøre bunden kapital.",
  ],
  soliditet: [
    "Hold soliditet (langt sigt) og likviditet (kort sigt) adskilt i din argumentation.",
    "Vurder likviditetsgrad I op mod tommelfingergrænsen på 100 %.",
    "Vær kritisk over for likviditetsgrad II – hvad gemmer den høje værdi på (varelageret)?",
    "Konkludér: er virksomheden robust, og hvad er det største risikopunkt?",
  ],
  boers: [
    "Forklar hvorfor resultat pr. aktie og indre værdi pr. aktie kan bevæge sig hver sin vej.",
    "Vær kritisk: en ændring i P/E er ikke nødvendigvis et godt/dårligt tegn – hvad skyldes den?",
    "Brug Kurs/Indre værdi til at vurdere markedets forventninger (over/under 1).",
    "Kæd nøgletallene sammen med virksomhedens faktiske indtjeningsudvikling.",
  ],
};


/* ---------- Opslag ---------- */
// Tabellerne i casene bruger kortere navne end lærebogen. Her findes
// nøgletallet bag en tabelrække, så forklaringen kan åbnes fra tabellen.
const FORKORTET = [
  ["Indekstal", "indekstal"], ["Bruttomargin", "bruttomargin"], ["Immaterielle", "immat-oh"], ["Materielle", "mat-oh"],
  ["Varelagerets", "lager-oh"], ["Varedebitorernes", "debitor-oh"], ["Varekreditorernes", "kreditor-oh"], ["Pengestrøm", "pengestrom"],
  ["Likviditetsgrad II", "likv2"], ["Likviditetsgrad I", "likv1"],
];
export function findNoegletal(navn) {
  const id = FORKORTET.find(([start]) => navn.startsWith(start))?.[1];
  return NOEGLETAL.find((n) => (id ? n.id === id : navn.startsWith(n.navn))) ?? null;
}

// Målestokken, der tegnes ind ved de nøgletal, hvor den er entydig: lånerenten
// for afkastningsgraden og tommelfingerreglen for likviditetsgrad I. Andre
// målestokke skal den studerende selv vælge på trin 3.
export function maalestok(navn, raekker) {
  if (navn === "Afkastningsgrad") {
    const fkf = raekker.find((r) => r.n === "Fremmedkapitalens forrentning");
    return fkf ? { v: tilTal(fkf.b), tekst: `lånerenten ${fkf.b}` } : null;
  }
  if (navn.startsWith("Likviditetsgrad I (")) return { v: 100, tekst: "100 %" };
  return null;
}
export const tilTal = (s) => Number((String(s).replace("−", "-").match(/-?[\d.]+(,\d+)?/)?.[0] ?? "0").replace(/\./g, "").replace(",", "."));

// De områder, en case har. En unoteret virksomhed har ikke børsområdet.
export const omraaderI = (c) => GRUPPE_NOEGLER.filter((k) => c?.analyse?.[k]);
