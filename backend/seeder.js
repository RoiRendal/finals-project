const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Species = require('./models/Species'); // Import your Model

// 1. Load Environment Variables
dotenv.config();

// 2. The Data (Combined from our previous steps)
const speciesData = [
  {
    id: 'lion',
    name: 'The Lion',
    scientificName: 'Panthera leo',
    navLabel: '🦁 The Lion',
    emoji: '🦁',
    imageName: 'lion', 
    imageCredit: 'By © Giles Laurent, gileslaurent.com, License CC BY-SA, CC BY-SA 4.0, https://commons.wikimedia.org/w/index.php?curid=151312926',
    content: [
      {
        type: 'intro',
        text: 'The lion (Panthera leo) is a large cat of the genus Panthera, currently ranging only in Sub-Saharan Africa and India. It is sexually dimorphic; adult male lions are larger than females and have a prominent mane. It is a social species, forming groups called prides.'
      },
      {
        type: 'stats',
        data: {
          "Conservation Status": "Vulnerable (IUCN Red List)",
          "Male Weight": "150 – 250 kg (330 – 550 lb)",
          "Female Weight": "120 – 182 kg (265 – 400 lb)",
          "Top Speed": "80 km/h (50 mph) in bursts",
          "Lifespan (Wild)": "10 – 14 years",
          "Bite Force": "1,000 PSI (Approx)"
        }
      },
      // --- ETYMOLOGY ---
      { type: 'header', text: 'Etymology' },
      {
        type: 'paragraph',
        text: 'The English word "lion" is derived via Anglo-Norman "liun" from Latin "leonem". The Hebrew word "lavi" may also be related. The generic name Panthera is traceable to the classical Latin word "panthēra".'
      },
      // --- DESCRIPTION ---
      { type: 'header', text: 'Description' },
      {
        type: 'paragraph',
        text: 'The lion is a muscular, broad-chested cat with a short, rounded head, round ears, and a hairy tuft at the tip of its tail. It is the second-largest living cat species after the tiger.'
      },
      { type: 'sub-header', text: 'The Mane' },
      {
        type: 'paragraph',
        text: 'The male lion\'s mane is the most recognisable feature of the species. It may have evolved around 320,000 years ago. It grows downwards and backwards, covering most of the head, neck, shoulders, and chest.'
      },
      {
        type: 'list',
        title: 'Purpose of the Mane',
        items: [
            'Signals fitness to females (darker manes = higher testosterone).',
            'Protects the neck during fights with other males.',
            'Makes the lion appear larger to intimidate rivals.'
        ]
      },
      { type: 'sub-header', text: 'White Lions' },
      {
        type: 'paragraph',
        text: 'The white lion is a rare morph with a genetic condition called leucism, caused by a double recessive allele. It is NOT albino; it has normal pigmentation in the eyes and skin.'
      },
      // --- BEHAVIOR ---
      { type: 'header', text: 'Behavior & Ecology' },
      {
        type: 'paragraph',
        text: 'Lions spend much of their time resting; they are inactive for about 20 hours per day. Activity peaks after dusk. They are the most social of all wild felids, living in prides.'
      },
      {
        type: 'list',
        title: 'Pride Structure',
        items: [
            'Related Females: The core of the pride.',
            'Cubs: Offspring of the females.',
            'Resident Males: usually a coalition of 2-4 males who defend the pride.'
        ]
      },
      {
        type: 'quote',
        text: 'Groups of female lions usually hunt together. Adult males often compete to keep or gain membership in the pride.',
        source: 'Wikipedia (2025)'
      },
      // --- HUNTING ---
      { type: 'header', text: 'Hunting & Diet' },
      {
        type: 'paragraph',
        text: 'The lion is a generalist hypercarnivore and an apex predator. They prefer grassy plains and savannahs where visibility is moderate.'
      },
      {
        type: 'stats',
        data: {
          "Primary Prey": "Wildebeest, Zebras, Buffalo",
          "Secondary Prey": "Warthogs, Gemsbok, Giraffe",
          "Success Rate": "17-30% when hunting alone"
        }
      },
      {
        type: 'paragraph',
        text: 'Lions are not known for stamina. They run quickly only in short bursts (up to 80 km/h) and must get close to their prey before attacking.'
      },
      // --- MAN EATING ---
      { type: 'header', text: 'Man-Eaters' },
      {
        type: 'warning',
        text: 'WARNING: GRAPHIC CONTENT DESCRIPTION'
      },
      {
        type: 'paragraph',
        text: 'While lions do not usually hunt humans, some male lions seem to seek them out. The most famous case is the "Tsavo Man-Eaters".'
      },
      {
        type: 'paragraph',
        text: 'In 1898, two lions terrorized workers building the Uganda Railway in Kenya. Over nine months, they killed 28 officially recorded workers. These lions were eventually killed by Lt. Col. John Henry Patterson.'
      },
      // --- CULTURAL ---
      { type: 'header', text: 'Cultural Significance' },
      {
        type: 'paragraph',
        text: 'The lion is one of the most widely recognised animal symbols in human culture. It has been extensively depicted in sculptures, paintings, national flags, and contemporary films.'
      },
      {
        type: 'list',
        title: 'Famous Lions',
        items: [
            'The Lion King (Simba, Mufasa)',
            'The Cowardly Lion (Wizard of Oz)',
            'Aslan (Chronicles of Narnia)',
            'Leo the Lion (MGM Studios Logo)'
        ]
      },
    ]
  },
  {
    id: 'tiger',
    name: 'The Tiger',
    scientificName: 'Panthera tigris',
    navLabel: '🐯 The Tiger',
    emoji: '🐯',
    imageName: 'tiger',
    imageCredit: 'By Charles James Sharp, CC BY-SA 4.0, https://commons.wikimedia.org/w/index.php?curid=88142663',
    content: [
      {
        type: 'intro',
        text: 'The tiger (Panthera tigris) is the largest living cat species and a member of the genus Panthera native to Asia. It has a powerful, muscular body with a large head and paws, a long tail and orange fur with black, mostly vertical stripes.'
      },
      {
        type: 'stats',
        data: {
          "Conservation Status": "Endangered (IUCN Red List)",
          "Population (Wild)": "Approx. 5,578 (2022 Estimate)",
          "Weight (Bengal)": "200 – 260 kg (Male)",
          "Top Speed": "56 km/h (35 mph)",
          "Bite Force": "1,050 PSI (Highest of all felids)",
          "Jump Height": "up to 10 m (33 ft) horizontally"
        }
      },
      
      // --- ETYMOLOGY ---
      { type: 'header', text: 'Etymology' },
      {
        type: 'paragraph',
        text: 'The name "tiger" derives from the Old English "tigras", which comes from the Latin "tigris". Since ancient times, the word has been suggested to originate from the Persian word for "arrow", referring to the animal\'s speed.'
      },

      // --- APPEARANCE ---
      { type: 'header', text: 'Appearance & Anatomy' },
      {
        type: 'paragraph',
        text: 'The tiger has a typical felid morphology but massive. It has the longest canines in the cat family, reaching up to 7.6 cm (3.0 in). Its skull is robust and similar to a lion\'s but typically has a more concave profile.'
      },
      { type: 'sub-header', text: 'The Stripes' },
      {
        type: 'paragraph',
        text: 'No two tigers have the same stripe pattern; it is as unique as a human fingerprint. The stripes are actually on the skin itself, not just the fur. If you shaved a tiger, it would still be striped!'
      },
      {
        type: 'quote',
        text: 'The stripes are advantageous for camouflage in vegetation with vertical patterns of light and shade, such as tall grass. Prey species like deer are often colour-blind and perceive the orange tiger as green.',
        source: 'Fourier Analysis Study (2018)'
      },

      // --- COLOR VARIATIONS ---
      { type: 'sub-header', text: 'Color Variations' },
      {
        type: 'paragraph',
        text: 'There are three main colour variants: the standard orange, the white tiger, and the golden tiger. The white tiger is NOT an albino; it is a genetic morph with "leucism".'
      },
      {
        type: 'warning',
        text: 'CONTROVERSY: WHITE TIGER BREEDING'
      },
      {
        type: 'paragraph',
        text: 'White tigers are virtually non-existent in the wild today (only 0.001% of wild tigers carry the gene). Almost all captive white tigers are results of severe inbreeding, often leading to health defects like crossed eyes and spinal deformities.'
      },

      // --- BEHAVIOR ---
      { type: 'header', text: 'Behavior & Ecology' },
      {
        type: 'paragraph',
        text: 'Unlike the social lion, the tiger is a solitary animal. They establish large home ranges that they mark with urine and scratch marks on trees. They are largely nocturnal or crepuscular (active at dawn/dusk).'
      },
      { type: 'sub-header', text: 'Swimming' },
      {
        type: 'paragraph',
        text: 'Tigers love water! They are powerful swimmers and have been recorded crossing rivers as wide as 8 km (5 miles). They often bathe in pools to cool off during the heat of the day.'
      },

      // --- HUNTING ---
      { type: 'header', text: 'Hunting & Diet' },
      {
        type: 'paragraph',
        text: 'The tiger is an ambush predator. It uses sight and hearing rather than smell to locate prey. It attacks from behind or the side, trying to knock the prey off balance before delivering a fatal bite to the throat.'
      },
      {
        type: 'list',
        title: 'Dietary Preferences',
        items: [
            'Sambar Deer & Manchurian Wapiti',
            'Wild Boar',
            'Gaur (Indian Bison)',
            'Occasionally: Leopards, Bears, and Crocodiles'
        ]
      },

      // --- MAN EATERS ---
      { type: 'header', text: 'Attacks on Humans' },
      {
        type: 'warning',
        text: 'DANGER: HIGH CONFLICT ZONES'
      },
      {
        type: 'paragraph',
        text: 'In the Sundarbans (mangrove forests of India/Bangladesh), tigers have historically seen humans as prey. Fishermen and honey collectors are often targets.'
      },
      {
        type: 'paragraph',
        text: 'The most infamous case is the "Champawat Tiger", a female tiger in the early 20th century responsible for an estimated 436 deaths in Nepal and India before being stopped by Jim Corbett. She was found to have broken teeth, preventing her from hunting natural prey.'
      },

      // --- CULTURE ---
      { type: 'header', text: 'Cultural Impact' },
      {
        type: 'paragraph',
        text: 'The tiger is the national animal of India, Bangladesh, Malaysia, and South Korea. In Chinese culture, the tiger is the "King of the Beasts" (a title usually given to the lion in the West) and the character for "King" (王) appears on its forehead.'
      },
      {
        type: 'list',
        title: 'Famous Tigers in Media',
        items: [
            'Shere Khan (The Jungle Book)',
            'Tigger (Winnie the Pooh)',
            'Tony the Tiger (Frosted Flakes)',
            'Richard Parker (Life of Pi)'
        ]
      }
    ]
  },
  {
    id: 'cheetah',
    name: 'The Cheetah',
    scientificName: 'Acinonyx jubatus',
    navLabel: '🐆 The Cheetah',
    emoji: '🐆',
    imageName: 'cheetah',
    imageCredit: 'By AfricanConservation - Own work, photo taken at Working with Wildlife, CC BY-SA 4.0, https://commons.wikimedia.org/w/index.php?curid=144450685',
    content: [
      {
        type: 'intro',
        text: 'The cheetah (Acinonyx jubatus) is a large cat native to Africa and central Iran. It is the fastest land animal, capable of running at 93 to 104 km/h (58 to 65 mph). Unlike other big cats, it has a slender body, deep chest, and semi-retractable claws.'
      },
      {
        type: 'stats',
        data: {
          "Conservation Status": "Vulnerable (IUCN)",
          "Population": "~6,517 (2021 Estimate)",
          "Top Speed": "93 – 104 km/h (Recorded)",
          "Acceleration": "0 to 97 km/h in 3 seconds",
          "Weight": "21 – 65 kg (46 – 143 lb)",
          "Stride Length": "7 m (23 ft) at full speed"
        }
      },

      // --- ETYMOLOGY ---
      { type: 'header', text: 'Etymology' },
      {
        type: 'paragraph',
        text: 'The name "cheetah" comes from the Hindustani word "chita" or "cī-tā", meaning "variegated", "adorned", or "painted". The scientific name *Acinonyx* means "immobile nails", referring to its unique claws.'
      },

      // --- ANATOMY FOR SPEED ---
      { type: 'header', text: 'Built for Speed' },
      {
        type: 'paragraph',
        text: 'Every part of the cheetah is specialized for speed. It has a light, streamlined body, long thin legs, and a flexible spine that acts like a spring.'
      },
      {
        type: 'list',
        title: 'Aerodynamic Adaptations',
        items: [
            'Semi-retractable claws: Work like running spikes for traction.',
            'Long Tail: Acts as a rudder for sharp turns at high speed.',
            'Large Nostrils & Lungs: Allow massive air intake during a chase.',
            'Tear Streaks: Black lines from eyes to mouth reduce glare from the sun.'
        ]
      },
      {
        type: 'quote',
        text: 'The cheetah can decelerate dramatically, slowing down from 58 km/h to 14 km/h in just three strides to follow the twists and turns of its prey.',
        source: 'Nature Journal (2013)'
      },

      // --- GENETICS & MORPHS ---
      { type: 'header', text: 'Genetics' },
      {
        type: 'paragraph',
        text: 'Cheetahs have unusually low genetic variability due to a population bottleneck that occurred 10,000 years ago. This makes them highly susceptible to disease and complicates breeding in captivity.'
      },
      { type: 'sub-header', text: 'The King Cheetah' },
      {
        type: 'paragraph',
        text: 'The "King Cheetah" is a rare mutation with cream-coloured fur and large, blotchy spots that merge into stripes on the back. It was once thought to be a separate species (*Acinonyx rex*) but is actually a recessive genetic trait.'
      },

      // --- BEHAVIOR ---
      { type: 'header', text: 'Behavior & Ecology' },
      {
        type: 'paragraph',
        text: 'Unlike lions and leopards, cheetahs are diurnal (active during the day). They hunt at dawn and dusk to avoid competition with larger predators like lions and hyenas, who often steal their kills.'
      },
      {
        type: 'sub-header', text: 'Social Structure' },
      {
        type: 'paragraph',
        text: 'Females are solitary (unless raising cubs). Males, however, are social! They form groups called "coalitions", usually consisting of brothers from the same litter, which they maintain for life.'
      },

      // --- HUNTING ---
      { type: 'header', text: 'Hunting Strategy' },
      {
        type: 'paragraph',
        text: 'Cheetahs rely on sight rather than smell. They stalk prey to within 60–100 meters before launching a high-speed chase. The average chase lasts only 37.9 seconds.'
      },
      {
        type: 'warning',
        text: 'MYTH BUSTER: OVERHEATING'
      },
      {
        type: 'paragraph',
        text: 'It was long believed that cheetahs abandon hunts because their brains overheat. New studies (2013) suggest they stop because they simply decide the prey has escaped or to recover energy, not necessarily due to thermal limits.'
      },

      // --- HISTORY WITH HUMANS ---
      { type: 'header', text: 'History with Humans' },
      {
        type: 'paragraph',
        text: 'The cheetah shows little aggression toward humans and can be tamed easily. Ancient Egyptians kept them as pets.'
      },
      {
        type: 'paragraph',
        text: 'In India and the Arabian Peninsula, they were known as "Hunting Leopards" and were trained by royalty to hunt antelopes. The Mughal emperor Akbar the Great (16th century) reportedly owned 1,000 cheetahs.'
      },
      {
        type: 'stats',
        data: {
          "Historical Range": "Africa, Middle East, India",
          "Current Range": "Fragmented Africa, Central Iran",
          "Extinct In": "India (Wild population declared extinct in 1952)"
        }
      }
    ]
  },
  {
    id: 'jaguar',
    name: 'The Jaguar',
    scientificName: 'Panthera onca',
    navLabel: '🐆 The Jaguar',
    emoji: '🐆',
    imageName: 'jaguar',
    imageCredit: 'By USFWS - U.S. Fish and Wildlife Service Digital Library System, Public Domain, https://commons.wikimedia.org/w/index.php?curid=314152',
    content: [
      {
        type: 'intro',
        text: 'The jaguar (Panthera onca) is the largest cat species in the Americas and the third-largest in the world. It is a compact, muscular swimmer known for its beautiful coat of rosettes and immense strength.'
      },
      {
        type: 'stats',
        data: {
          "Conservation Status": "Near Threatened (IUCN)",
          "Weight": "56 – 96 kg (up to 158 kg recorded)",
          "Bite Force": "2000 PSI (Strongest of all cats relative to size)",
          "Range": "Mexico to Argentina (rarely USA)",
          "Diet": "85+ species including Caimans & Turtles"
        }
      },

      // --- ETYMOLOGY ---
      { type: 'header', text: 'Etymology' },
      {
        type: 'paragraph',
        text: 'The word "jaguar" comes from the Tupi-Guarani word "yaguara", which translates to "wild beast that overcomes its prey at a bound".'
      },

      // --- APPEARANCE ---
      { type: 'header', text: 'Appearance & Anatomy' },
      {
        type: 'paragraph',
        text: 'Jaguars are often confused with leopards, but they are stockier, more muscular, and have a shorter tail. The key difference is in the spots: Jaguar "rosettes" have smaller spots *inside* the rings, whereas leopards do not.'
      },
      {
        type: 'sub-header',
        text: 'The "Black Panther"'
      },
      {
        type: 'paragraph',
        text: 'Melanism (black coat) is more common in jaguars than other cats (about 6% of the population). They are popularly called "black panthers". However, they are not a separate species, and if you look closely in the sunlight, you can still see their spots!'
      },

      // --- HUNTING ---
      { type: 'header', text: 'Hunting: The Skull Crusher' },
      {
        type: 'warning',
        text: 'UNIQUE KILLING METHOD'
      },
      {
        type: 'paragraph',
        text: 'While most big cats kill by suffocating prey with a throat bite, the jaguar employs a unique method: it bites directly through the skull between the ears to deliver a fatal blow to the brain.'
      },
      {
        type: 'quote',
        text: 'The jaguar\'s powerful bite allows it to pierce the carapaces of turtles and tortoises, and the thick skin of caimans.',
        source: 'Wikipedia (2025)'
      },
      {
        type: 'paragraph',
        text: 'They are also excellent swimmers. Unlike most cats who avoid water, jaguars will dive into rivers to hunt fish or attack anacondas.'
      },

      // --- ECOLOGY ---
      { type: 'header', text: 'Behavior & Habitat' },
      {
        type: 'paragraph',
        text: 'The jaguar is a solitary, stalk-and-ambush predator. It is a "keystone species", meaning it plays a critical role in stabilizing ecosystems by regulating prey populations.'
      },
      {
        type: 'paragraph',
        text: 'Historically, their range extended into the Southwestern United States (Arizona, New Mexico, Texas). The last female in the US was shot in 1963, but male jaguars (like the famous "El Jefe") are occasionally spotted crossing the border from Mexico.'
      },

      // --- CULTURE ---
      { type: 'header', text: 'Cultural Significance' },
      {
        type: 'paragraph',
        text: 'In pre-Columbian Americas, the jaguar was a symbol of power and strength.'
      },
      {
        type: 'list',
        title: 'Ancient Civilizations',
        items: [
            'Aztec: The "Jaguar Warriors" were an elite military class who wore jaguar skins.',
            'Maya: The jaguar was associated with the underworld and the night sun.',
            'Moche (Peru): Often depicted the jaguar as a symbol of power in their ceramics.'
        ]
      }
    ]
  }
];

// 3. The Import Function
const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🔥 MongoDB Connected...");

    // Clear existing data to avoid duplicates
    await Species.deleteMany();
    console.log("🧹 Existing data cleared.");

    // Insert new data
    await Species.insertMany(speciesData);
    console.log("✅ Data successfully imported!");

    process.exit();
  } catch (error) {
    console.error("❌ Error with data import:", error);
    process.exit(1);
  }
};

// 4. Run it
importData();
