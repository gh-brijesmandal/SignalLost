import morseCode from "../data/morseCode";

export function encoder(word: string): string {
  let encodedString = "";
  word.split("").forEach((letter) => {
    encodedString = encodedString + morseCode[letter] + " ";
  });
  return encodedString.trim();
}
