
import { Museum, Translation, Language } from './types';

export const MUSEUMS: Museum[] = [
  {
    id: 'louvre',
    name: 'Musée du Louvre',
    location: 'Paris, France',
    description: 'The world\'s largest art museum and a historic monument in Paris. It houses a vast collection from Egyptian antiquities to the Renaissance.',
    coverImage: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?q=80&w=1200',
    masterpieces: [
      {
        id: 'mona-lisa',
        title: 'Mona Lisa',
        artist: 'Leonardo da Vinci',
        year: 'c. 1503–1506',
        description: 'The most famous, most visited, and most written about work of art in the world.',
        imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1000'
      },
      {
        id: 'winged-victory',
        title: 'Winged Victory of Samothrace',
        artist: 'Unknown',
        year: 'c. 190 BC',
        description: 'A masterpiece of Hellenistic Greek sculpture.',
        imageUrl: 'https://images.unsplash.com/photo-1601833552086-66f68853c061?q=80&w=1000'
      }
    ]
  },
  {
    id: 'british-museum',
    name: 'The British Museum',
    location: 'London, United Kingdom',
    description: 'A public institution dedicated to human history, art and culture, holding one of the world\'s largest permanent collections.',
    coverImage: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1200',
    masterpieces: [
      {
        id: 'rosetta-stone',
        title: 'Rosetta Stone',
        artist: 'Unknown',
        year: '196 BC',
        description: 'The key to deciphering Egyptian hieroglyphs.',
        imageUrl: 'https://images.unsplash.com/photo-1608688461427-0f81d830b1b1?q=80&w=1000'
      },
      {
        id: 'elgin-marbles',
        title: 'Parthenon Sculptures',
        artist: 'Phidias',
        year: '447–432 BC',
        description: 'A collection of Classical Greek marble sculptures made under the supervision of the architect and sculptor Phidias.',
        imageUrl: 'https://images.unsplash.com/photo-1550543591-62776c1f1ec7?q=80&w=1000'
      }
    ]
  },
  {
    id: 'met-museum',
    name: 'Metropolitan Museum of Art',
    location: 'New York City, USA',
    description: 'Colloquially "the Met", it is the largest art museum in the Americas.',
    coverImage: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=1200',
    masterpieces: [
      {
        id: 'washington-crossing',
        title: 'Washington Crossing the Delaware',
        artist: 'Emanuel Leutze',
        year: '1851',
        description: 'An iconic oil-on-canvas painting commemorating George Washington\'s attack on the Hessians.',
        imageUrl: 'https://images.unsplash.com/photo-1518998053574-53f0201f97ea?q=80&w=1000'
      },
      {
        id: 'madame-x',
        title: 'Portrait of Madame X',
        artist: 'John Singer Sargent',
        year: '1884',
        description: 'A socialite portrait that caused a scandal for its suggestive nature at the time.',
        imageUrl: 'https://images.unsplash.com/photo-1578321273245-530af665e771?q=80&w=1000'
      }
    ]
  },
  {
    id: 'vatican-museums',
    name: 'Vatican Museums',
    location: 'Vatican City',
    description: 'The public art and sculpture museums in the Vatican City. They display works from the immense collection amassed by the Catholic Church.',
    coverImage: 'https://images.unsplash.com/photo-1525874684015-58379d421a52?q=80&w=1200',
    masterpieces: [
      {
        id: 'school-of-athens',
        title: 'The School of Athens',
        artist: 'Raphael',
        year: '1509–1511',
        description: 'One of the most famous frescoes by the Italian Renaissance artist Raphael.',
        imageUrl: 'https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?q=80&w=1000'
      },
      {
        id: 'laocoon',
        title: 'Laocoön and His Sons',
        artist: 'Unknown',
        year: 'c. 40–30 BC',
        description: 'One of the most famous ancient sculptures ever discovered.',
        imageUrl: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=1000'
      }
    ]
  },
  {
    id: 'state-hermitage',
    name: 'The State Hermitage Museum',
    location: 'Saint Petersburg, Russia',
    description: 'The second-largest art museum in the world, founded in 1764 by Empress Catherine the Great.',
    coverImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200',
    masterpieces: [
      {
        id: 'return-prodigal',
        title: 'The Return of the Prodigal Son',
        artist: 'Rembrandt',
        year: 'c. 1669',
        description: 'One of the master\'s final works.',
        imageUrl: 'https://images.unsplash.com/photo-1576014131693-0144911ce4a1?q=80&w=1000'
      },
      {
        id: 'dance-matisse',
        title: 'The Dance',
        artist: 'Henri Matisse',
        year: '1910',
        description: 'A pivotal moment in Matisse\'s career and in the development of modern painting.',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1000'
      }
    ]
  },
  {
    id: 'uffizi-gallery',
    name: 'Uffizi Gallery',
    location: 'Florence, Italy',
    description: 'One of the most prominent and most visited Italian art museums, located in the historic center of Florence.',
    coverImage: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=1200',
    masterpieces: [
      {
        id: 'birth-of-venus',
        title: 'The Birth of Venus',
        artist: 'Sandro Botticelli',
        year: 'c. 1485',
        description: 'A landmark painting of the Italian Renaissance.',
        imageUrl: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=1000'
      },
      {
        id: 'primavera',
        title: 'Primavera',
        artist: 'Sandro Botticelli',
        year: 'c. 1482',
        description: 'One of the most written about, and most controversial paintings in the world.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1000'
      }
    ]
  },
  {
    id: 'museo-del-prado',
    name: 'Museo del Prado',
    location: 'Madrid, Spain',
    description: 'The main Spanish national art museum, widely considered to have one of the world\'s finest collections of European art.',
    coverImage: 'https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?q=80&w=1200',
    masterpieces: [
      {
        id: 'las-meninas',
        title: 'Las Meninas',
        artist: 'Diego Velázquez',
        year: '1656',
        description: 'One of the most analyzed works in Western painting.',
        imageUrl: 'https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=1000'
      },
      {
        id: 'garden-delights',
        title: 'The Garden of Earthly Delights',
        artist: 'Hieronymus Bosch',
        year: 'c. 1490–1510',
        description: 'A triptych painting on oak panel.',
        imageUrl: 'https://images.unsplash.com/photo-1578321273245-530af665e771?q=80&w=1000'
      }
    ]
  },
  {
    id: 'rijksmuseum',
    name: 'Rijksmuseum',
    location: 'Amsterdam, Netherlands',
    description: 'The national museum of the Netherlands dedicated to Dutch arts and history.',
    coverImage: 'https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=1200',
    masterpieces: [
      {
        id: 'night-watch',
        title: 'The Night Watch',
        artist: 'Rembrandt',
        year: '1642',
        description: 'Rembrandt\'s largest and most famous canvas.',
        imageUrl: 'https://images.unsplash.com/photo-1577083226274-1378df3158fc?q=80&w=1000'
      },
      {
        id: 'milkmaid',
        title: 'The Milkmaid',
        artist: 'Johannes Vermeer',
        year: 'c. 1658',
        description: 'An oil-on-canvas painting of a domestic kitchen maid.',
        imageUrl: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe1?q=80&w=1000'
      }
    ]
  },
  {
    id: 'national-gallery',
    name: 'The National Gallery',
    location: 'London, United Kingdom',
    description: 'An art museum in Trafalgar Square, housing a collection of over 2,300 paintings dating from the mid-13th century to 1900.',
    coverImage: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1200',
    masterpieces: [
      {
        id: 'sunflowers',
        title: 'Sunflowers',
        artist: 'Vincent van Gogh',
        year: '1888',
        description: 'A series of still life paintings of sunflowers.',
        imageUrl: 'https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=1000'
      },
      {
        id: 'fighting-temeraire',
        title: 'The Fighting Temeraire',
        artist: 'J. M. W. Turner',
        year: '1839',
        description: 'Voted as the nation\'s favorite painting in a 2005 poll organized by BBC Radio 4.',
        imageUrl: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=1000'
      }
    ]
  },
  {
    id: 'tokyo-national',
    name: 'Tokyo National Museum',
    location: 'Tokyo, Japan',
    description: 'The oldest and largest of Japan\'s national art museums and one of the largest art museums in the world.',
    coverImage: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=1200',
    masterpieces: [
      {
        id: 'kanagawa-wave',
        title: 'The Great Wave off Kanagawa',
        artist: 'Hokusai',
        year: 'c. 1831',
        description: 'One of the most recognizable works of Japanese art in the world.',
        imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1000'
      },
      {
        id: 'shaka-nyorai',
        title: 'Shaka Nyorai',
        artist: 'Unknown',
        year: 'Heian period',
        description: 'A national treasure of Japan, depicting the historical Buddha.',
        imageUrl: 'https://images.unsplash.com/photo-1542931287-023b922fa89b?q=80&w=1000'
      }
    ]
  }
];

export const TRANSLATIONS: Record<Language, Translation> = {
  en: {
    title: 'Museums Explorer',
    subtitle: 'A global journey through the bastions of human civilization.',
    museums: 'The Big Four',
    masterpieces: 'Masterpieces',
    explore: 'Explore Collection',
    details: 'View Details',
    editWithAI: 'AI Masterpiece Enhancer',
    aiPromptPlaceholder: 'e.g., "Add a golden sunset glow" or "Make it look like a pencil sketch"',
    generate: 'Transform Artwork',
    back: 'Back to Explorer',
    designBy: 'Design: DaKES Institute',
    author: 'Author: Fred Y. Ye (叶鹰)'
  },
  zh: {
    title: '博物馆探索',
    subtitle: '一场穿越人类文明堡垒的全球之旅。',
    museums: '世界四大馆',
    masterpieces: '镇馆之宝',
    explore: '探索馆藏',
    details: '查看详情',
    editWithAI: 'AI 艺术增强',
    aiPromptPlaceholder: '例如：“添加金色的夕阳余晖”或“使其看起来像铅笔素描”',
    generate: '转换艺术品',
    back: '返回探索',
    designBy: '设计：DaKES Institute',
    author: '作者：Fred Y. Ye (叶鹰)'
  }
};
