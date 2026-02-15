import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { MessageCircle, ShoppingBag, Heart, CheckCircle } from "lucide-react";

/**
 * DESIGN PHILOSOPHY: Afro-Futurist Minimalist
 * - Clear, step-by-step payment instructions
 * - Organized sections for Wave, Orange Money, MTN
 * - Delivery information for Abidjan and International
 */

export default function Guide() {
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
            <Link href="/galerie" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
              Galerie
            </Link>
            <Link href="/guide" className="text-sm uppercase font-semibold text-accent-purple">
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

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#0A0A0E] to-[#1A1A1F] py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold text-white uppercase mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
            Guide d'Achat
          </h1>
          <p className="text-gray-300 text-lg">
            Paiement Simple & Sécurisé - Livraison Rapide
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Payment Methods */}
          <div className="lg:col-span-2">
            {/* Payment Section */}
            <section className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-8 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
                Paiement Simple & Sécurisé
              </h2>

              {/* Wave */}
              <div className="mb-12 pb-12 border-b border-gray-200">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent-purple rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-charcoal mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                      Wave
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Envoyez votre paiement via Wave à notre numéro de compte.
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg space-y-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-charcoal">Numéro Wave:</span> +225 XX XXX XXXX
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-charcoal">Montant:</span> Selon votre commande
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-charcoal">Référence:</span> Votre numéro de commande
                  </p>
                </div>
              </div>

              {/* Orange Money */}
              <div className="mb-12 pb-12 border-b border-gray-200">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent-terracotta rounded-full flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-charcoal mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                      Orange Money
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Effectuez un transfert Orange Money vers notre compte.
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg space-y-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-charcoal">Numéro Orange Money:</span> +225 XX XXX XXXX
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-charcoal">Montant:</span> Selon votre commande
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-charcoal">Référence:</span> Votre numéro de commande
                  </p>
                </div>
              </div>

              {/* MTN Mobile Money */}
              <div className="mb-12">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent-purple rounded-full flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-charcoal mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                      MTN Mobile Money
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Envoyez votre paiement via MTN Mobile Money.
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg space-y-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-charcoal">Numéro MTN:</span> +225 XX XXX XXXX
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-charcoal">Montant:</span> Selon votre commande
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-charcoal">Référence:</span> Votre numéro de commande
                  </p>
                </div>
              </div>
            </section>

            {/* Validation Section */}
            <section className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-8 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
                Validation du Paiement
              </h2>
              <div className="bg-accent-purple/10 border-l-4 border-accent-purple p-6 rounded-lg">
                <p className="text-charcoal font-semibold mb-4">
                  Après votre paiement :
                </p>
                <ol className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent-purple flex-shrink-0 mt-0.5" />
                    <span>Prenez une capture d'écran de votre confirmation de paiement</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent-purple flex-shrink-0 mt-0.5" />
                    <span>Envoyez-la sur WhatsApp avec votre numéro de commande</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent-purple flex-shrink-0 mt-0.5" />
                    <span>Nous confirmerons la réception et préparerons votre commande</span>
                  </li>
                </ol>
              </div>
            </section>

            {/* Delivery Section */}
            <section>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-8 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
                Livraison
              </h2>

              {/* Abidjan Delivery */}
              <div className="mb-12 pb-12 border-b border-gray-200">
                <h3 className="text-2xl font-bold text-charcoal mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Livraison Abidjan 24h
                </h3>
                <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                  <p className="text-gray-700">
                    <span className="font-semibold text-charcoal">Délai:</span> 24 heures après validation du paiement
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-charcoal">Zone:</span> Abidjan et environs
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-charcoal">Frais:</span> Gratuit pour commandes supérieures à 50,000 FCFA
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-charcoal">Mode:</span> Livraison à domicile ou retrait en boutique
                  </p>
                </div>
              </div>

              {/* International Delivery */}
              <div>
                <h3 className="text-2xl font-bold text-charcoal mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Livraison Internationale
                </h3>
                <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                  <p className="text-gray-700">
                    <span className="font-semibold text-charcoal">Partenaires:</span> DHL, Sendwave
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-charcoal">Délai:</span> 5-10 jours ouvrables selon la destination
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-charcoal">Frais:</span> Calculés selon le poids et la destination
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold text-charcoal">Suivi:</span> Numéro de suivi fourni après expédition
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column - Contact CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-charcoal text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
                Des Questions ?
              </h3>
              <p className="text-gray-300 text-sm mb-8 leading-relaxed">
                Notre équipe est disponible pour répondre à toutes vos questions sur le paiement, la livraison ou votre commande.
              </p>
              <a href="https://wa.me/your-number?text=Bonjour,%20j'ai%20une%20question%20sur%20le%20paiement%20et%20la%20livraison...">
                <Button className="w-full bg-accent-terracotta hover:bg-[#A83515] text-white font-bold uppercase flex items-center justify-center gap-2">
                  <MessageCircle size={18} />
                  Contactez-nous
                </Button>
              </a>

              {/* FAQ Section */}
              <div className="mt-12 pt-8 border-t border-gray-700">
                <h4 className="font-bold mb-4 uppercase text-sm" style={{ fontFamily: "'Syne', sans-serif" }}>
                  FAQ
                </h4>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-semibold text-accent-terracotta mb-1">Puis-je changer ma commande ?</p>
                    <p className="text-gray-400 text-xs">
                      Oui, avant la validation du paiement. Contactez-nous immédiatement.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-accent-terracotta mb-1">Quelle est la politique de retour ?</p>
                    <p className="text-gray-400 text-xs">
                      30 jours pour retour ou échange si produit défectueux.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-accent-terracotta mb-1">Acceptez-vous les paiements partiels ?</p>
                    <p className="text-gray-400 text-xs">
                      Oui, contactez-nous pour discuter d'un plan de paiement.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-charcoal text-white py-16 mt-16">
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
                <li><Link href="/galerie" className="hover:text-accent-terracotta transition">Galerie</Link></li>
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
