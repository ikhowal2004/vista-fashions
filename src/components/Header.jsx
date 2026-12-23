import React from "react";
import { home, product, site } from "../data/catalog";
export default function Header() {
  return (
    <header>
      <a className="brand" href={home}>
        <img src="/images/vista-logo-white.png" alt="Vista Fashions" />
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
