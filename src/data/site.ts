export const site = {
  name: 'Foodtruck Festival Koewacht',
  tagline: 'Eten. Muziek. Samenzijn.',
  description:
    'Het jaarlijkse foodtruck festival in Koewacht: straatvoedsel van de beste trucks, live muziek en een dorp vol sfeer.',
  // Zaterdag 26 juni 2027, 13:00 - 22:00 (bron: sponsorplan)
  date: '2027-06-26T13:00:00+02:00',
  dateLabel: 'Zaterdag 26 juni 2027',
  location: 'Kerkplein, Koewacht',
  mapQuery: 'Kerkplein, Koewacht',
  facebook: 'https://www.facebook.com/profile.php?id=61575292423416',
  // Contactadres uit het sponsorvoorstel van de stichting
  email: 'foodtruckfestivalkoewacht@gmail.com',
  whatsapp: '32478623174',
};

// Foto per truck: zet bestanden in /public/trucks/ en vul `img` in (bv. '/trucks/burgers.jpg')
export const trucks = [
  { name: 'Smashed Burgers', type: 'Burgers', color: '#ff5a1f', img: '' },
  { name: 'Taco Loco', type: 'Mexicaans', color: '#ffc933', img: '' },
  { name: 'Pizza Fuoco', type: 'Houtovenpizza', color: '#ff2e83', img: '' },
  { name: 'Frietkot Deluxe', type: 'Friet & sauzen', color: '#3ddc97', img: '' },
  { name: 'Sweet Wheels', type: 'Wafels & ijs', color: '#7c5cff', img: '' },
  { name: 'Smoke & Grill', type: 'BBQ', color: '#ff8a3d', img: '' },
  { name: 'Bao Bao', type: 'Aziatisch', color: '#29b6f6', img: '' },
  { name: 'Cocktail Cart', type: 'Dranken', color: '#ff5c8a', img: '' },
];

// Vervang `src` door een echte foto in /public/gallery/ (bv. '/gallery/foto1.jpg')
const colors = ['#ff5a1f', '#ff2e83', '#7c5cff', '#ffc933', '#3ddc97', '#29b6f6'];
export const gallery = Array.from({ length: 11 }, (_, i) => ({
  title: '',
  src: `/gallery/foto-${String(i + 1).padStart(2, '0')}.jpg`,
  color: colors[i % colors.length],
}));

// TODO: echte bands invullen
export const bands = [
  { name: 'Band volgt', time: '17:00', genre: 'Hoofdpodium' },
  { name: 'Band volgt', time: '19:00', genre: 'Hoofdpodium' },
  { name: 'DJ volgt', time: '20:00', genre: 'Afterparty' },
];

export const program = [
  { time: '13:00', title: 'Poorten open', text: 'Alle foodtrucks starten met serveren.' },
  { time: '14:00', title: 'Familiemiddag', text: 'Springkasteel, grime en kinderanimatie.' },
  { time: '17:00', title: 'Live band', text: 'Covers en feelgood-hits op het hoofdpodium.' },
  { time: '20:00', title: 'DJ-set', text: 'De avond wordt een feest onder de lichtjes.' },
  { time: '22:00', title: 'Einde', text: 'Veilig naar huis, tot volgend jaar!' },
];

// Bron: sponsorvoorstel 2027
export const sponsorTiers = [
  { name: 'Basis sponsor', price: '€ 50', perks: ['Vermelding op de officiële website'] },
  { name: 'Standaard sponsor', price: '€ 100', perks: ['Vermelding op Instagram, Facebook en website', 'Poster speciaal ontworpen voor het festival'] },
  { name: 'Premium sponsor', price: '€ 150', perks: ['Vermelding op Instagram, Facebook en website', 'Unieke festivalposter', 'Bedrijfslogo op de achterkant van het vrijwilligersshirt'] },
  { name: 'Hoofdsponsor', price: 'vanaf € 750', perks: ['Extra grote vermelding op alle kanalen', 'Groot logo op de festivalposter', 'Extra groot logo op het vrijwilligersshirt', 'Uitgelicht als hoofdsponsor in alle communicatie'] },
];

// Voeg sponsors toe zodra bevestigd: logo in /public/sponsors/ (bv. '/sponsors/bakkerij.png')
export const sponsors: { name: string; tier: 'hoofd' | 'premium' | 'standaard' | 'basis'; logo: string; url?: string }[] = [];
