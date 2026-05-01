export interface Answer {
  text: string
  score: number
}

export interface Question {
  id: number
  text: string
  answers: Answer[]
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Le dimanche soir, tu ressens quoi ?",
    answers: [
      { text: "Rien de particulier, j'ai hâte de la semaine", score: 0 },
      { text: "Une légère appréhension, mais ça passe", score: 1 },
      { text: "Une boule au ventre qui gâche mon weekend", score: 2 },
      { text: "Une angoisse intense, je redoute chaque lundi", score: 3 },
    ],
  },
  {
    id: 2,
    text: "Quand ton téléphone sonne pour le boulot, tu réagis comment ?",
    answers: [
      { text: "Je réponds sereinement", score: 0 },
      { text: "Un peu de stress mais ça va", score: 1 },
      { text: "Je soupire et j'appréhende", score: 2 },
      { text: "Mon cœur s'emballe, je stresse immédiatement", score: 3 },
    ],
  },
  {
    id: 3,
    text: "Tu te souviens de la dernière fois que t'as vraiment rigolé au travail ?",
    answers: [
      { text: "Oui, c'était récemment", score: 0 },
      { text: "Il y a quelques semaines", score: 1 },
      { text: "J'ai du mal à m'en souvenir", score: 2 },
      { text: "Ça fait tellement longtemps que j'ai oublié", score: 3 },
    ],
  },
  {
    id: 4,
    text: "Le matin sous la douche, à quoi tu penses ?",
    answers: [
      { text: "À ma journée avec enthousiasme", score: 0 },
      { text: "À mes tâches du jour sans stress", score: 1 },
      { text: "Aux problèmes qui m'attendent", score: 2 },
      { text: "Je reste sous l'eau le plus longtemps possible pour retarder le moment", score: 3 },
    ],
  },
  {
    id: 5,
    text: "Quand ton manager te demande un effort supplémentaire, tu ressens quoi ?",
    answers: [
      { text: "De la motivation, j'aime les défis", score: 0 },
      { text: "Un peu de fatigue mais j'accepte", score: 1 },
      { text: "De la frustration et de la colère intérieure", score: 2 },
      { text: "Une envie de tout envoyer balader", score: 3 },
    ],
  },
  {
    id: 6,
    text: "Tes proches te disent que tu as changé ?",
    answers: [
      { text: "Non, je suis toujours le même", score: 0 },
      { text: "Parfois ils me trouvent un peu fatigué", score: 1 },
      { text: "Souvent, ils me disent que je suis irritable", score: 2 },
      { text: "Oui, ils s'inquiètent vraiment pour moi", score: 3 },
    ],
  },
  {
    id: 7,
    text: "Comment tu décribes ton énergie en ce moment ?",
    answers: [
      { text: "Une batterie toujours chargée", score: 0 },
      { text: "Une batterie qui se vide parfois", score: 1 },
      { text: "Une batterie qui tient plus la charge", score: 2 },
      { text: "Une batterie morte même après une nuit de sommeil", score: 3 },
    ],
  },
  {
    id: 8,
    text: "Quand tu prends des vacances, tu déconnectes vraiment ?",
    answers: [
      { text: "Totalement, le boulot n'existe plus", score: 0 },
      { text: "Globalement oui, avec quelques checks", score: 1 },
      { text: "J'essaie mais je consulte mes mails régulièrement", score: 2 },
      { text: "Je ne déconnecte jamais vraiment, même en vacances", score: 3 },
    ],
  },
  {
    id: 9,
    text: "Tu as encore des projets ou des rêves professionnels ?",
    answers: [
      { text: "Oui plein, je suis ambitieux", score: 0 },
      { text: "Quelques-uns, je reste motivé", score: 1 },
      { text: "J'ai du mal à me projeter", score: 2 },
      { text: "Je n'aspire plus à rien, juste survivre à la semaine", score: 3 },
    ],
  },
  {
    id: 10,
    text: "Physiquement, ton corps te parle comment en ce moment ?",
    answers: [
      { text: "Je me sens bien, en pleine forme", score: 0 },
      { text: "Quelques petites douleurs passagères", score: 1 },
      { text: "Maux de tête, tensions, fatigue chronique", score: 2 },
      { text: "Mon corps crie, douleurs partout, je m'effondre", score: 3 },
    ],
  },
  {
    id: 11,
    text: "Le soir après le travail, tu fais quoi ?",
    answers: [
      { text: "Je profite pleinement de ma soirée", score: 0 },
      { text: "Je me repose un peu puis je profite", score: 1 },
      { text: "Je suis tellement vidé que je ne fais rien", score: 2 },
      { text: "Je m'écroule et je rumine jusqu'au lendemain", score: 3 },
    ],
  },
  {
    id: 12,
    text: "Si tu pouvais tout quitter demain sans conséquences, tu le ferais ?",
    answers: [
      { text: "Non, j'aime ce que je fais", score: 0 },
      { text: "Peut-être, mais je resterais probablement", score: 1 },
      { text: "Oui sans hésiter une seconde", score: 2 },
      { text: "J'y pense tous les jours depuis des mois", score: 3 },
    ],
  },
]
