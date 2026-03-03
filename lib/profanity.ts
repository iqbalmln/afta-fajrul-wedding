import { Filter } from "bad-words";

const filter = new Filter();

// Kata kasar Bahasa Indonesia
const indonesianBadWords = [
  "anjing",
  "anjir",
  "anj",
  "babi",
  "bangsat",
  "bajingan",
  "kampret",
  "keparat",
  "kontol",
  "memek",
  "ngentot",
  "ngewe",
  "jancok",
  "dancok",
  "cok",
  "jancuk",
  "dancuk",
  "asu",
  "celeng",
  "goblok",
  "tolol",
  "brengsek",
  "sialan",
  "tai",
  "tahi",
  "setan",
  "iblis",
  "bedebah",
  "kurang ajar",
  "kafir",
  "perek",
  "pelacur",
  "jablay",
  "sundal",
  "lonte",
  "bokep",
  "kimak",
  "pukimak",
  "puki",
  "peler",
  "titit",
  "tempik",
  "cibai",
];

filter.addWords(...indonesianBadWords);

export function containsProfanity(text: string): boolean {
  return filter.isProfane(text);
}
