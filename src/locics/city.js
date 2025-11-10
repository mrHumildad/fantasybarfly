import { races } from './player.js';
import { generateBar } from './bar.js';
const barrioNames = [
  "Puente Viejo",
  "Los Toneles",
  "Barrio del Humo",
  "Las Cadenas",
  "Rincón Dorado",
  "El Foso",
  "Callejón de las Ratas",
  "La Torre Baja",
  "Plaza del Ron",
  "Los Susurros"
];

export const generateCapital = (numBarrios = 3) => {
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const usedNames = new Set();
  const capital = [];

  const getAtmosphere = (wealth, crime) => {
    if (wealth > 70 && crime < 40) return "Refined and quiet, where nobles drink imported wine.";
    if (wealth > 50 && crime > 50) return "Glitter hides rot — luxury and corruption in equal parts.";
    if (wealth < 30 && crime > 70) return "Dangerous and filthy; home to thieves, drunks, and broken dreams.";
    if (wealth < 50 && crime < 40) return "Poor but peaceful, where everyone knows each other's debts.";
    return "Noisy, smoky, and unpredictable — every night tells a new story.";
  };

  const getFlavor = (name, wealth, crime) => {
    const intros = [
      `In ${name},`,
      `Through the alleys of ${name},`,
      `Locals say ${name} never sleeps —`,
      `The smell of cheap ale and sweat fills ${name},`,
      `${name} is known for its taverns and trouble;`
    ];

    const moods = [
      "guards rarely patrol, and nobody trusts silence.",
      "coins change hands faster than secrets.",
      "every drunk knows someone who disappeared last week.",
      "music and fights share the same rhythm.",
      "hope is cheap, but the drinks aren’t."
    ];

    const intro = pick(intros);
    const mood = pick(moods);

    if (crime > 70) return `${intro} crime runs the show; ${mood}`;
    if (wealth > 70) return `${intro} gold flows like wine; ${mood}`;
    if (wealth < 30) return `${intro} hunger and cheap beer keep company; ${mood}`;
    return `${intro} people live day by day; ${mood}`;
  };

  for (let i = 0; i < numBarrios; i++) {
    // unique name
    let name;
    do { name = pick(barrioNames); } while (usedNames.has(name));
    usedNames.add(name);

    const barsNum = rand(1, 5);
    const wealth = rand(10, 90);
    const crime = rand(10, 90);
    const atmosphere = getAtmosphere(wealth, crime);
    const flavor = getFlavor(name, wealth, crime);
    
    // race percentages (sum = 100)
    const racePercents = {};
    let remaining = 100;
    for (let j = 0; j < races.length; j++) {
      const race = races[j].name;
      const isLast = j === races.length - 1;
      const percent = isLast ? remaining : rand(0, remaining);
      racePercents[race] = percent;
      remaining -= percent;
    }
    const bars = [];
    for (let j = 0; j < barsNum; j++) {
      bars.push(generateBar({ name, wealth, crime, races: racePercents }));
    }
    capital.push({
      name,
      bars,
      wealth,
      crime,
      atmosphere,
      flavor,
      races: racePercents
    });
  }

  /* console.log("=== 🏙️ LA CAPITAL ===");
  capital.forEach(b => {
    console.log(`\n${b.name.toUpperCase()}`);
    console.log(`Riqueza: ${b.wealth} | Crimen: ${b.crime}`);
    console.log(`Ambiente: ${b.atmosphere}`);
    console.log(`Descripción: ${b.flavor}`);
    b.bars.forEach(bar => {
      console.log(`  - ${bar.name} (${bar.type}), Dueño: ${bar.ownerRace}, Reputación: ${bar.reputation}`);
    });
    
    console.table(b.races);
  }); */

  return capital;
};
//generateCapital(1)