import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Heart, ShoppingBag, MessageCircle } from "lucide-react";

/**
 * DESIGN PHILOSOPHY: Afro-Futurist Minimalist
 * - Deep charcoal background with terracotta and electric purple accents
 * - Bold uppercase typography with generous whitespace
 * - Gallery-like aesthetic with high-end minimalism
 * - Syne for headings (sculptured, modern), Space Grotesk for body (tech-inspired)
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="container flex items-center justify-between h-16">
          <div className="font-bold text-2xl text-charcoal" style={{ fontFamily: "'Syne', sans-serif" }}>
            AFRICAN CONCEPT
          </div>
          <nav className="hidden md:flex gap-8">
            <Link href="/" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
              Accueil
            </Link>
            <Link href="/shop" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
              Shop
            </Link>
            <Link href="/galerie" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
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
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://private-us-east-1.manuscdn.com/sessionFile/Ei5odVjY1XzIHvodtlDaCh/sandbox/lUTt8JoWmILYwLl1JgW1Iz-img-1_1771174853000_na1fn_aGVyby10cmFkaXRpb24tc2N1bHB0ZWU.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRWk1b2RWalkxWHpJSHZvZHRsRGFDaC9zYW5kYm94L2xVVHQ4Sm9XbUlMWXdMbDFKZ1cxSXotaW1nLTFfMTc3MTE3NDg1MzAwMF9uYTFmbl9hR1Z5YnkxMGNtRmthWFJwYjI0dGMyTjFiSEIwWldVLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=fWcik7KyXmcjtF2Afi3xVxM9RXnX5XvuBOcf-mFDpTbwu4HAgX4iN8MgbCuzunmB2GmWScJF0eASez4kIKguJYKTaaF5EWjb5RFHwXdDguxSIZhd9wJuQJ~qpeBO6jmnsvzEJ2PuIlYJapYQOv8pdsk2tck1W1h3L6vdQVUsfluNq53A-NcGFZ8XeMs0OwV6lyHdeiIQZEEMGJNxvDEA85w6~be-VVKUqfHwg18aBlWJc1kvJhHwKfFeDeGVKfqwmK2clkqtNyoRJXZKVMX0dm9dVFZtg2m5g4W65NUrLlKpRZ6ym8Xi-KdOhF4QjKCVdzzbFCfDiB11bmi64acMzA__"
          alt="Tradition Sculptée"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="font-bold text-5xl md:text-7xl mb-6 uppercase tracking-wider" style={{ fontFamily: "'Syne', sans-serif" }}>
            Tradition Sculptée
          </h1>
          <p className="text-2xl md:text-3xl mb-12 font-light" style={{ fontFamily: "'Syne', sans-serif" }}>
            Futur Connecté
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Le Concept Store qui fusionne l'Art et la Tech
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop">
              <Button className="bg-accent-purple hover:bg-[#4F2DB4] text-white px-8 py-6 text-lg uppercase font-bold">
                Boutique Lifestyle
              </Button>
            </Link>
            <Link href="/galerie">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg uppercase font-bold">
                Galerie d'Art
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* African Experience XP Banner */}
      <section className="bg-gradient-to-r from-[#0A0A0E] to-[#1A1A1F] py-16 md:py-24">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
                African Experience <span className="text-accent-purple">XP</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Plus qu'une marque, un mouvement culturel. Rejoignez l'expérience.
              </p>
              <Link href="/shop">
                <Button className="bg-accent-terracotta hover:bg-[#A83515] text-white px-8 py-4 text-lg uppercase font-bold">
                  Découvrir l'Événement & le Merch
                </Button>
              </Link>
            </div>
            <div className="flex-1">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/Ei5odVjY1XzIHvodtlDaCh/sandbox/lUTt8JoWmILYwLl1JgW1Iz-img-2_1771174858000_na1fn_c2hvcC14cC1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRWk1b2RWalkxWHpJSHZvZHRsRGFDaC9zYW5kYm94L2xVVHQ4Sm9XbUlMWXdMbDFKZ1cxSXotaW1nLTJfMTc3MTE3NDg1ODAwMF9uYTFmbl9jMmh2Y0MxNGNDMWlZVzV1WlhJLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=tpzFE6aajklmUhRt2uLbI1cE5qtaHbZ91GQgoXFHt1GSEdbUZbzD5-f-0hlXfdnqbIexAP1tWSk6h~NK9iVa-iiRgj5-UryGQiGWnRnUhUFadSNKWqjzrm0Zu46HEY5bmpM3eHGxaVlyd9glojGBeBAvu9pIshrLA4Hr8WMXQAnxcfdj40M~kUYj1Xk2R38AVA4UJLgP7k75OZ0aJdRoC2AdVumKzjBJSkRQzCmXsD0X3nseRiga0DpZXWUdkz9fuD950Qlj-bAyW~OziN9Fz3XZwtaS3EKWd5w4a~i5o5CLn2VL824bW8WqP8CBGFSOpG3KjJaocTdstxqLU4muhA__"
                alt="African Experience XP Merchandise"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
            Best Sellers
          </h2>
          <p className="text-gray-600 text-lg mb-16">
            Aperçu des produits phares de notre collection
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Tech Product */}
            <div className="group cursor-pointer">
              <div className="bg-gray-100 aspect-square rounded-lg mb-4 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Lunettes Connectées</span>
                </div>
              </div>
              <h3 className="font-bold text-lg text-charcoal mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>Smart Eyewear</h3>
              <p className="text-gray-600 text-sm mb-3">Lunettes connectées</p>
              <p className="font-bold text-accent-purple mb-4">45,000 FCFA</p>
              <Button className="w-full bg-accent-purple hover:bg-[#4F2DB4] text-white">
                Ajouter au panier
              </Button>
            </div>

            {/* African XP Product */}
            <div className="group cursor-pointer">
              <div className="bg-gray-100 aspect-square rounded-lg mb-4 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Kit T-Shirt + Tote</span>
                </div>
              </div>
              <h3 className="font-bold text-lg text-charcoal mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>African XP Kit</h3>
              <p className="text-gray-600 text-sm mb-3">T-Shirt + Tote Bag</p>
              <p className="font-bold text-accent-purple mb-4">35,000 FCFA</p>
              <Button className="w-full bg-accent-purple hover:bg-[#4F2DB4] text-white">
                Ajouter au panier
              </Button>
            </div>

            {/* Gadget Product */}
            <div className="group cursor-pointer">
              <div className="bg-gray-100 aspect-square rounded-lg mb-4 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Accessoire Tech</span>
                </div>
              </div>
              <h3 className="font-bold text-lg text-charcoal mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>Tech Accessory</h3>
              <p className="text-gray-600 text-sm mb-3">Accessoire du moment</p>
              <p className="font-bold text-accent-purple mb-4">15,000 FCFA</p>
              <Button className="w-full bg-accent-purple hover:bg-[#4F2DB4] text-white">
                Ajouter au panier
              </Button>
            </div>

            {/* Art Product */}
            <div className="group cursor-pointer">
              <div className="bg-gray-100 aspect-square rounded-lg mb-4 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Vase Organique</span>
                </div>
              </div>
              <h3 className="font-bold text-lg text-charcoal mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>Vase Organique</h3>
              <p className="text-gray-600 text-sm mb-3">Meuble et masque</p>
              <p className="font-bold text-accent-purple mb-4">85,000 FCFA</p>
              <Button className="w-full bg-accent-purple hover:bg-[#4F2DB4] text-white">
                Ajouter au panier
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Call for Creators Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <img
          src="https://private-us-east-1.manuscdn.com/sessionFile/Ei5odVjY1XzIHvodtlDaCh/sandbox/lUTt8JoWmILYwLl1JgW1Iz-img-4_1771174859000_na1fn_Y2FsbC1mb3ItY3JlYXRvcnM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRWk1b2RWalkxWHpJSHZvZHRsRGFDaC9zYW5kYm94L2xVVHQ4Sm9XbUlMWXdMbDFKZ1cxSXotaW1nLTRfMTc3MTE3NDg1OTAwMF9uYTFmbl9ZMkZzYkMxbWIzSXRZM0psWVhSdmNuTS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=jQ6rXjADV0isvJzJBLIrk51SVvluFAkhAG2hy1lhucF7WKQwGFvBBQom50~WvbnAMi-3J~gbl6zgsJtl~~0s48MBfMw8Qk7yFmUdM-nt1ifB1Pyn5hbXn0joIsTSJvswS6MOvur7GUZz-21qybVz4KbyEv95LrO9yYc6K99T~QIq4p-91jrxmQ7ihJPGiqNQ3ye2tJWUxRBqG0qlPgHljvSm08VSr9jqqNdtgQIsn4T9Gm71iwykbntCLWC9co3WPdG42XCmfkIlv8qP8oAvLPdmCCvJYeeBUeb~yeyncaDKf-F3kxumJWrqtbjwy0KrbrTUMELFs9OKzHIvozWLvw__"
          alt="Call for Creators"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="text-accent-terracotta font-bold text-lg mb-4 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
              Rejoignez le mouvement
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
              Artistes, Marques, Innovateurs
            </h2>
            <p className="text-white text-lg mb-8 leading-relaxed">
              African Concept Store est un incubateur de talents. Vous créez le futur de l'Afrique ? Votre place est ici, à nos côtés et lors de nos événements.
            </p>
            <a href="https://wa.me/your-number?text=Bonjour,%20je%20suis%20un%20créateur/marque%20et%20je%20souhaite%20rejoindre%20le%20mouvement%20African%20XP...">
              <Button className="bg-accent-terracotta hover:bg-[#A83515] text-white px-8 py-4 text-lg uppercase font-bold flex items-center gap-2">
                <MessageCircle size={20} />
                Proposer mon Art / Partenariat
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-16 uppercase text-center" style={{ fontFamily: "'Syne', sans-serif" }}>
            Nos Partenaires Officiels
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 items-center justify-items-center">
            <div className="text-center">
              <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-gray-400 font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>Poids Baoulé</span>
              </div>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-gray-400 font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>African XP</span>
              </div>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-gray-400 font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>Sponsor</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white py-16">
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
                <li><Link href="/shop" className="hover:text-accent-terracotta transition">Shop</Link></li>
                <li><Link href="/galerie" className="hover:text-accent-terracotta transition">Galerie</Link></li>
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
