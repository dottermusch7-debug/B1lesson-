import { useCallback, useEffect, useRef, useState } from "react";

export type AudioEngine = "studio" | "browser";

export interface DialoguePayloadTurn {
  speaker: string;
  text: string;
  voiceName?: string;
  style?: string;
}

export interface SpeakOptions {
  id: string;
  text?: string;
  voiceName?: string;
  style?: string;
  dialogue?: DialoguePayloadTurn[];
}

export interface AudioState {
  activeId: string | null;
  isLoading: boolean;
  isPlaying: boolean;
  progress: number; // 0..1
  duration: number;
  currentTime: number;
  error: string | null;
}

export function useGermanAudio(engine: AudioEngine, speed: number) {
  const [state, setState] = useState<AudioState>({
    activeId: null,
    isLoading: false,
    isPlaying: false,
    progress: 0,
    duration: 0,
    currentTime: 0,
    error: null,
  });

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const requestCounterRef = useRef(0);

  const stopAll = useCallback(() => {
    requestCounterRef.current += 1;
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
      audioElRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setState((prev) => ({
      ...prev,
      activeId: null,
      isLoading: false,
      isPlaying: false,
      progress: 0,
      currentTime: 0,
    }));
  }, []);

  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.playbackRate = speed;
    }
  }, [speed]);

  useEffect(() => {
    return () => {
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      blobCacheRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const playWithBrowserSpeech = useCallback(
    (opts: SpeakOptions, requestId: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          isPlaying: false,
          error: "Browser speech synthesis is not supported in this browser.",
        }));
        return;
      }

      const synth = window.speechSynthesis;
      synth.cancel();

      const lines =
        opts.dialogue && opts.dialogue.length > 0
          ? opts.dialogue.map((t) => t.text)
          : [opts.text || ""];

      const voices = synth.getVoices();
      const germanVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith("de-at")) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("de-de")) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("de"));

      let index = 0;

      const speakNext = () => {
        if (requestCounterRef.current !== requestId) return;
        if (index >= lines.length) {
          setState({
            activeId: null,
            isLoading: false,
            isPlaying: false,
            progress: 1,
            duration: 0,
            currentTime: 0,
            error: null,
          });
          return;
        }

        const utterance = new SpeechSynthesisUtterance(lines[index]);
        utterance.lang = germanVoice?.lang || "de-DE";
        if (germanVoice) utterance.voice = germanVoice;
        utterance.rate = speed;

        utterance.onend = () => {
          if (requestCounterRef.current !== requestId) return;
          index += 1;
          setState((prev) => ({
            ...prev,
            progress: index / lines.length,
          }));
          speakNext();
        };

        utterance.onerror = () => {
          if (requestCounterRef.current !== requestId) return;
          setState((prev) => ({
            ...prev,
            activeId: null,
            isLoading: false,
            isPlaying: false,
            error: "Device speech playback could not start.",
          }));
        };

        setState({
          activeId: opts.id,
          isLoading: false,
          isPlaying: true,
          progress: index / lines.length,
          duration: 0,
          currentTime: 0,
          error: null,
        });

        synth.speak(utterance);
      };

      speakNext();
    },
    [speed]
  );

  const play = useCallback(
    async (opts: SpeakOptions) => {
      // Toggle off if already playing the exact same item
      if (state.activeId === opts.id && state.isPlaying) {
        stopAll();
        return;
      }

      stopAll();
      const requestId = ++requestCounterRef.current;

      if (engine === "browser") {
        playWithBrowserSpeech(opts, requestId);
        return;
      }

      const cacheKey = JSON.stringify({
        text: opts.text,
        voiceName: opts.voiceName,
        style: opts.style,
        dialogue: opts.dialogue,
      });

      const playBlobUrl = (blobUrl: string) => {
        if (requestCounterRef.current !== requestId) return;
        const audio = new Audio(blobUrl);
        audio.playbackRate = speed;
        audioElRef.current = audio;

        audio.onloadedmetadata = () => {
          if (requestCounterRef.current !== requestId) return;
          setState((prev) => ({
            ...prev,
            duration: Number.isFinite(audio.duration) ? audio.duration : 0,
          }));
        };

        audio.ontimeupdate = () => {
          if (requestCounterRef.current !== requestId) return;
          const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 1;
          setState((prev) => ({
            ...prev,
            currentTime: audio.currentTime,
            duration: Number.isFinite(audio.duration) ? audio.duration : 0,
            progress: Math.min(1, audio.currentTime / dur),
          }));
        };

        audio.onended = () => {
          if (requestCounterRef.current !== requestId) return;
          setState({
            activeId: null,
            isLoading: false,
            isPlaying: false,
            progress: 1,
            duration: audio.duration || 0,
            currentTime: 0,
            error: null,
          });
          audioElRef.current = null;
        };

        audio.onerror = () => {
          if (requestCounterRef.current !== requestId) return;
          setState((prev) => ({
            ...prev,
            activeId: null,
            isLoading: false,
            isPlaying: false,
            error: "Audio playback failed.",
          }));
        };

        setState({
          activeId: opts.id,
          isLoading: false,
          isPlaying: true,
          progress: 0,
          duration: 0,
          currentTime: 0,
          error: null,
        });

        audio.play().catch((err) => {
          if (requestCounterRef.current !== requestId) return;
          setState((prev) => ({
            ...prev,
            activeId: null,
            isLoading: false,
            isPlaying: false,
            error: err instanceof Error ? err.message : "Could not play audio.",
          }));
        });
      };

      const cachedUrl = blobCacheRef.current.get(cacheKey);
      if (cachedUrl) {
        playBlobUrl(cachedUrl);
        return;
      }

      setState({
        activeId: opts.id,
        isLoading: true,
        isPlaying: false,
        progress: 0,
        duration: 0,
        currentTime: 0,
        error: null,
      });

      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: opts.text,
            voiceName: opts.voiceName,
            style: opts.style,
            dialogue: opts.dialogue,
          }),
        });

        if (requestCounterRef.current !== requestId) return;

        const data = await res.json();
        if (!res.ok) {
          setState({
            activeId: null,
            isLoading: false,
            isPlaying: false,
            progress: 0,
            duration: 0,
            currentTime: 0,
            error: data.error || "Studio Audio synthesis failed.",
          });
          return;
        }

        const binaryString = atob(data.audioBase64);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: data.mimeType || "audio/wav" });
        const blobUrl = URL.createObjectURL(blob);
        blobCacheRef.current.set(cacheKey, blobUrl);
        playBlobUrl(blobUrl);
      } catch (err: unknown) {
        if (requestCounterRef.current !== requestId) return;
        setState({
          activeId: null,
          isLoading: false,
          isPlaying: false,
          progress: 0,
          duration: 0,
          currentTime: 0,
          error:
            err instanceof Error
              ? err.message
              : "Network error reaching Studio Audio endpoint.",
        });
      }
    },
    [engine, playWithBrowserSpeech, speed, state.activeId, state.isPlaying, stopAll]
  );

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    play,
    stopAll,
    clearError,
  };
}
