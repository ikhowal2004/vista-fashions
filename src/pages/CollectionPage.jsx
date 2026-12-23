import CollectionHero from "../components/CollectionHero";
import { TiltPhoto } from "../components/MotionPhoto";
import { CollectionGuide, CollectionDetails } from "../components/CollectionGuide";
import React from "react";
import { families, pictures, img, home, site, product } from "../data/catalog";
export default function CollectionPage() {
  return (
    <main className="collectionPage">
      <CollectionHero/>
      <section id="collection" className="section">
        <small>THE COLLECTION</small>
        <div className="sectionTitle">
          <h2>
            Window blinds<span>.</span>
          </h2>
          <p>
            Explore eight ways to bring light, texture
            <br />
            and privacy into your space.
          </p>
        </div>
        <div className="grid">
          {families.map(([name, file, desc]) => (
            <a
              className="card"
              key={name}
              href={
                name === "Roller"
                  ? product
                  : site +
                    home +
                    name.toLowerCase().replaceAll(" ", "-") +
                    "-blinds/"
              }
            >
              <TiltPhoto loading="lazy" src={img(file)} alt={name + " blinds"} />
              <div>
                <h3>{name}</h3>
                <span>↗</span>
              </div>
              <p>{desc}</p>
            </a>
          ))}
        </div>
      </section>
      <CollectionGuide/>
      <section className="feature">
        <img
          loading="lazy"
          src={img(pictures[2])}
          alt="Bamberg 01 patterned fabric"
        />
        <div>
          <small>FEATURED ROLLER BLIND</small>
          <h2>Blackout Bamberg</h2>
          <p>A botanical print for rooms where privacy comes first.</p>
          <a className="darkButton" href={product}>
            Explore Bamberg 01 ↗
          </a>
        </div>
      </section>
    <CollectionDetails/>
    </main>
  );
}
