import { useRef } from "react";

export function useMorseAudio() {
  const audioContext = useRef<AudioContext | null>(null);

  function getCtx(): AudioContext {
    if (!audioContext.current) {
      audioContext.current = new AudioContext(); // another reason for me hating JS cuz why is const getting changed man, haha
    }
    return audioContext.current;
  }

  function sleep(ms: number) {
    return null;
  }
}
