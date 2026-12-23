import React from "react";
import {site,home} from "../data/catalog";
const officeCoordinates = "28.68430556,77.38244444";
const links = [
 ["About Vista",[["Our story","about-us"],["Manufacturing","manufacturing"],["Projects","projects"],["Careers","careers"],["Journal","blogs"]]],
 ["Furnishings",[["Window blinds","window-blinds"],["Wooden flooring","wooden-flooring"],["Awnings","awnings"],["Outdoor umbrellas","outdoor-umbrellas"],["Tracks and rods","curtain-tracks-and-rods"]]],
 ["Visit & connect",[["Find a dealer","locate-dealer"],["Vista Gallery","vista-gallery"],["Become a dealer","became-a-dealer"],["Customer support","support"],["Privacy policy","privacy-policy"]]]
];
export default function Footer(){
 return <footer className="directory"><div><span>Vista Fashions</span><p>Window treatments and home furnishings, made in India.</p><a href="mailto:care@vistafashions.com">care@vistafashions.com</a><a href="tel:+919560556655">+91 95605 56655</a><address>A-2, Loni Road Industrial Area, Site II, opposite Mohan Nagar, Ghaziabad 201007, Uttar Pradesh</address>
  <section className="officeMap" aria-label="Head office location">
    <strong>Head office</strong>
    <iframe
      title="Vista head office in Ghaziabad"
      src={`https://maps.google.com/maps?q=${officeCoordinates}&z=16&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
    <a href={`https://www.google.com/maps/search/?api=1&query=${officeCoordinates}`} target="_blank" rel="noreferrer">Open in Google Maps ?</a>
  </section>
 </div>{links.map(([title,items])=><div key={title}><strong>{title}</strong>{items.map(([label,path])=><a key={path} href={path==="window-blinds"?home:site+"/"+path+"/"}>{label}</a>)}</div>)}</footer>
}
