import React, { useEffect, useState } from "react";
import { ShutterPhoto } from "./MotionPhoto";
import { families, img } from "../data/catalog";

const interiors = [families[7], families[5], families[2], families[1]];

export default function CollectionHero() {
  const [active, setActive] = useState(0);
  const [name, photo] = interiors[active];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActive((index) => (index + 1) % interiors.length);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [active]);

  return (
    <section className="roomStage" aria-label="Explore window blind interiors">
      <ShutterPhoto src={img(photo)} alt={name + " blinds in a furnished room"} />
      <div className="stageCopy">
        <small>VISTA FASHIONS &nbsp; / &nbsp; WINDOW COLLECTION</small>
        <h1>The art of<br/><em>shaping light.</em></h1>
        <p>Made-to-measure blinds for homes and offices. Find your balance of daylight, texture and privacy.</p>
        <a href="#collection">Explore the collection <span>↓</span></a>
      </div>
      <div className="roomPicker" role="group" aria-label="Choose an interior">
        {interiors.map(([label, file], index) => (
          <button key={file} aria-pressed={index === active} onClick={() => setActive(index)}>
            <img src={img(file)} alt="" /><span>{label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
