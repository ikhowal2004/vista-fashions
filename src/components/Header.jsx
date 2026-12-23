import React from "react";
import { home, product, site } from "../data/catalog";
export default function Header() {
  return (
    <header>
      <a className="brand" href={home}>
        VISTA<span>FASHIONS</span>
      </a>
      <nav>
        <a href={home + "#collection"}>Window blinds</a>
        <a href={product}>Featured design</a>
      </nav>
      <a className="consult" href={site + "/contact/"}>
        Book consultation <b>↗</b>
      </a>
    </header>
  );
}
