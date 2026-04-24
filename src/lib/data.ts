export type FamilyMember = {
  name: string;
  role: string;
  avatarSeed: string;
};

export type CalendarEvent = {
  date: Date;
  title: string;
  description: string;
};

export type JournalEntry = {
  id: number;
  title: string;
  author: string;
  date: string;
  content: string;
  imageSeed: string;
};

export const familyMembers: FamilyMember[] = [
  { name: 'Jean', role: 'Grand-père', avatarSeed: '1' },
  { name: 'Marie', role: 'Grand-mère', avatarSeed: '2' },
  { name: 'Thomas', role: 'Père', avatarSeed: '3' },
  { name: 'Sophie', role: 'Mère', avatarSeed: '4' },
  { name: 'Léa', role: 'Fille', avatarSeed: '5' },
  { name: 'Hugo', role: 'Fils', avatarSeed: '6' },
];

export const calendarEvents: CalendarEvent[] = [
  {
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 15),
    title: 'Anniversaire de Sophie',
    description: "N'oubliez pas de souhaiter un joyeux anniversaire à maman !",
  },
  {
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 22),
    title: 'Dîner de famille',
    description: 'Dîner chez les grands-parents à 19h.',
  },
  {
    date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5),
    title: 'Début des vacances',
    description: 'Départ pour la Bretagne !',
  },
  {
    date: new Date(new Date().getFullYear(), new Date().getMonth() - 1, 10),
    title: 'Rentrée scolaire',
    description: 'Préparer les cartables de Léa et Hugo.',
  },
];

export const journalEntries: JournalEntry[] = [
  {
    id: 1,
    title: 'Notre week-end à la campagne',
    author: 'Thomas',
    date: 'Il y a 2 jours',
    content:
      "Ce week-end, nous nous sommes évadés à la campagne. L'air frais, les paysages verdoyants et le calme nous ont fait un bien fou. Les enfants ont adoré courir dans les champs et nous avons fait de belles balades en forêt. Un vrai moment de déconnexion et de bonheur simple en famille.",
    imageSeed: 'journal1',
  },
  {
    id: 2,
    title: "L'atelier pâtisserie de Papi Jean",
    author: 'Léa',
    date: 'La semaine dernière',
    content:
      "Papi Jean nous a appris à faire sa fameuse tarte aux pommes. C'était super de mettre les mains à la pâte avec lui. Hugo a renversé de la farine partout, on a bien rigolé. Et surtout, la tarte était délicieuse ! J'espère qu'on en refera bientôt.",
    imageSeed: 'journal2',
  },
  {
    id: 3,
    title: 'Le premier match de foot de Hugo',
    author: 'Sophie',
    date: 'Il y a 3 semaines',
    content:
      "Aujourd'hui, c'était le premier match de foot de Hugo. Il était si fier de porter son maillot. Même s'ils n'ont pas gagné, il s'est amusé comme un fou et a marqué un but ! Nous étions tous là pour l'encourager. Un souvenir précieux.",
    imageSeed: 'journal3',
  },
];
