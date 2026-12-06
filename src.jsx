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
  Leaf,
  MoonStar,
  PawPrint,
  Phone,
  Menu,
  X,
} from "lucide-react";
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
const stops = [
  [
    "stay",
    "cottage",
    Leaf,
    "The farm",
    "Among the trees",
    "A raised cottage peeks through the canopy. Step out into the garden before the day warms up and listen for the first birds.",
    "White cottage on stilts among leafy trees",
  ],
  [
    "rooms",
    "room",
    Sunrise,
    "The rooms",
    "Back from the trail",
    "Cool off in an air-conditioned room with wooden beds and a reading chair by the window. Ask us which bed arrangement will suit your group.",
    "Air-conditioned guest room with beds and a rocking chair",
  ],
  [
    "double",
    "double",
    MoonStar,
    "Double bed",
    "Room for two",
    "A wooden double bed, a ceiling fan and air conditioning make this a comfortable spot to turn in before an early start.",
    "Double bed with green cushions beneath a curtained window",
  ],
  [
    "safari",
    "tiger",
    PawPrint,
    "The safari",
    "Into Tipeshwar",
    "Look for tracks in the dust and listen for alarm calls. Tiger sightings are a matter of luck. Arrange sanctuary entry separately and check your gate and reporting time before you travel.",
    "Young tiger looking back on a forest trail",
  ],
  [
    "cubs",
    "cubs",
    PawPrint,
    "Wildlife album · I",
    "Three sets of stripes",
    "One cub rests in the grass while two walk down the track. Look closely at the markings above their eyes.",
    "Three young tigers on a dirt road",
  ],
  [
    "drive",
    "drive",
    Sunrise,
    "Wildlife album · II",
    "The crossing",
    "A calf follows the herd across a dusty road. The best seat on a drive is often in a vehicle standing still.",
    "Safari vehicle waiting as elephants cross",
  ],
  [
    "deer",
    "deer",
    Leaf,
    "Wildlife album · III",
    "A curious visitor",
    "A deer noses up to a wing mirror. On a forest drive, give animals space and keep food and hands inside the vehicle.",
    "Deer beside a vehicle mirror",
  ],
  [
    "bear",
    "bear",
    PawPrint,
    "Wildlife album · IV",
    "A crescent of gold",
    "A pale crescent stands out against the dark coat of this Himalayan black bear. Photograph by Dhritiman Mukherjee.",
    "Black bear with a golden chest marking",
  ],
  [
    "evening",
    "night",
    MoonStar,
    "After sunset",
    "Stories by firelight",
    "As the garden lights come on, gather outside to trade stories from the drive. Ask about a bonfire when you book.",
    "Guests gathered along a softly lit garden path",
  ],
];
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
function App() {
  const [open, set] = useState(false);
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
      document.querySelectorAll("article").forEach((a) => {
        gsap.from(a.querySelector(".copy"), {
          y: 50,
          opacity: 0,
          scrollTrigger: {
            trigger: a.querySelector(".copy"),
            start: "top 98%",
            end: "top 73%",
            scrub: true,
          },
        });
        gsap.fromTo(
          a.querySelector("img"),
          { yPercent: -12 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: a, scrub: true },
          },
        );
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
        <header>
          <a
            aria-label="Tiger Cove Eco Farms home"
            className="brand"
            href="#top"
          >
            <img src="./mark.png" alt="" />
            <span>
              Tiger Cove<small>Eco Farms</small>
            </span>
          </a>
          <nav className={open ? "open" : ""} onClick={() => set(false)}>
            <a href="#stay">The Stay</a>
            <a href="#safari">Safari</a>
            <a href={map} target="_blank">
              Location <ArrowUpRight />
            </a>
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
        {stops.map(([id, img, Icon, label, title, body, alt], i) => (
          <article id={id} key={id}>
            <figure>
              <img loading="lazy" src={"./" + img + ".webp"} alt={alt} />
            </figure>
            <div className="copy">
              <Icon />
              <div className="label">
                0{i + 1} &nbsp; / &nbsp; {label}
              </div>
              <h2>{title}</h2>
              <p>{body}</p>
              <blockquote>
                “
                {
                  [
                    "The day begins in the branches.",
                    "There’s time for another chapter.",
                    "Set the alarm for first light.",
                    "Sometimes the forest gives you just a footprint.",
                    "No two faces quite alike.",
                    "Let the herd set the pace.",
                    "Who’s watching whom?",
                    "A moon in the shade.",
                    "Every drive leaves a story.",
                  ][i]
                }
                ”
              </blockquote>
              {label.startsWith("Wildlife") ? (
                <small className="caption">
                  From a wider wildlife collection. These photographs do not
                  document Tipeshwar sightings.
                </small>
              ) : (
                <a className="link" href={id === "stay" ? map : "#contact"}>
                  {id === "stay" ? "Get directions" : "Enquire about a stay"}{" "}
                  <ArrowUpRight />
                </a>
              )}
            </div>
          </article>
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
            <p>
              Call with your dates and group size for rates and availability.
            </p>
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
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
