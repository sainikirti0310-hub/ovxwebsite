import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Blush from "../components/Blush";
import Mascara from "../components/Mascara";
import Foundation from "../components/Foundation";
import Compact from "../components/Compact";
import { useShop } from "../context/ShopContext";

export default function Home() {
  const { addToBag } = useShop();

  return (
    <main className="ovx-home">
      <Hero />

      <section className="home-lips-feature">
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797783537/file_00000000356882079ae592f9ed39acfa.png"
          alt="OVX lipstick collection"
        />

        <div className="home-lips-overlay">
          <span>THE OVX LIP COLLECTION</span>
          <h1>More than<br />just a shade.</h1>
          <p>Find the colour that speaks for you.</p>

          <Link to="/lips" className="luxury-link">
            EXPLORE LIPS <span>↗</span>
          </Link>
        </div>

        <span className="home-lips-index">01 / LIPS</span>
      </section>

      <section className="home-collection-intro">
        <span>DISCOVER OVX</span>
        <h2>Your beauty. Your expression.</h2>
        <p>Explore the collections created for your everyday rituals.</p>
      </section>

      <Blush onAdd={addToBag} />
      <Mascara onAdd={addToBag} />
      <Foundation onAdd={addToBag} />
      <Compact onAdd={addToBag} />
    </main>
  );
}
