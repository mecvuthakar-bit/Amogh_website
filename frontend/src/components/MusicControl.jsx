import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { MusicIcon } from "./Icons.jsx";

const MusicControl = forwardRef(function MusicControl({ hidden = false }, ref) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const playMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || unavailable) return false;

    try {
      await audio.play();
      setPlaying(true);
      return true;
    } catch {
      setPlaying(false);
      return false;
    }
  }, [unavailable]);

  useImperativeHandle(ref, () => ({
    play: playMusic,
  }), [playMusic]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const markPlaying = () => setPlaying(true);
    const markPaused = () => setPlaying(false);
    const markUnavailable = () => {
      setUnavailable(true);
      setPlaying(false);
    };

    audio.addEventListener("play", markPlaying);
    audio.addEventListener("pause", markPaused);
    audio.addEventListener("ended", markPaused);
    audio.addEventListener("error", markUnavailable);

    return () => {
      audio.removeEventListener("play", markPlaying);
      audio.removeEventListener("pause", markPaused);
      audio.removeEventListener("ended", markPaused);
      audio.removeEventListener("error", markUnavailable);
    };
  }, []);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio || unavailable) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    await playMusic();
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/our-song.mp3"
        loop
        preload="auto"
        aria-hidden="true"
      />
      <button
        type="button"
        className={`music-control ${hidden ? "is-hidden" : ""}`}
        onClick={toggleMusic}
        aria-label={playing ? "Pause romantic music" : "Play romantic music"}
        aria-hidden={hidden}
        tabIndex={hidden ? -1 : 0}
        title={unavailable ? "Song file could not be loaded" : "Romantic music"}
      >
        <MusicIcon playing={playing} />
        <span>{unavailable ? "Song unavailable" : playing ? "Pause music" : "Play music"}</span>
      </button>
    </>
  );
});

export default MusicControl;
