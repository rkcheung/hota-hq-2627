// HOTA HQ settings
// To open a unit for students, upload its files, then change  live: false  to  live: true  and save.
window.HOTA = {
  units: [
    { id: "mexrev",     live: true,  name: "The Mexican Revolution",             papers: ["Paper 3", "Paper 2"], part: "Section 11 and Topic 11" },
    { id: "states",     live: true,  name: "Authoritarian States",               papers: ["Paper 2"],            part: "Topic 10: Hitler and Mao" },
    { id: "depression", live: true,  name: "The Great Depression and the Americas", papers: ["Paper 3"],            part: "Section 12" },
    { id: "globalwar",  live: true,  name: "The Move to Global War",             papers: ["Paper 1"],            part: "Prescribed subject 3" },
    { id: "ww2",        live: false, name: "The Second World War and the Americas", papers: ["Paper 3"],         part: "Section 13" },
    { id: "pacific",    live: false, name: "The Second World War in the Pacific", papers: ["Paper 2"],          part: "Topic 11: Causes and effects of wars" },
    { id: "cwa",        live: false, name: "The Cold War and the Americas",      papers: ["Paper 3"],            part: "Section 16" },
    { id: "coldwar",    live: false, name: "The Cold War: Superpower Tensions",  papers: ["Paper 2"],            part: "Topic 12" }
  ],
  // No-school weekdays, from the COHS calendar. Missing one never breaks a streak. Weekends are automatic. Change these each year.
  noSchool: ["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-18", "2027-02-08", "2027-02-15",
    "2027-03-26", "2027-03-29", "2027-03-30", "2027-03-31", "2027-04-01", "2027-04-02"],
  // Locks the class texts. Do not edit.
  lock: {"salt": "76wuV6GXW6CcYWza0H/UVg==", "it": 600000, "check": {"iv": "m0G2dPdpD/kzukwC", "ct": "r1Jek1HY2w+fyvgPpn0gkTKs"}}
};
