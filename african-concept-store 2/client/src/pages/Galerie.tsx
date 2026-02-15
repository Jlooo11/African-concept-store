import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { MessageCircle, Heart, ShoppingBag } from "lucide-react";

/**
 * DESIGN PHILOSOPHY: Afro-Futurist Minimalist
 * - Luxury gallery aesthetic with clean, minimal design
 * - Focus on art pieces with "Réserver / Demander le Prix" WhatsApp integration
 * - Generous whitespace and gallery-quality presentation
 */

const ART_PIECES = [
  {
    id: 1,
    name: "Console Axelle",
    category: "Console",
    description: "Console en bois massif avec détails sculptés",
    price: "Sur devis",
  },
  {
    id: 2,
    name: "Vase Organique",
    category: "Vase",
    description: "Vase céramique avec formes organiques",
    price: "Sur devis",
  },
  {
    id: 3,
    name: "Masque Traditionnel",
    category: "Masque",
    description: "Masque en bois avec motifs traditionnels",
    price: "Sur devis",
  },
  {
    id: 4,
    name: "Niche Sculptée",
    category: "Meuble",
    description: "Niche murale avec sculptures détaillées",
    price: "Sur devis",
  },
  {
    id: 5,
    name: "Vase Géométrique",
    category: "Vase",
    description: "Vase avec formes géométriques modernes",
    price: "Sur devis",
  },
  {
    id: 6,
    name: "Console Minimale",
    category: "Console",
    description: "Console épurée en bois naturel",
    price: "Sur devis",
  },
];

export default function Galerie() {
  const handleReservation = (pieceName: string) => {
    const message = `Bonjour, je suis intéressé par la pièce "${pieceName}". Pourriez-vous me donner plus d'informations et le prix ?`;
    const whatsappUrl = `https://wa.me/your-number?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <div className="font-bold text-2xl text-charcoal cursor-pointer" style={{ fontFamily: "'Syne', sans-serif" }}>
              AFRICAN CONCEPT
            </div>
          </Link>
          <nav className="hidden md:flex gap-8">
            <Link href="/" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
              Accueil
            </Link>
            <Link href="/shop" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
              Shop
            </Link>
            <Link href="/galerie" className="text-sm uppercase font-semibold text-accent-purple">
              Galerie
            </Link>
            <Link href="/guide" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
              Guide
            </Link>
            <Link href="/contact" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
              Contact
            </Link>
          </nav>
          <div className="flex gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <ShoppingBag size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <img
          src="https://private-us-east-1.manuscdn.com/sessionFile/Ei5odVjY1XzIHvodtlDaCh/sandbox/lUTt8JoWmILYwLl1JgW1Iz-img-3_1771174855000_na1fn_Z2FsZXJpZS1hbWJpYW5jZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRWk1b2RWalkxWHpJSHZvZHRsRGFDaC9zYW5kYm94L2xVVHQ4Sm9XbUlMWXdMbDFKZ1cxSXotaW1nLTNfMTc3MTE3NDg1NTAwMF9uYTFmbl9aMkZzWlhKcFpTMWhiV0pwWVc1alpRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=nW9Z3UpplsQO00cRUmyZhpuVaeMXqrnR2ER3eVoPMZId08ygd-iL0pOAOFxGSmaWwkWfXLClXxJ6rVQCqlOwh9uWeh77WAZxqexk-SpBNaCes1YZB74APf3if1EWbgmjZsIVprJYWKgOOJnldzyvezDLqSBg8d1v5VIwnnLh-0sqj0WugMoSsxuO~O~XLRlqYjN7FYSz1aFZzztsX8iizV2~m66BiaOVfIYr2GzVx0dhglVy2Zp6RC1D9zzGIQEm9x2-KzkmuRSAdkicbwky3SvQ~gFxb5GXZbjmSuhz1uFjWStYr8M~x2zk13qcD8wDr8QS1ViUA9S6JZJYjnUs-A__"
          alt="Poids Baoulé Gallery"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold uppercase mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
            Poids Baoulé
          </h1>
          <p className="text-xl md:text-2xl font-light" style={{ fontFamily: "'Syne', sans-serif" }}>
            Galerie d'Art & Mobilier
          </p>
        </div>
      </section>

      {/* Gallery Introduction */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-3xl">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Bienvenue dans notre galerie virtuelle dédiée à l'artisanat africain de prestige. Chaque pièce est une œuvre unique, 
            créée avec passion et expertise par nos artisans partenaires. Nos collections de meubles, vases et objets d'art 
            reflètent la richesse de la tradition africaine fusionnée avec l'esthétique contemporaine.
          </p>
          <p className="text-gray-600 text-sm">
            Pour toute demande d'information, de prix ou de réservation, contactez-nous directement via WhatsApp.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {ART_PIECES.map((piece) => (
              <div key={piece.id} className="group">
                {/* Image Placeholder */}
                <div className="bg-white aspect-square rounded-lg mb-6 overflow-hidden shadow-sm hover:shadow-lg transition">
                  <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <span className="text-gray-400 text-sm text-center px-4">
                      {piece.name}
                    </span>
                  </div>
                </div>

                {/* Piece Information */}
                <div className="space-y-4">
                  <div>
                    <p className="text-xs uppercase text-accent-purple font-semibold mb-2">
                      {piece.category}
                    </p>
                    <h3 className="font-bold text-2xl text-charcoal mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                      {piece.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {piece.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-accent-terracotta font-bold text-lg mb-4">
                      {piece.price}
                    </p>
                    <button
                      onClick={() => handleReservation(piece.name)}
                      className="w-full bg-accent-terracotta hover:bg-[#A83515] text-white font-bold uppercase py-3 rounded-lg transition flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={18} />
                      Réserver / Demander le Prix
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-charcoal text-white">
        <div className="container max-w-2xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
            Intéressé par une Pièce ?
          </h2>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Contactez-nous directement pour discuter de votre intérêt, obtenir des informations détaillées, 
            ou planifier une visite privée de notre showroom.
          </p>
          <a href="https://wa.me/your-number?text=Bonjour,%20je%20suis%20intéressé%20par%20les%20pièces%20de%20Poids%20Baoulé...">
            <Button className="bg-accent-terracotta hover:bg-[#A83515] text-white px-8 py-4 text-lg uppercase font-bold flex items-center gap-2 mx-auto">
              <MessageCircle size={20} />
              Nous Contacter sur WhatsApp
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white py-16 border-t border-gray-800">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-bold text-lg mb-4 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>African Concept</h3>
              <p className="text-gray-400 text-sm">
                Le Concept Store qui fusionne l'Art et la Tech.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>Navigation</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/" className="hover:text-accent-terracotta transition">Accueil</Link></li>
                <li><Link href="/shop" className="hover:text-accent-terracotta transition">Shop</Link></li>
                <li><Link href="/guide" className="hover:text-accent-terracotta transition">Guide d'Achat</Link></li>
                <li><Link href="/contact" className="hover:text-accent-terracotta transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>Paiement</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Wave</li>
                <li>Orange Money</li>
                <li>MTN Mobile Money</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>Réseaux Sociaux</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-accent-terracotta transition">Instagram</a></li>
                <li><a href="#" className="hover:text-accent-terracotta transition">TikTok</a></li>
                <li><a href="#" className="hover:text-accent-terracotta transition">WhatsApp</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <p className="text-center text-gray-400 text-sm">
              © 2026 African Concept Store. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/your-number"
        className="fixed bottom-6 right-6 bg-accent-terracotta hover:bg-[#A83515] text-white rounded-full p-4 shadow-lg transition transform hover:scale-110 z-40"
        title="Contactez-nous sur WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
