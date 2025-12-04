// src/data/moreCats.js

export const speciesList = [
  {
    id: 'lion',
    name: 'The Lion',
    navLabel: '🦁 The Lion',
    emoji: '🦁',
    scientificName: 'Panthera leo',
    status: 'Vulnerable (IUCN)',
    range: 'Sub-Saharan Africa & India',
    content: [
      {
        type: 'intro',
        text: 'The lion (Panthera leo) is a large cat of the genus Panthera, currently ranging only in Sub-Saharan Africa and India. It has a muscular, broad-chested body; a short, rounded head; round ears; and a dark, hairy tuft at the tip of its tail. It is sexually dimorphic; adult male lions are larger than females and have a more prominent mane that usually obscures the ears and extends to the shoulders.'
      },
      {
        type: 'stats',
        data: {
          "Kingdom": "Animalia",
          "Class": "Mammalia",
          "Order": "Carnivora",
          "Family": "Felidae",
          "Genus": "Panthera",
          "Species": "P. leo",
          "Lifespan": "10-14 years (Wild)",
          "Max Speed": "80 km/h (Short Bursts)"
        }
      },
      {
        type: 'header',
        text: 'Etymology'
      },
      {
        type: 'paragraph',
        text: 'The English word "lion" is derived via Anglo-Norman "liun" from Latin "leōnem" (nominative: leō), which in turn was a borrowing from Ancient Greek "léōn". The generic name Panthera is traceable to the classical Latin word "panthēra" and the ancient Greek word "pánthēr".'
      },
      {
        type: 'header',
        text: 'Physical Description'
      },
      {
        type: 'paragraph',
        text: 'The lion is a muscular, broad-chested cat with a short, rounded head, a reduced neck, and round ears. The fur varies in colour from light buff to silvery grey, yellowish red, and dark brown. The tail of all lions ends in a dark, hairy tuft that sometimes conceals a hard "spine" or "spur".'
      },
      {
        type: 'image',
        src: 'lion_skeleton.gif',
        altEmoji: '🦴',
        caption: 'Fig 1. Skeletal structure of P. leo showing deep chest cavity.'
      },
      {
        type: 'paragraph',
        text: 'Among felids, the lion is second only to the tiger in size. The size and weight of adult lions vary across its range and habitats. Accounts of a few individuals that were larger than average exist from Africa and India.'
      },
      {
        type: 'list',
        title: 'Average Sizes (Male)',
        items: [
          'Head-body length: 184–208 cm',
          'Tail length: 82.5–93.5 cm',
          'Weight (Southern Africa): 186–225 kg',
          'Weight (East Africa): 174 kg'
        ]
      },
      {
        type: 'header',
        text: 'The Mane'
      },
      {
        type: 'paragraph',
        text: 'The male lion\'s mane is the most recognisable feature of the species. It may have evolved around 320,000–190,000 years ago. It grows downwards and backwards, covering most of the head, neck, shoulders, and chest.'
      },
      {
        type: 'quote',
        text: 'Males with darker manes appear to have greater reproductive success and are more likely to remain in a pride for longer.'
      },
      {
        type: 'paragraph',
        text: 'Cool ambient temperatures in European and North American zoos may result in a heavier mane. On average, Asiatic lions have sparser manes than African lions. The mane likely evolved to signal fitness to females and protect the neck during fights.'
      },
      {
        type: 'header',
        text: 'Color Variations: White Lions'
      },
      {
        type: 'paragraph',
        text: 'The white lion is a rare morph with a genetic condition called leucism, caused by a double recessive allele. It is not albino; it has normal pigmentation in the eyes and skin. White lions have occasionally been encountered in and around Kruger National Park and the adjacent Timbavati Private Game Reserve.'
      },
      {
        type: 'header',
        text: 'Behavior & Ecology'
      },
      {
        type: 'paragraph',
        text: 'Lions spend much of their time resting; they are inactive for about twenty hours per day. Although lions can be active at any time, their activity generally peaks after dusk with a period of socializing, grooming, and defecating.'
      },
      {
        type: 'image',
        src: 'sleeping_lions.jpg',
        altEmoji: '💤',
        caption: 'Fig 2. Lions resting. They sleep up to 20 hours a day.'
      },
      {
        type: 'header',
        text: 'Social Structure: The Pride'
      },
      {
        type: 'paragraph',
        text: 'The lion is the most social of all wild felid species, living in groups of related individuals with their offspring. Such a group is called a "pride". Groups of male lions are called "coalitions".'
      },
      {
        type: 'list',
        title: 'Pride Composition',
        items: [
          'Average size: 15 lions',
          'Core: Several related adult females',
          'Resident Males: Up to 4 males (coalition)',
          'Cubs: Offspring of both sexes'
        ]
      },
      {
        type: 'paragraph',
        text: 'Male lions are expelled from their maternal pride when they reach maturity. They then become nomads or form coalitions to take over other prides. Prides act as fission–fusion societies, meaning members split into subgroups but keep in contact with roars.'
      },
      {
        type: 'header',
        text: 'Hunting and Diet'
      },
      {
        type: 'paragraph',
        text: 'The lion is a generalist hypercarnivore and is considered to be both an apex and keystone predator. Its prey consists mainly of medium-sized to large ungulates.'
      },
      {
        type: 'list',
        title: 'Common Prey Items',
        items: [
          'Blue Wildebeest',
          'Plains Zebra',
          'African Buffalo',
          'Gemsbok',
          'Giraffe',
          'Common Warthog'
        ]
      },
      {
        type: 'paragraph',
        text: 'Lions typically hunt in groups. Lionesses do the majority of the hunting. They cooperate to stalk prey on the "wing" and then attack. Males usually assist only for large prey like buffalo or giraffe.'
      },
      {
        type: 'quote',
        text: 'A lioness has a bite force of approximately 1,600 Newtons at the canine tip.'
      },
      {
        type: 'header',
        text: 'Reproduction'
      },
      {
        type: 'paragraph',
        text: 'Most lionesses reproduce by the time they are four years of age. Lions do not mate at a specific time of year. The average gestation period is around 110 days. The female gives birth to a litter of between one and four cubs in a secluded den.'
      },
      {
        type: 'paragraph',
        text: 'Lion cubs are born blind. To avoid predators (like leopards and hyenas), the mother moves her cubs to a new den site several times a month. When a new male coalition takes over a pride, they often kill existing young cubs (infanticide) to bring the females back into heat.'
      },
      {
        type: 'header',
        text: 'Cultural Significance'
      },
      {
        type: 'paragraph',
        text: 'The lion is one of the most widely recognised animal symbols in human culture. It has been extensively depicted in sculptures and paintings, on national flags, and in contemporary films and literature. It is widely considered the "King of the Beasts".'
      },
      {
        type: 'list',
        title: 'Historical Appearances',
        items: [
          'Ancient Egypt: War deities Sekhmet and Maahes',
          'Mesopotamia: Symbol of kingship (Ishtar Gate)',
          'Ancient Greece: The Nemean Lion (slain by Heracles)',
          'Bible: The Lion of Judah',
          'Modern: Disney\'s The Lion King (1994)'
        ]
      }
    ]
  },
  {
    id: 'tiger',
    name: 'The Tiger',
    navLabel: '🐯 The Tiger',
    emoji: '🐯',
    scientificName: 'Panthera tigris',
    status: 'Endangered',
    range: 'Asia',
    content: [
      {
        type: 'intro',
        text: 'The tiger is the largest living cat species and a member of the genus Panthera. It is most recognisable for its dark vertical stripes on orange-brown fur with a lighter underside.'
      },
      {
        type: 'stats',
        data: {
          "Kingdom": "Animalia",
          "Genus": "Panthera",
          "Species": "P. tigris",
          "Max Weight": "300 kg (Amur Tiger)",
          "Status": "Endangered"
        }
      },
      {
        type: 'header',
        text: 'Characteristics'
      },
      {
        type: 'paragraph',
        text: 'Tigers are apex predators, primarily preying on ungulates such as deer and wild boar. They are territorial and generally solitary but social animals, requiring large contiguous areas of habitat.'
      },
      {
        type: 'quote',
        text: 'Every tiger has a unique pattern of stripes. No two tigers have the same markings!'
      }
    ]
  },
  {
    id: 'cougar',
    name: 'The Cougar',
    navLabel: '🦁 The Cougar',
    emoji: '🦁',
    scientificName: 'Puma concolor',
    status: 'Least Concern',
    range: 'The Americas',
    content: [
      {
        type: 'intro',
        text: 'The cougar (Puma concolor), also known as the puma, mountain lion, panther, or catamount, is a large cat native to the Americas.'
      },
      {
        type: 'stats',
        data: {
          "Kingdom": "Animalia",
          "Genus": "Puma",
          "Species": "P. concolor",
          "Jump Height": "5.5 meters",
          "Status": "Least Concern"
        }
      },
      {
        type: 'header',
        text: 'Range and Habitat'
      },
      {
        type: 'paragraph',
        text: 'Its range typically extends from the Canadian Yukon to the southern Andes in South America. It is the most widespread of any large wild terrestrial mammal in the Western Hemisphere.'
      }
    ]
  }
];
