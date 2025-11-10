const barPrefixes = [
  "El", "La", "Los", "Las", "Taverna del", "Posada de", "Casa del", "Antro del"
];
const barSubjects = [
  "Gallo Rojo", "Puño Roto", "Tonel Perdido", "Duende Verde",
  "Barril Gris", "Trago Amargo", "Dragón Dormido", "Sueño Hundido",
  "Miseria", "Ogro Feliz", "Martillo Roto", "Pescador Ciego"
];

// Example barrios as flavor props (not objects)
const barrioFlavors = [
  { name: "Puente Viejo", wealth: 70, crime: 30, races: { Humano: 60, Enano: 20, Elfo: 20 } },
  { name: "El Foso", wealth: 20, crime: 80, races: { Goblin: 40, Ogro: 30, Humano: 30 } },
  { name: "Las Cadenas", wealth: 40, crime: 60, races: { Humano: 50, Gnomo: 20, Goblin: 30 } },
  { name: "Rincón Dorado", wealth: 85, crime: 20, races: { Elfo: 50, Humano: 40, Enano: 10 } },
  { name: "Los Toneles", wealth: 50, crime: 50, races: { Humano: 40, Enano: 40, Goblin: 20 } },
];

// === BAR GENERATOR ===
 export const generateBar = (barrio) => {
/*   console.log("\n=== 🍺 Generando Bar ===");
  console.log(barrio);
  console.log(`Composición racial: ${JSON.stringify(barrio.races)}`); */
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const name = `${pick(barPrefixes)} ${pick(barSubjects)}`;
  const reputation = Math.max(10, Math.min(90, Math.floor(barrio.wealth - barrio.crime / 2 + rand(-10, 10))));

  // pick owner race based on barrio composition
  const total = Object.values(barrio.races).reduce((a, b) => a + b, 0);
  let r = rand(1, total);
  let ownerRace = "Humano";
  for (const [race, percent] of Object.entries(barrio.races)) {
    if (r <= percent) { ownerRace = race; break; }
    r -= percent;
  }

  // determine bar type based on barrio
  let type, flavor;
  if (barrio.wealth > 70 && barrio.crime < 40) {
    type = "refined tavern";
    flavor = "Elegant and clean, where merchants and nobles whisper over fine wine.";
  } else if (barrio.wealth < 30 && barrio.crime > 60) {
    type = "den";
    flavor = "Dark and filthy; dice roll, knives flash, and the smell of rot never leaves.";
  } else if (barrio.crime > 70) {
    type = "outlaw bar";
    flavor = "A haunt of smugglers and bounty hunters — laughter hides loaded crossbows.";
  } else if (barrio.wealth < 40) {
    type = "cheap dive";
    flavor = "Sticky tables, cheap ale, and broken dreams. The heart of the working poor.";
  } else {
    type = "classic tavern";
    flavor = "A noisy, warm bar where songs and insults blend with the smell of stew.";
  }

  const bar = {
    name,
    barrio: barrio.name,
    ownerRace,
    type,
    reputation,
    flavor,
  };

  // log
/*   console.log(`🍺 ${bar.name} — (${bar.type})`);
  console.log(`Located in ${bar.barrio}, owned by a ${bar.ownerRace}`);
  console.log(`Reputation: ${bar.reputation}`);
  console.log(`Flavor: ${bar.flavor}`); */

  // AI image prompt
  const prompt = `
  Interior of ${bar.name}, a ${bar.type} in ${bar.barrio}, the capital of a vast fantasy empire.
  Owned by a ${bar.ownerRace.toLowerCase()}, frequented by drunks, smugglers, and dreamers.
  ${bar.flavor}
  --style dark fantasy, candlelight, smoky tavern, cinematic lighting.
  `;
  //console.log("\n🖼️ Image Prompt:\n" + prompt);

  return bar;
};