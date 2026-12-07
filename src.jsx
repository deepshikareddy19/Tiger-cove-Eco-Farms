import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  MapPin,
  Volume2,
  VolumeX,
  Sunrise,
  Phone,
  Menu,
  X,
} from "lucide-react";
import { chapters } from "./chapters";
import { Chapter } from "./Chapter";
import Magnet from "./Magnet";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "./style.css";
gsap.registerPlugin(ScrollTrigger);
const map = "https://maps.app.goo.gl/oDacQwZUbhbbiLfx8?g_st=ic",
  insta = "https://www.instagram.com/tigercoveecofarms/";
function Sound() {
  const [audio, set] = useState(null);
  function toggle() {
    if (audio) {
      clearInterval(audio.timer);
      audio.ctx.close();
      set(null);
      return;
    }
    const ctx = new AudioContext();
    function sing() {
      let f = 1600 + Math.random() * 1200;
      for (let i = 0; i < 3; i++) {
        let t = ctx.currentTime + i * 0.24,
          o = ctx.createOscillator(),
          g = ctx.createGain();
        o.frequency.setValueAtTime(f, t);
        o.frequency.linearRampToValueAtTime(f + 550, t + 0.07);
        o.frequency.linearRampToValueAtTime(f - 260, t + 0.19);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.024, t + 0.04);
        g.gain.linearRampToValueAtTime(0, t + 0.18);
        o.connect(g).connect(ctx.destination);
        o.start(t);
        o.stop(t + 0.2);
      }
    }
    sing();
    set({ ctx, timer: setInterval(sing, 4300) });
  }
  return (
    <button
      className="sound"
      onClick={toggle}
      aria-pressed={!!audio}
      aria-label="Toggle birdsong"
    >
      {audio ? <Volume2 /> : <VolumeX />}
      <span>Sound {audio ? "on" : "off"}</span>
    </button>
  );
}
const page = chapters.find((chapter) =>
  location.pathname.endsWith("/" + chapter.slug + ".html"),
);
function Header() {
  const [open, set] = useState(false);
  return (
    <header>
      <a aria-label="Tiger Cove Eco Farms home" className="brand" href="./">
        <img src="./mark.png" alt="" />
        <span>
          Tiger Cove<small>Eco Farms</small>
        </span>
      </a>
      <nav className={open ? "open" : ""} onClick={() => set(false)}>
        {chapters.map((chapter) => (
          <a
            key={chapter.slug}
            href={"./" + chapter.slug + ".html"}
            aria-current={page === chapter ? "page" : undefined}
          >
            {chapter.name}
          </a>
        ))}
      </nav>
      <Magnet magnetStrength={9} padding={18}>
        <a className="pill" href="#contact">
          Book a stay <ArrowUpRight />
        </a>
      </Magnet>
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Footer() {
  return (
    <footer id="contact">
      <div className="reservation">
        <div className="seal">
          <img src="./logo.webp" alt="Tiger Cove Eco Farms" />
        </div>
        <div className="details">
          <div className="label">Contact &amp; reservations</div>
          <h2>
            Plan your <i>stay</i>
          </h2>
          <p>Call with your dates and group size for rates and availability.</p>
          <a className="pill call" href="tel:+917972983369">
            <Phone /> +91 79729 83369
          </a>
          <div className="links">
            <a href={map} target="_blank">
              Google Maps <ArrowUpRight />
            </a>
            <a href={insta} target="_blank">
              Instagram <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
      <div className="base">
        © {new Date().getFullYear()} Tiger Cove Eco Farms{" "}
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
function App() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: true, lerp: 0.09 });
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.from(".title>*", {
        opacity: 0,
        y: 18,
        stagger: 0.09,
        duration: 1,
        ease: "power3.out",
      });
      gsap.to(".land", {
        scale: 1.14,
        yPercent: 13,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", scrub: true },
      });
      let dead = false,
        cleanup;
      import("./jeep")
        .then((m) => {
          if (!dead) cleanup = m.drive(ScrollTrigger);
        })
        .catch(() => {});
      return () => {
        dead = true;
        cleanup?.();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, []);
  return (
    <main id="top">
      <section className="hero">
        <div className="land" />
        <Header />
        <div className="title">
          <div className="label">
            <MapPin /> Tipeshwar, Maharashtra
          </div>
          <h1>
            Tiger <i>Cove</i>
          </h1>
          <div className="eco">Eco Farms</div>
          <p>A quiet farm stay on the edge of the wild.</p>
        </div>
        <a className="scroll" href="#intro">
          <span>Scroll to explore</span>
          <ArrowDown />
        </a>
        <Sound />
      </section>
      <section id="intro">
        <Sunrise />
        <h2>
          Early safaris. <i>Slow afternoons.</i>
        </h2>
        <p>
          Tiger Cove Eco Farms is a place to stay near Tipeshwar Wildlife
          Sanctuary in Maharashtra, India. Head out for a morning drive, then
          come home to a shady garden and a cool room.
        </p>
      </section>
      <div className="route">
        <svg className="drive-trail" aria-hidden="true">
          <path />
        </svg>
        {chapters.map((chapter) => (
          <a
            className="chapter-card"
            href={"./" + chapter.slug + ".html"}
            key={chapter.slug}
          >
            <img loading="lazy" src={chapter.cover.src} alt="" />
            <div>
              <h2>{chapter.name}</h2>
              <ArrowUpRight />
            </div>
            <p>{chapter.summary}</p>
          </a>
        ))}
      </div>
      <div id="vehicle" aria-hidden="true" />
      <section className="finish">
        <div>
          <h2>
            Start your <i>adventure</i> now.
          </h2>
        </div>
      </section>
      <Footer />
    </main>
  );
}
createRoot(document.getElementById("root")).render(
  page ? (
    <main className="chapter" id="top">
      <Header />
      <Chapter page={page} />
      <Footer />
    </main>
  ) : (
    <App />
  ),
);
