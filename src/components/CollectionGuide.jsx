import React from "react";
import {site} from "../data/catalog";

const features = [
  ["Design and material", "Start with the room. A timber slat brings out the grain of a dining table, while a softly folded Roman shade picks up the texture of cushions and upholstery."],
  ["Daylight control", "Tilt a Venetian slat to redirect afternoon sun across the ceiling, or move the bands of a sheer dimout blind to soften light at your desk."],
  ["Privacy", "Choose how much of the room is visible from outside. Lower a blackout roller in a bedroom or angle vertical vanes along a street-facing window."],
  ["Energy efficiency", "The pockets inside a cellular blind trap air at the window. This insulating layer helps a room stay comfortable as the temperature outside changes."]
];
const values = [
  ["Materials", "Vista selects fabrics and finishes for comfort, appearance and everyday wear. Compare samples against your flooring and furniture in the room where the blind will hang."],
  ["Hardware", "The headrail, brackets and controls work together to keep the blind stable and its movement smooth."],
  ["Automation", "Motorised options give you control over daylight and privacy from a switch or remote. Ask about sensor and voice control for your chosen blind."],
  ["Installation", "A made-to-measure blind starts with the opening. Vista’s installation team can help with measurements, mounting and the final fit."],
  ["Personal service", "A design consultation lets you discuss the view, sunlight and privacy you want before choosing the fabric and control system."],
  ["Everyday operation", "Consider who uses the room and how often the blind will move. Manual and motorised controls offer different ways to adjust the shade."]
];
const questions = [
  ["Which blinds suit windows in Indian homes?", "For a sunny living room, try sheer dimout or adjustable Venetian blinds. Cellular blinds provide insulation at exposed windows, while blackout rollers suit bedrooms where early morning light is unwelcome."],
  ["What is the difference between dimout and blackout?", "Sheer dimout blinds alternate translucent and opaque bands so you can adjust the view. A blackout roller uses opaque fabric. How closely it fits the window affects light around its edges."],
  ["Can I motorise my window blinds?", "Vista offers motorised options. The Bamberg roller range lists switch, remote, sun-sensor and voice controls alongside a manual chain. Check compatibility when planning the installation."],
  ["How do I choose a colour and size?", "Look at the sample beside the window in daylight and again under your evening lighting. Arrange an in-home consultation to discuss fabric width, recess depth, mounting and measurements."]
];
function Entries({items}) {
  return <div className="entries">{items.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>;
}
export function CollectionGuide(){
  return <><section className="section guide"><div><small>WINDOW BLINDS FOR HOMES &amp; OFFICES</small><h2>Light, on your terms.</h2></div><div><p>Vista has worked with Indian homes and workspaces for over four decades. Its window collection spans eight blind styles and more than 1,000 colours and shades, from fine sheers to opaque blackout fabrics.</p><p>Each window calls for a different balance. Explore made-to-measure fabrics, adjustable slats and motorised controls with the light and privacy of your room in mind.</p></div></section>
  <section className="section benefits"><h2>Features of Vista window blinds</h2><Entries items={features}/></section></>;
}
export function CollectionDetails(){
  return <><section className="section values"><small>WHAT MAKES VISTA DIFFERENT</small><h2>From fabric to fitting.</h2><Entries items={values}/></section>
  <section className="section guide consultation"><div><small>IN-HOME DESIGN CONSULTATION</small><h2>Bring the showroom home.</h2></div><div><p>See how colours and textures sit beside your own furniture. Talk through privacy, light and operating options with Vista in the space you are designing.</p><a className="darkButton" href={site+"/contact/"}>Book a free consultation ↗</a></div></section>
  <section className="section guide"><h2>Window blind FAQs</h2><div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section></>;
}
