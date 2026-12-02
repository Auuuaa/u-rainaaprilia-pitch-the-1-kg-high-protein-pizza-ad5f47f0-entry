// Pitch the 1 kg High-Protein Pizza — one line, written to /output/entry.txt.
// The pitch names real ingredients and amounts that add up to ~170 g protein
// in a whole kilo of pizza, and keeps it doable in an ordinary home oven.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "One kilo of pizza, 170 grams of protein, zero guilt: this is the pizza that " +
  "eats like a cheat meal and lifts like leg day. Mix 400g Greek yoghurt with " +
  "300g self-raising flour — no yeast, no waiting — roll it out, then load " +
  "250g mozzarella, 150g shredded chicken, tomato sauce and chilli flakes. " +
  "Twenty minutes in a home oven at 220°C and it comes out blistered, stretchy " +
  "and golden, a whole kilo on the tray, smelling like a pizzeria that counts " +
  "macros. The best part? The whole pizza is one " +
  "portion, so eat the lot — your gym bag will applaud.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(pitch);
