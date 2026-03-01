import { create } from "zustand";
import { persist } from "zustland/middleware";

export interface GameState {
  status: "idle" | "playing" | "signaling" | "input" | "won" | "lost";
  currentWord: string;
  currentMorse: string;
  playerInput: string;
  level: number;
  score: number;
  lives: number;
  highScore: number;
  timeRemaining: number;
}

export interface GameActions {
  startGame: () => void;
  submitGuess: () => void;
  addLetter: (char: string) => void;
  deleteLetter: () => void;
  nextRound: (word: string, morse: string) => void;
  loseLife: () => void;
  tick: () => void;
}

type GameType = GameState & GameActions;

// state on render
const initialState: GameState = {
  status: "idle",
  currentWord: "",
  currentMorse: "",
  playerInput: "",
  level: 1,
  score: 0,
  lives: 3,
  highScore: 0,
  timeRemaining: 30,
};

// could write gameType as well cuz it doesnot matter
export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      // since the docs doesnot specify any type for set/ get just let it be any
      ...initialState,
      startGame: () =>
        set({
          ...initialState,
          highScore: get().highScore,
          status: "playing",
        }),

      nextRound: (word: string, morse: string) =>
        set({
          currentWord: word,
          currentMorse: morse,
          playerInput: "",
          status: "signaling",
        }),

      addLetter: (letter) =>
        set((state) => ({
          playerInput: state.playerInput + letter, // needs to render changes
        })),

      deleteLetter: () =>
        set((state) => ({
          playerInput: state.playerInput.slice(0, -1),
        })),

      submitGuess: () => {
        const { playerInput, currentWord, score, level, highScore } = get();
        const correct = playerInput.toUpperCase() === currentWord.toUpperCase();
        if (correct) {
          const newScore = score + level * 100;
          set({
            score: newScore,
            highScore: Math.max(newScore, highScore),
            status: "playing", // triggers next round in your component
          });
        } else {
          get().loseLife();
        }
      },

      loseLife: () => {
        const { lives } = get();
        if (lives - 1 <= 0) {
          set({ lives: 0, status: "lost" });
        } else {
          set((state) => ({ lives: state.lives - 1, status: "playing" }));
        }
      },

      tick: () =>
        set((state) => ({
          timeRemaining: state.timeRemaining - 1,
        })),
    }),
    {
      name: "game-state-storage", // name for storing in localStorage
      partialize: (state) => ({
        highScore: state.highScore,
      }),
    },
  ),
);
