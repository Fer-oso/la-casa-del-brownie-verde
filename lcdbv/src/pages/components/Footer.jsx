import React from "react";
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-brand-chocolate-dark py-12 border-t-4 border-brand-lime">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <img
              src="https://mgx-backend-cdn.metadl.com/generate/images/242605/2026-05-06/oangggiaafta/logo-brownie-verde_variant_1.png"
              alt="Logo"
              className="w-16 h-16 rounded-full border-2 border-brand-lime"
            />
            <div>
              <div className="font-display text-brand-lime text-xl">
                Brownie Verde
              </div>
              <div className="font-script text-brand-yellow text-lg -mt-1">
                un viaje de sabor
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <FaInstagram size={40} />
            <FaWhatsapp size={40} />
            <FaTelegramPlane size={40} />
          </div>

          <div className="font-body text-brand-cream/60 text-sm text-center md:text-right">
            © 2026 La Casa del Brownie Verde
            <br />
            <span className="text-xs">Hecho con 💚 y mucho cacao</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
