// HOTA HQ settings
// To open a unit for students, upload its files, then change  live: false  to  live: true  and save.
window.HOTA = {
  units: [
    { id: "mexrev",     live: true,  name: "The Mexican Revolution",             papers: ["Paper 3", "Paper 2"], part: "Section 11 and Topic 11" },
    { id: "states",     live: true,  name: "Authoritarian States",               papers: ["Paper 2"],            part: "Topic 10: Hitler and Mao" },
    { id: "depression", live: true,  name: "The Great Depression",               papers: ["Paper 3"],            part: "Section 12" },
    { id: "globalwar",  live: true,  name: "The Move to Global War",             papers: ["Paper 1"],            part: "Prescribed subject 3" },
    { id: "ww2",        live: false, name: "The Second World War and the Americas", papers: ["Paper 3"],         part: "Section 13" },
    { id: "pacific",    live: false, name: "The War in the Pacific",             papers: ["Paper 2"],            part: "Topic 11" },
    { id: "coldwar",    live: false, name: "The Cold War",                       papers: ["Paper 2"],            part: "Topic 12" }
  ],
  // Locks the class texts. Do not edit.
  lock: {"salt": "76wuV6GXW6CcYWza0H/UVg==", "it": 600000, "check": {"iv": "m0G2dPdpD/kzukwC", "ct": "r1Jek1HY2w+fyvgPpn0gkTKs"}}
};
