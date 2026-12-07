import React from "react";
import { ArrowUpRight } from "lucide-react";
import { chapters } from "./chapters";

export function Chapter({ page }) {
  const next = chapters[chapters.indexOf(page) + 1];
  return (
    <>
      <section className="chapter-opening">
        <div>
          <a className="home-link" href="./">
            ← Tiger Cove Eco Farms
          </a>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          {page.slug === "stay" && (
            <a className="link" href="tel:+917972983369">
              Ask about your dates <ArrowUpRight />
            </a>
          )}
        </div>
        <img src={page.cover.src} alt={page.cover.caption} />
      </section>
      <blockquote className="chapter-quote">“{page.quote}”</blockquote>
      <div className="collections">
        {page.groups.map((group) => (
          <section className="collection" key={group.title}>
            <div
              className={
                "photos" + (group.photos.length % 2 ? " paired-intro" : "")
              }
            >
              <div className="collection-intro">
                <h2>{group.title}</h2>
                {group.text && <p>{group.text}</p>}
              </div>
              {group.photos.map(({ src, caption, position, square }) => (
                <figure key={src}>
                  <div
                    className={square ? "photo-frame square" : "photo-frame"}
                  >
                    <img
                      loading="lazy"
                      src={src}
                      alt={caption}
                      style={{ objectPosition: position }}
                    />
                  </div>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
      <a
        className="next-chapter"
        href={next ? "./" + next.slug + ".html" : "#contact"}
      >
        {next ? "Next · " + next.name : "Plan your stay"} <ArrowUpRight />
      </a>
    </>
  );
}
