import { useState } from "react";

export default function OpeningGate({ herName, sitePassword, onOpen, onMusicStart }) {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [opening, setOpening] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);

  function unlockSite(event) {
    event.preventDefault();

    if (password.trim() === sitePassword) {
      setError("");
      setUnlocked(true);
      return;
    }

    setError("That password did not open this page. Try again.");
    setShaking(true);
    window.setTimeout(() => setShaking(false), 450);
  }

  function openLetter() {
    onMusicStart?.();
    setOpening(true);
    window.setTimeout(onOpen, 850);
  }

  return (
    <div className={`opening-gate ${opening ? "is-opening" : ""}`}>
      <div className="opening-glow" />

      {!unlocked ? (
        <div className={`password-gate ${shaking ? "shake" : ""}`}>
          <div className="password-lock" aria-hidden="true">♡</div>
          <span className="micro-label">PRIVATE · ONLY FOR YOU</span>
          <h1>A little secret</h1>
          <p>Enter the password that belongs to our story.</p>

          <form className="password-form" onSubmit={unlockSite}>
            <label htmlFor="site-password">Password</label>
            <div className="password-field-wrap">
              <input
                id="site-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) setError("");
                }}
                placeholder="Enter our special password"
                autoComplete="off"
                autoFocus
                required
              />
              <button
                type="button"
                className="password-visibility"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <p className={`password-error ${error ? "visible" : ""}`} role="alert" aria-live="polite">
              {error || "Password is case-sensitive."}
            </p>

            <button className="primary-button unlock-button" type="submit">
              Unlock this page
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      ) : (
        <>
          <div className="gate-copy gate-copy-unlocked">
            <span className="micro-label">UNLOCKED · MADE WITH HONESTY</span>
            <h1>For {herName}</h1>
            <p>No pressure. No arguments. Just something I need you to know.</p>
          </div>

          <button className="envelope" type="button" onClick={openLetter} aria-label="Open the letter">
            <span className="envelope-back" />
            <span className="letter-card">still us?</span>
            <span className="envelope-front" />
            <span className="wax-seal">♡</span>
          </button>
          <button className="open-label" type="button" onClick={openLetter}>Open when you feel ready</button>
        </>
      )}
    </div>
  );
}
