export const speciesList = [
  {
    id: 'lion',
    name: 'The Lion',
    navLabel: '🦁 The Lion', // What shows on the sidebar
    emoji: '🦁',
    // The "content" array allows you to structure the page like a real wiki article
    content: [
      {
        type: 'intro',
        text: 'The lion (Panthera leo) is a large cat of the genus Panthera native to Africa and India.'
      },
      {
        type: 'stats', // A special block for that retro stats table
        data: {
          "Scientific Name": "Panthera leo",
          "Speed": "80 km/h",
          "Lifespan": "10-14 years",
          "Status": "Vulnerable"
        }
      },
      {
        type: 'header',
        text: 'Behavior and Ecology'
      },
      {
        type: 'paragraph',
        text: 'Lions spend much of their time resting; they are inactive for about 20 hours per day. Although lions can be active at any time, their activity generally peaks after dusk with a period of socializing, grooming, and defecating.'
      },
      {
        type: 'header',
        text: 'Hunting'
      },
      {
        type: 'paragraph',
        text: 'The lioness is the one who hunts for the pride. They work in teams to stalk and ambush prey.'
      },
      {
        type: 'list',
        title: 'Dietary Staples',
        items: ['Wildebeest', 'Zebras', 'Buffaloes', 'Warthogs']
      }
    ]
  },
  {
    id: 'tiger',
    name: 'The Tiger',
    navLabel: '🐯 The Tiger',
    emoji: '🐯',
    content: [
      {
        type: 'intro',
        text: 'The tiger is the largest living cat species and a member of the genus Panthera.'
      },
      {
        type: 'stats',
        data: {
          "Scientific Name": "Panthera tigris",
          "Speed": "65 km/h",
          "Lifespan": "8-10 years",
          "Status": "Endangered"
        }
      },
      {
        type: 'header',
        text: 'Stripes and Camouflage'
      },
      {
        type: 'paragraph',
        text: 'Every tiger has a unique pattern of stripes. No two tigers have the same markings!'
      }
    ]
  }
  // You can keep adding more objects here (Leopard, Jaguar, Snow Leopard) 
  // without touching any other file!
];
