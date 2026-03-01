export interface DifficultyConfig {
  signalSpeed: number; // animating speed for morse code dots and dashes
  timeLimit: number;
  staticIntensity: number;
  signalRepeats: number;
}

// planning on using level as a state
export function getDifficultyLevel(level: number): DifficultyConfig {
  const signalSpeed = Math.max(60, 140 - (level - 1) * 8); // returns the bigger number between two
  const timeLimit = Math.max(12, 30 - (level - 1) * 2);
  const staticIntensity = Math.min(0.5, (level - 1) * 0.04 + 0.0); // gives smallest and is capped at 0.5
  const signalRepeats: number = level <= 3 ? 2 : 1;

  // writing on variable so other programmers know what this data is for
  const difficultySettings = {
    signalSpeed,
    timeLimit,
    staticIntensity,
    signalRepeats,
  };

  return difficultySettings;
}
