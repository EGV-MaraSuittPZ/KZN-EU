// ==========================================
//  PARTIDOS — edita aquí
//  status: "win" | "loss" | "upcoming"
//  team: "kaizen" | "factory" (opcional; si se omite, se considera "kaizen")
//  league: clave interna (sin espacios)
//  leagueName: nombre visible
//  leagueLogo: ruta a logo de liga (opcional)
//  round: fase del torneo (opcional). Valores: "octavos" | "cuartos" | "semifinal" | "final"
//         Si no es de eliminatoria, omítelo o déjalo en "".
// ==========================================

const matchesData = [

  {
    opponent: "T-1", opponentLogo: "Logos/.png",
    ourScore: 7, opponentScore: 0, status: "win",
    league: "PremierEU", leagueName: "PremierEU",
    round: "octavos",
    leagueLogo: "", date: "13/12/2026"
  },
  {
    opponent: "HVK", opponentLogo: "Logos/hvk.png",
    ourScore: 2, opponentScore: 0, status: "win",
    league: "InvictusEU", leagueName: "InvictusEU",
    round: "final",
    leagueLogo: "", date: "06/12/2026"
  },
    {
    opponent: "Phantom Legacy JR", opponentLogo: "Logos/Phantomlegacy.webp",
    ourScore: 2, opponentScore: 0, status: "win", team: "factory",
    league: "Tournament of Power", leagueName: "Tournament of Power",
    round: "final",
    leagueLogo: "", date: "04/12/2026"
  },
  {
    opponent: "R.O.V.E", opponentLogo: "Logos/rove.png",
    ourScore: 7, opponentScore: 0, status: "win",
    league: "PremierEU", leagueName: "PremierEU",
    round: "",
    leagueLogo: "", date: "29/11/2026"
  },
  {
    opponent: "Lunatics", opponentLogo: "Logos/lunatics.png",
    ourScore: 2, opponentScore: 0, status: "win",
    league: "InvictusEU", leagueName: "InvictusEU",
    round: "semifinal",
    leagueLogo: "", date: "14/11/2026"
  },
    {
    opponent: "Spectrals", opponentLogo: "",
    ourScore: 5, opponentScore: 7, status: "loss", team: "factory",
    league: "Tournament of Power", leagueName: "Tournament of Power",
    leagueLogo: "", date: "12/10/2026"
  },
  {
    opponent: "Phantom Legacy JR", opponentLogo: "Logos/Phantomlegacy.webp",
    ourScore: 7, opponentScore: 2, status: "win", team: "factory",
    league: "Tournament of Power", leagueName: "Tournament of Power",
    leagueLogo: "", date: "12/11/2026"
  },
  {
    opponent: "VORA", opponentLogo: "Logos/vora.png",
    ourScore: 8, opponentScore: 7, status: "win",
    league: "PremierEU", leagueName: "PremierEU",
    leagueLogo: "", date: "10/11/2026"
  },
 {
    opponent: "Phantom Legacy", opponentLogo: "Logos/Phantomlegacy.webp",
    ourScore: 2, opponentScore: 0, status: "win",
    league: "InvictusEU", leagueName: "InvictusEU",
    round: "cuartos",
    leagueLogo: "", date: "8/11/2026"
  },
   {
    opponent: "R.O.V.E", opponentLogo: "",
    ourScore: 7, opponentScore: 2, status: "win",
    league: "PremierEU", leagueName: "PremierEU",
    leagueLogo: "", date: "8/11/2026"
  },
     {
    opponent: "Eclipse", opponentLogo: "",
    ourScore: 7, opponentScore: 0, status: "win", team: "factory",
    league: "Tournament of Power", leagueName: "Tournament of Power",
    leagueLogo: "", date: "8/10/2026"
  },
  {
    opponent: "X5", opponentLogo: "Logos/X5.png",
    ourScore: 5, opponentScore: 7, status: "loss",
    league: "InvictusEU", leagueName: "InvictusEU",
    leagueLogo: "", date: "2/11/2026"
  },
 
  {
    opponent: "Black Reyes", opponentLogo: "Logos/reyes.png",
    ourScore: 7, opponentScore: 0, status: "win",
    league: "InvictusEU", leagueName: "InvictusEU",
    leagueLogo: "", date: "27/10/2026"
  },
 
 {
    opponent: "V zero", opponentLogo: "Logos/Vzero.png",
    ourScore: 7, opponentScore: 0, status: "win",
    league: "InvictusEU", leagueName: "InvictusEU",
    leagueLogo: "", date: "18/10/2026"
  },
   
   {
    opponent: "Vora", opponentLogo: "Logos/vora.png",
    ourScore: 5, opponentScore: 7, status: "loss", team: "factory",
    league: "Scrim", leagueName: "Scrim",
    leagueLogo: "", date: "11/10/2026"
  },
  {
    opponent: "Lunatics", opponentLogo: "Logos/lunatics.png",
    ourScore: 7, opponentScore: 1, status: "win",
    league: "InvictusEU", leagueName: "InvictusEU",
    leagueLogo: "", date: "10/10/2026"
  },

  {
    opponent: "HVK", opponentLogo: "Logos/hvk.png",
    ourScore: 4, opponentScore: 7, status: "loss",
    league: "InvictusEU", leagueName: "InvictusEU",
    leagueLogo: "", date: "04/10/2026"
  },
  
  {
    opponent: "R.O.V.E", opponentLogo: "Logos/rove.png",
    ourScore: 7, opponentScore: 2, status: "win",
    league: "Scrim", leagueName: "Scrim",
    leagueLogo: "", date: "22/09/2026"
  },
 
 {
    opponent: "Phantom Legacy", opponentLogo: "Logos/Phantomlegacy.webp",
    ourScore: 7, opponentScore: 3, status: "win",
    league: "Scrim", leagueName: "Scrim",
    leagueLogo: "", date: "21/09/2026"
  },

     {
    opponent: "Vora", opponentLogo: "Logos/vora.webp",
    ourScore: 7, opponentScore: 0, status: "win",
    league: "Scrim", leagueName: "Scrim",
    leagueLogo: "", date: "13/09/2026"
  },

   {
    opponent: "ZND", opponentLogo: "Logos/znd.webp",
    ourScore: 2, opponentScore: 3, status: "loss",
    league: "Ethenal EU", leagueName: "Ethenal EU ",
    round: "final",
    leagueLogo: "Logos/ethlegue.webp", date: "22/08/2026"
  },

   {
    opponent: "Wars🇫🇷🇦🇪", opponentLogo: "Logos/wars.webp",
    ourScore: 2, opponentScore: 1, status: "win",
    league: "Ethenal EU", leagueName: "Ethenal EU ",
    round: "semifinal",
    leagueLogo: "Logos/ethlegue.webp", date: "17/08/2026"
  },

    {
    opponent: "Scrav🇪🇸", opponentLogo: "Logos/scrav.webp",
    ourScore: 2, opponentScore: 0, status: "win",
    league: "Ethenal EU", leagueName: "Ethenal EU ",
    round: "cuartos",
    leagueLogo: "Logos/ethlegue.webp", date: "10/08/2026"
  },

    {
    opponent: "MafiaWars 🇮🇹🇵🇹 (j3)", opponentLogo: "Logos/mafia.webp",
    ourScore: 2, opponentScore: 0, status: "win",
    league: "Ethenal EU", leagueName: "Ethenal EU ",
    leagueLogo: "Logos/ethlegue.webp", date: "3/08/2026"
  },

       {
    opponent: "Ascenix", opponentLogo: "",
    ourScore: 7, opponentScore: 2, status: "win",
    league: "Scrim", leagueName: "Scrim",
    leagueLogo: "", date: "2/0/2026"
  },
   
    {
    opponent: "X5 🇫🇷 (j2)", opponentLogo: "Logos/X5.webp",
    ourScore: 2, opponentScore: 0, status: "win",
    league: "Ethenal EU", leagueName: "Ethenal EU ",
    leagueLogo: "Logos/ethlegue.webp", date: "27/07/2026"
  },
   
   {
    opponent: "YoungCracks🇪🇸 (j1)", opponentLogo: "Logos/yn.webp",
    ourScore: 1, opponentScore: 2, status: "loss",
    league: "Ethenal EU", leagueName: "Ethenal EU ",
    leagueLogo: "Logos/ethlegue.webp", date: "20/07/2026"
  },
   
];

