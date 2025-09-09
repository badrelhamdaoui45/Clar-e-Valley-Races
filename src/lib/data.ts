export const races = [
  {
    id: 1,
    name: "SkyRace des Anges",
    date: "2024-07-20",
    distance: "21km",
    elevation: "1800m D+",
    difficulty: "Hard",
    mapImage: "https://picsum.photos/600/400",
    mapImageHint: "mountain trail",
    description: "A challenging trail for experienced runners, offering breathtaking views of the Clarée Valley.",
    icon: "TrendingUp",
  },
  {
    id: 2,
    name: "Trail des Contreforts",
    date: "2024-07-21",
    distance: "12km",
    elevation: "600m D+",
    difficulty: "Medium",
    mapImage: "https://picsum.photos/600/400",
    mapImageHint: "forest path",
    description: "A beautiful run through forests and along ridges, perfect for intermediate trail runners.",
    icon: "Sprout",
  },
  {
    id: 3,
    name: "Ronde des Enfants",
    date: "2024-07-21",
    distance: "1-3km",
    elevation: "50m D+",
    difficulty: "Easy",
    mapImage: "https://picsum.photos/600/400",
    mapImageHint: "children running",
    description: "Fun races for kids of all ages, fostering a love for running and nature.",
    icon: "Rabbit",
  },
];

export const results = [
    { year: 2023, race: "SkyRace des Anges", runnerName: "Kilian Jornet", time: "02:15:30", position: 1 },
    { year: 2023, race: "SkyRace des Anges", runnerName: "François D'Haene", time: "02:18:45", position: 2 },
    { year: 2023, race: "SkyRace des Anges", runnerName: "Maude Mathys", time: "02:35:10", position: 3 },
    { year: 2023, race: "Trail des Contreforts", runnerName: "Thibaut Baronian", time: "01:05:20", position: 1 },
    { year: 2023, race: "Trail des Contreforts", runnerName: "Blandine L'Hirondel", time: "01:15:55", position: 2 },
    { year: 2022, race: "SkyRace des Anges", runnerName: "Jim Walmsley", time: "02:12:05", position: 1 },
    { year: 2022, race: "Trail des Contreforts", runnerName: "Stian Angermund", time: "01:03:15", position: 1 },
];

export const galleryPhotos = [
  { id: 1, src: "https://picsum.photos/800/600", alt: "Runner on a mountain ridge", year: 2023, raceType: "SkyRace des Anges", hint: "mountain runner" },
  { id: 2, src: "https://picsum.photos/800/601", alt: "Group of runners at the starting line", year: 2023, raceType: "Trail des Contreforts", hint: "race start" },
  { id: 3, src: "https://picsum.photos/801/600", alt: "Child receiving a medal", year: 2023, raceType: "Ronde des Enfants", hint: "child medal" },
  { id: 4, src: "https://picsum.photos/800/602", alt: "A runner with a backdrop of the valley", year: 2022, raceType: "SkyRace des Anges", hint: "valley view" },
  { id: 5, src: "https://picsum.photos/802/600", alt: "Runners in a forest trail", year: 2022, raceType: "Trail des Contreforts", hint: "forest trail" },
  { id: 6, src: "https://picsum.photos/800/603", alt: "Finish line celebration", year: 2023, raceType: "SkyRace des Anges", hint: "finish line" },
  { id: 7, src: "https://picsum.photos/803/600", alt: "Spectators cheering", year: 2023, raceType: "Trail des Contreforts", hint: "crowd cheering" },
  { id: 8, src: "https://picsum.photos/800/604", alt: "Drone shot of the race", year: 2022, raceType: "SkyRace des Anges", hint: "drone race" },
];
