import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CollectionPage from "./pages/CollectionPage";
import ProductPage from "./pages/ProductPage";
import { product } from "./data/catalog";
export default function App() {
  const isProduct = window.location.pathname.replace(/\/?$/, "/") === product;
  React.useEffect(() => {
    document.title =
      (isProduct ? "Blackout Bamberg 01" : "Window Blinds Collection") +
      " | Vista Fashions";
  }, [isProduct]);
  return (
    <>
      <Header />
      <div className="pageScroll">
        {isProduct ? <ProductPage /> : <CollectionPage />}
        <Footer />
      </div>
    </>
  );
}
