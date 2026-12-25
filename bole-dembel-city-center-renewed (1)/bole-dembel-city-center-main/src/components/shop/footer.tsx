import { MapPin } from "lucide-react";
import { Brand } from "./brand";
export function Footer({ onBag }: { onBag: () => void }) {
  return (
    <footer className="footer section-wrap">
      <div className="footer-main">
        <div>
          <Brand />
          <p>
            A legacy of beauty.
            <br />A lifetime of meaning.
          </p>
        </div>
        <div>
          <h4>EXPLORE</h4>
          <a href="#catalog">Shop all jewelry</a>
          <a href="#collections">Our collections</a>
          <a href="#stylist">Ceremony stylist</a>
          <a href="#heritage">Our heritage</a>
        </div>
        <div>
          <h4>YOUR AKSUMAWIT</h4>
          <button onClick={() => onBag()}>Your shopping bag</button>
          <a href="#reviews">Customer stories</a>
          <a href="#visit">Visit the boutique</a>
        </div>
        <div className="footer-address">
          <h4>FIND US IN ADDIS ABABA</h4>
          <p>
            <MapPin size={15} /> Bole Dembel City Center
            <br />
            Shop number 0032
            <br />
            Addis Ababa, Ethiopia
          </p>
          <a className="store-phone" href="tel:0966217025">
            0966217025
          </a>
          <span>
            Open Monday–Saturday
            <br />
            8:00 AM–8:00 PM (international clock)
            <br />
            2:00 AM–2:00 PM (Ethiopian clock)
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Aksumawit. A heritage, beautifully carried.</span>
        <span>DESIGNED WITH SOUL. INSPIRED BY ETHIOPIA.</span>
      </div>
    </footer>
  );
}
