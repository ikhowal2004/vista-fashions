import { TiltPhoto } from "../components/MotionPhoto";
import React, { useState } from "react";
import { pictures, labels, img, home, site } from "../data/catalog";
export default function ProductPage() {
  const [index, setIndex] = useState(0);
  return (
    <main className="section product">
      <a href={home}>Window blinds</a> &nbsp;/&nbsp; Bamberg 01
      <div className="split">
        <div>
          <TiltPhoto
            src={img(pictures[index])}
            alt={"Bamberg 01 — " + labels[index]}
          />
          <div className="thumbs">
            {pictures.map((p, i) => (
              <button
                key={p}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                <img src={img(p)} alt="" />
                {labels[i]}
              </button>
            ))}
          </div>
        </div>
        <article>
          <small>ROLLER BLINDS &nbsp; / &nbsp; BLACKOUT</small>
          <h1>
            Blackout
            <br />
            <em>Bamberg.</em>
          </h1>
          <strong>Bamberg 01</strong>
          <p>
            A botanical fabric that pairs the clean lines of a roller blind with
            blackout coverage for bedrooms and home cinemas.
          </p>
          <a className="darkButton" href={site + "/contact/"}>
            Request a quote ↗
          </a>
          <p>The Bamberg 01 print brings a fine botanical pattern to an opaque polyester ground. Lower it for a film or an afternoon rest, then raise it to open up the view. The room, front and close-up photographs show the pattern at three different scales.</p>
          <details open>
            <summary>Fabric specifications</summary>
            <dl>
              {[
                ["Composition", "100% polyester"],
                ["Openness factor", "0%"],
                ["Thickness", "0.48 mm"],
                ["Weight", "355 GSM"],
                ["Fabric width", "230 cm"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details>
            <summary>Operating options</summary>
            <p>
              Pull the chain to adjust the blind by hand, or choose a motor operated by a wall switch. A remote helps with harder-to-reach windows. Sun sensors respond to changing daylight, while voice control allows hands-free adjustment. Discuss availability for your installation with a Vista dealer.
            </p>
          </details>
        </article>
      </div>
      <section className="film">
        <small>PRODUCT FILM</small>
        <h2>A closer look at Bamberg.</h2>
        <video
          controls
          playsInline
          preload="none"
          poster={img(pictures[0])}
          src="/bamberg.mp4"
          aria-label="Bamberg 01, from room view to fabric detail"
        />
      </section>
    </main>
  );
}
