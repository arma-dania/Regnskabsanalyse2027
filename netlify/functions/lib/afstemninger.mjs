// De spørgsmål, underviseren kan sætte til afstemning på storskærmen.
//
// Hvert spørgsmål hører til en simulering og en case: klassen gætter, og
// derefter kører underviseren simuleringen, der viser svaret. "svar" er
// pladsen i "valg". Prøven i simulering.proeve.mjs regner svarene efter, så et
// spørgsmål ikke kan komme til at pege på det forkerte.

export const AFSTEMNINGER = [
  {
    id: "broen-mellem", sim: "broen", caseId: "mellem",
    spoergsmaal: "Fjordby Møblers afkastningsgrad faldt fra 16,8 % til 12,2 %. Hvad trak mest ned?",
    valg: ["De tjener mindre pr. omsætningskrone", "Kapitalen arbejder langsommere", "Nogenlunde lige meget af hver"],
    svar: 0,
  },
  {
    id: "broen-dbd", sim: "broen", caseId: "dbd",
    spoergsmaal: "Done by Deers afkastningsgrad steg fra 6,8 % til 16,0 %. Hvad trak mest op?",
    valg: ["De beholder mere af hver krone, de tjener", "Kapitalen arbejder hurtigere", "Nogenlunde lige meget af hver"],
    svar: 0,
  },
  {
    id: "stress-mellem", sim: "stress", caseId: "mellem",
    spoergsmaal: "Fjordby Møbler mister 10 % af omsætningen. Hvor meget falder resultatet af primær drift?",
    valg: ["Ca. 10 %", "Ca. 25 %", "Ca. 50 %", "Ca. 80 %"],
    svar: 2,
  },
  {
    id: "rejsen-mellem", sim: "rejsen", caseId: "mellem",
    spoergsmaal: "Fjordby Møbler betaler for varer i dag. Hvor mange dage går der, før pengene er hjemme igen (2025)?",
    valg: ["Ca. 30 dage", "Ca. 60 dage", "Ca. 115 dage", "Ca. 170 dage"],
    svar: 2,
  },
  {
    id: "vippen-svaer", sim: "vippen", caseId: "svaer",
    spoergsmaal: "NordVinds afkastningsgrad falder 2 procentpoint. Hvad sker der med egenkapitalens forrentning (før skat)?",
    valg: ["Den falder mindre end 2 procentpoint", "Den falder præcis 2 procentpoint", "Den falder mere end 2 procentpoint"],
    svar: 2,
  },
];

export const findSpoergsmaal = id => AFSTEMNINGER.find(a => a.id === id) ?? null;
