import { useEffect, useRef, useState } from "react";
import { siteContent } from "./data/siteContent.js";
import FloatingHearts from "./components/FloatingHearts.jsx";
import MusicControl from "./components/MusicControl.jsx";
import OpeningGate from "./components/OpeningGate.jsx";
import MemoryVault from "./components/MemoryVault.jsx";
import PromiseGarden from "./components/PromiseGarden.jsx";
import ResponseForm from "./components/ResponseForm.jsx";
import PrivateReplies from "./pages/PrivateReplies.jsx";
import { ArrowIcon, HeartIcon } from "./components/Icons.jsx";

function Website() {
  const [opened, setOpened] = useState(() => sessionStorage.getItem("still-us-opened-v2") === "yes");
  const musicControlRef = useRef(null);

  useEffect(() => {
    if (!opened) return;
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [opened]);

  function openSite() {
    sessionStorage.setItem("still-us-opened-v2", "yes");
    setOpened(true);
  }

  return (
    <>
      <MusicControl ref={musicControlRef} hidden={!opened} />

      {!opened ? (
        <OpeningGate
          herName={siteContent.herName}
          sitePassword={import.meta.env.VITE_SITE_PASSWORD || siteContent.sitePassword}
          onMusicStart={() => musicControlRef.current?.play()}
          onOpen={openSite}
        />
      ) : (
        <div className="site-shell">
          <FloatingHearts />

      <header className="hero" id="top">
        <nav className="nav">
          <a href="#top" className="brand"><HeartIcon filled /> Still Us</a>
          <div className="nav-links">
            <a href="#letter">My words</a>
            <a href="#promises">Promises</a>
            <a href="#response">Your answer</a>
          </div>
        </nav>

        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <span className="hero-eyebrow">{siteContent.eyebrow}</span>
          <h1>{siteContent.title}</h1>
          <p>{siteContent.subtitle}</p>
          <a href="#letter" className="primary-button">
            Read what I could not say <ArrowIcon />
          </a>
        </div>

        <div className="hero-note">
          <span>For</span>
          <strong>{siteContent.herName}</strong>
          <i>Kuchu puchu maaf kardo na muzhe</i>
        </div>
      </header>

      <main>
        <section className="section letter-section" id="letter">
          <div className="letter-card-large reveal">
            <div className="letter-stamp">♡</div>
            <span className="micro-label">A LETTER I MEAN</span>
            <h2>Before You Read My Baby Girl....</h2>
            {siteContent.letter.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="signature">
              <span>With care,</span>
              <strong>{siteContent.yourName}</strong>
            </div>
          </div>
        </section>

        <MemoryVault memories={siteContent.memories} />

        <section className="section reasons-section">
          <div className="section-heading reveal">
            <span>Not because you are perfect</span>
            <h2>Because you are you</h2>
            <p>These are a few things I never want familiarity to make me take for granted.</p>
          </div>
          <div className="reasons-grid">
            {siteContent.reasons.map((reason) => (
              <article className="reason-card reveal" key={reason.title}>
                <span className="reason-icon">{reason.icon}</span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </section>

        <PromiseGarden promises={siteContent.promises} />

        <section className="section pause-section">
          <div className="pause-card reveal">
            <span className="large-heart">♡</span>
            <p>{siteContent.closing}</p>
          </div>
        </section>

        <ResponseForm />
      </main>

      <footer>
        <HeartIcon filled />
        <span>Made privately for {siteContent.herName} · {new Date().getFullYear()}</span>
        <a href="/private-replies" aria-label="Private replies">·</a>
      </footer>
        </div>
      )}
    </>
  );
}

export default function App() {
  return window.location.pathname === "/private-replies" ? <PrivateReplies /> : <Website />;
}
