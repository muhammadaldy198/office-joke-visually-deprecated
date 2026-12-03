import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My badge beeped red three times, security compared me with my 2019 photo, my manager vouched for me, and HR marked me visually deprecated.";

if (joke.length > 200 || joke.includes("\n")) {
  throw new Error("entry must be one line of at most 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(joke);
