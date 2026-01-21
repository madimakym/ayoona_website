import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#232B35] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">

          {/* ----------------------------------------------------------
              Colonne 1 - À propos
              ---------------------------------------------------------- */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">À propos de nous</h3>
            <p className="text-xs text-white sm:text-sm mb-3 sm:mb-4 leading-relaxed">
              Acteur majeur de fourniture de produits alimentaires Dpsmarket est le spécialiste du cash and carry alimentaire halal en France depuis 2001, le Groupe compte à ce jour 20 dépôts sur le territoire français.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <Link href="https://www.facebook.com/dpsmarketsn" target="_blank" className="hover:text-white transition-colors">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
              <Link href="https://www.instagram.com/dpsmarketsn/?hl=fr" target="_blank" className="hover:text-white transition-colors">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </div>
          </div>

          {/* ----------------------------------------------------------
              Colonne 2 - Liens rapides
              ---------------------------------------------------------- */}
          <div>
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">Liens rapides</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link href="/about" className="text-white text-xs sm:text-sm hover:text-white transition-colors">
                  Qui sommes-nous
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white text-xs sm:text-sm hover:text-white transition-colors">
                  Nos produits
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-white text-xs sm:text-sm hover:text-white transition-colors">
                  Catégories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white text-xs sm:text-sm hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* ----------------------------------------------------------
              Colonne 3 - Compte client
              ---------------------------------------------------------- */}
          <div>
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">Mon compte</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link href="/dashboard/profil" className="text-white text-xs sm:text-sm hover:text-white transition-colors">
                  Mon profil
                </Link>
              </li>
              <li>
                <Link href="/dashboard/commandes" className="text-white text-xs sm:text-sm hover:text-white transition-colors">
                  Mes commandes
                </Link>
              </li>
              <li>
                <Link href="/dashboard/favoris" className="text-white text-xs sm:text-sm hover:text-white transition-colors">
                  Mes favoris
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-white text-xs sm:text-sm hover:text-white transition-colors">
                  Mon panier
                </Link>
              </li>
            </ul>
          </div>

          {/* ----------------------------------------------------------
              Colonne 4 - Contact
              ---------------------------------------------------------- */}
          <div>
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contactez-nous</h3>
            <ul className="space-y-2 sm:space-y-3 text-white">
              <li className="flex items-start space-x-2 sm:space-x-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 flex-shrink-0" />
                <span className="text-xs sm:text-sm">
                  Dakar, Sénégal
                </span>
              </li>
              <li className="flex items-start space-x-2 sm:space-x-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 flex-shrink-0" />
                <span className="text-xs sm:text-sm">
                  (+221) 77 433 51 34
                </span>
              </li>
              <li className="flex items-start space-x-2 sm:space-x-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 flex-shrink-0" />
                <span className="text-xs sm:text-sm">
                  contact@marketplace.sn
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ====================================================================
          SECTION NEWSLETTER - Inscription
          ==================================================================== */}
      {/* <div className="border-t border-[#00000024]">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h3 className="text-white text-base sm:text-lg font-semibold mb-1 sm:mb-2">Restez informé</h3>
              <p className="text-xs sm:text-sm">Inscrivez-vous à notre newsletter pour recevoir nos offres</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="px-3 sm:px-4 py-2 bg-gray-800 text-white text-xs sm:text-sm border border-gray-700 rounded-l-lg focus:outline-none focus:border-primary w-full md:w-64"
              />
              <button className="px-4 sm:px-6 py-2 bg-primary text-white text-xs sm:text-sm rounded-r-lg hover:bg-primary/90 transition-colors whitespace-nowrap">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </div> */}

      {/* ====================================================================
          SECTION BOTTOM - Copyright et liens légaux
          ==================================================================== */}
      <div className="border-t border-[#00000024]">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
            {/* Copyright */}
            <p className="text-xs sm:text-sm text-center md:text-left">
              © {new Date().getFullYear()} dpsmarketsn. Tous droits réservés.
            </p>

            {/* Liens légaux */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
              <Link href="/privacy" className="text-xs sm:text-sm hover:text-white transition-colors">
                Politique de confidentialité
              </Link>
              <Link href="/terms" className="text-xs sm:text-sm hover:text-white transition-colors">
                Conditions d'utilisation
              </Link>
              <Link href="/cookies" className="text-xs sm:text-sm hover:text-white transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Badge "Powered by" */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 py-2 sm:py-3">
          <p className="text-center text-xs text-gray-500">
            Powered by{' '}
            <Link href="https://makymadi.com" target='_blank' className="text-primary hover:underline">
              makymadi
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
