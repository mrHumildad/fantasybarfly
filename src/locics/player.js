const attributes = [
  { name: "Musculos", abbreviation: "FUE" },
  { name: "Nervios", abbreviation: "DES" },
  { name: "Cuerpo", abbreviation: "CON" },
  { name: "Astucia", abbreviation: "INT" },
  { name: "Ojo", abbreviation: "SAB" },
  { name: "Labia", abbreviation: "CAR" },
];

export const races = [
  { 
    name: "Humano",
    description: "Adaptable y común, sobrevive en cualquier taberna o situación.",
    bonus: { Labia: 1, Astucia: 1, Cuerpo: -1 }
  },
  { 
    name: "Elfo",
    description: "Elegante, ágil y algo arrogante. Prefiere vino fino a cerveza rancia.",
    bonus: { Nervios: 1, Ojo: 1, Musculos: -1 }
  },
  { 
    name: "Enano",
    description: "Corto, testarudo y resistente. Nadie lo supera en beber ni en pelear.",
    bonus: { Cuerpo: 1, Musculos: 1, Labia: -1 }
  },
  { 
    name: "Ogro",
    description: "Grande, torpe y fuerte. Intimida más de lo que conversa.",
    bonus: { Musculos: 1, Cuerpo: 1, Astucia: -1 }
  },
  { 
    name: "Goblin",
    description: "Pequeño, rápido y con pocos escrúpulos. Ideal para sobrevivir entre ruinas y ratas.",
    bonus: { Nervios: 1, Astucia: 1, Cuerpo: -1 }
  },
  { 
    name: "Gnomo",
    description: "Curioso, hablador y amante de los aparatos que nadie entiende.",
    bonus: { Astucia: 1, Labia: 1, Musculos: -1 }
  }
];

export const backgrounds = [
  { 
    name: "Ex-Soldado",
    description: "Expulsado del ejército imperial, aún conserva los reflejos... y las deudas.",
    bonus: { Musculos: 1, Nervios: 1, Labia: -1 }
  },
  { 
    name: "Ladrón de Callejón",
    description: "Vive de lo que otros no vigilan. Rápido de manos y lengua.",
    bonus: { Nervios: 1, Astucia: 1, Cuerpo: -1 }
  },
  { 
    name: "Bardo Fracasado",
    description: "Poeta sin gloria, músico sin público. Pero elocuente incluso borracho.",
    bonus: { Labia: 1, Ojo: 1, Musculos: -1 }
  },
  { 
    name: "Mercader Arruinado",
    description: "Del lujo al lodo. Todavía sabe negociar con cara de desesperado.",
    bonus: { Astucia: 1, Labia: 1, Cuerpo: -1 }
  },
  { 
    name: "Acólito Caído",
    description: "El templo lo echó, la taberna lo adoptó. Aún sabe escuchar voces.",
    bonus: { Ojo: 1, Cuerpo: 1, Labia: -1 }
  },
  { 
    name: "Tabernero Retirado",
    description: "Conoce todas las historias, todos los borrachos y todos los trucos.",
    bonus: { Ojo: 1, Labia: 1, Astucia: -1 }
  },
  { 
    name: "Buscavidas",
    description: "Nadie sabe de dónde viene ni qué hace, pero siempre sobrevive.",
    bonus: { Cuerpo: 1, Nervios: 1, Ojo: -1 }
  }
];

export const createPlayer = () => {
  // random helpers
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const sex = pick(["male", "female"]);
  const age = rand(20, 60);
  const race = pick(races);
  const background = pick(backgrounds);

  // base attributes (all start at 5 for example)
  const baseStats = {
    Musculos: 2,
    Nervios: 2,
    Cuerpo: 2,
    Astucia: 2,
    Ojo: 2,
    Labia: 2,
  };

  // apply race bonuses
  for (const [key, val] of Object.entries(race.bonus)) {
    baseStats[key] += val;
  }

  // apply background bonuses
  for (const [key, val] of Object.entries(background.bonus)) {
    baseStats[key] += val;
  }

  const player = {
    name: "SinNombre",
    sex,
    age,
    race: race.name,
    background: background.name,
    description: `${race.description} ${background.description}`,
    attributes: baseStats,
  };

  console.log("=== New Player ===");
  console.table(player.attributes);
  console.log(`${player.name}, ${sex}, ${age} años`);
  console.log(`${player.race} - ${player.background}`);
  console.log(player.description);

  const pollinaionURL = "https://pollinations.ai/p/"

  // AI image prompt
  const prompt = `
  Portrait of a ${sex} ${race.name.toLowerCase()} aged around ${age},
  background: ${background.name.toLowerCase()}.
  A lowlife tavern-dweller in the imperial capital, with a tired face, 
  cheap clothes stained with ale, dark fantasy atmosphere, candlelight, 
  smoky tavern, expression of weariness and irony.
  --style gritty, cinematic, fantasy realism.
  `;

  console.log("\n--- Image Prompt ---");
  console.log(prompt);

  return player;
};
//createPlayer();