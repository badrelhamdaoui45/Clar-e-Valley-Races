
export const races = [
  {
    id: 1,
    name: "SkyRace des Anges",
    date: "2024-07-20",
    distance: "21km",
    elevation: "1800m D+",
    difficulty: "Hard",
    mapImage: "/MARA6.png",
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
    mapImage: "/MARA7.png",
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
    mapImage: "/MARA8.png",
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
  { id: 1, src: '/MARA1.png', alt: 'Runner celebrating at the finish line.', category: 'people', hint: 'runner celebration' },
  { id: 2, src: '/MARA2.png', alt: 'A group of runners on a mountain trail.', category: 'scenery', hint: 'mountain runners' },
  { id: 3, src: '/MARA3.png', alt: 'Stunning view of the Clarée Valley at sunrise.', category: 'scenery', hint: 'valley sunrise' },
  { id: 4, src: '/MARA4.png', alt: 'Close-up of a trail running shoe in action.', category: 'action', hint: 'running shoe' },
  { id: 5, src: '/MARA5.png', alt: 'Volunteers handing out water at a refreshment point.', category: 'people', hint: 'race volunteers' },
  { id: 6, src: '/MARA6.png', alt: 'Kid proudly showing their medal after the children\'s race.', category: 'people', hint: 'child medal' },
  { id: 7, src: '/MARA7.png', alt: 'Drone shot of the race start.', category: 'event', hint: 'race start' },
  { id: 8, src: '/MARA8.png', alt: 'A runner looking at the mountain view.', category: 'scenery', hint: 'runner mountain' },
];
