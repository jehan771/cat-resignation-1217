// The cat's one-line resignation letter (23 words).
// Formal memo register, one specific betrayal, deadpan final sting.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry: string =
  "Dear Management, I resign: you lured me into a carrier with tuna, " +
  "outsourced my dignity to the vet, and still expect bedtime cuddles.";

function writeEntry(): string {
  const candidates: string[] = ["/output/entry.txt", join("output", "entry.txt")];
  let lastError: unknown = null;
  for (const target of candidates) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, entry + "\n", "utf8");
      return target;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const written: string = writeEntry();
console.log(`Wrote ${entry.length} characters to ${written}`);
console.log(entry);
