import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { MessageCircle, ShoppingBag, Heart, Mail, Phone, MapPin } from "lucide-react";

/**
 * DESIGN PHILOSOPHY: Afro-Futurist Minimalist
 * - Simple contact form with WhatsApp integration
 * - Google Maps integration for showroom location
 * - Clean, accessible contact information
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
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
            <Link href="/galerie" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
              Galerie
            </Link>
            <Link href="/guide" className="text-sm uppercase font-semibold hover:text-accent-purple transition">
              Guide
            </Link>
            <Link href="/contact" className="text-sm uppercase font-semibold text-accent-purple">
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
            Contact & FAQ
          </h1>
          <p className="text-gray-300 text-lg">
            Nous sommes là pour vous aider. Contactez-nous dès aujourd'hui.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-8 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
              Envoyez-nous un Message
            </h2>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                <div className="text-green-600 text-5xl mb-4">✓</div>
                <h3 className="text-2xl font-bold text-green-700 mb-2">Merci !</h3>
                <p className="text-green-600">
                  Votre message a été envoyé avec succès. Nous vous répondrons dans les 24 heures.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">
                      Nom
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple"
                    placeholder="+225 XX XXX XXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    Sujet
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple"
                    placeholder="Sujet de votre message"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple"
                    placeholder="Votre message..."
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent-purple hover:bg-[#4F2DB4] text-white font-bold uppercase py-3"
                >
                  Envoyer le Message
                </Button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              {/* Direct Contact */}
              <div>
                <h3 className="text-2xl font-bold text-charcoal mb-6 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Contact Direct
                </h3>

                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <Phone size={24} className="text-accent-terracotta flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-charcoal mb-1">Téléphone</p>
                      <p className="text-gray-600 text-sm">+225 XX XXX XXXX</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <Mail size={24} className="text-accent-purple flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-charcoal mb-1">Email</p>
                      <p className="text-gray-600 text-sm">contact@africanconcept.ci</p>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <MessageCircle size={24} className="text-accent-terracotta flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-charcoal mb-1">WhatsApp</p>
                      <p className="text-gray-600 text-sm mb-3">+225 XX XXX XXXX</p>
                      <a href="https://wa.me/your-number">
                        <Button className="bg-accent-terracotta hover:bg-[#A83515] text-white text-xs uppercase font-bold py-2 px-4">
                          Ouvrir WhatsApp
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="pt-8 border-t border-gray-200">
                <h4 className="font-bold text-charcoal mb-4 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Horaires
                </h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><span className="font-semibold text-charcoal">Lun - Ven:</span> 09:00 - 18:00</p>
                  <p><span className="font-semibold text-charcoal">Samedi:</span> 10:00 - 17:00</p>
                  <p><span className="font-semibold text-charcoal">Dimanche:</span> Fermé</p>
                </div>
              </div>

              {/* Location */}
              <div className="pt-8 border-t border-gray-200">
                <h4 className="font-bold text-charcoal mb-4 uppercase flex items-center gap-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  <MapPin size={20} />
                  Localisation
                </h4>
                <p className="text-sm text-gray-600 mb-4">
                  Cocody, Abidjan<br />
                  Côte d'Ivoire
                </p>
                <div className="bg-gray-200 rounded-lg h-48 flex items-center justify-center text-gray-500 text-sm">
                  Google Maps - Cocody, Abidjan
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-12 uppercase text-center" style={{ fontFamily: "'Syne', sans-serif" }}>
            Questions Fréquemment Posées
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* FAQ Item 1 */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg text-charcoal mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                Quel est le délai de livraison ?
              </h3>
              <p className="text-gray-600 text-sm">
                Pour Abidjan, la livraison se fait dans les 24 heures après validation du paiement. 
                Pour l'international, comptez 5-10 jours ouvrables selon la destination.
              </p>
            </div>

            {/* FAQ Item 2 */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg text-charcoal mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                Quels modes de paiement acceptez-vous ?
              </h3>
              <p className="text-gray-600 text-sm">
                Nous acceptons Wave, Orange Money et MTN Mobile Money. Les paiements sont sécurisés 
                et validés via capture d'écran sur WhatsApp.
              </p>
            </div>

            {/* FAQ Item 3 */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg text-charcoal mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                Puis-je retourner un produit ?
              </h3>
              <p className="text-gray-600 text-sm">
                Oui, vous avez 30 jours pour retourner ou échanger un produit s'il est défectueux 
                ou si vous changez d'avis.
              </p>
            </div>

            {/* FAQ Item 4 */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg text-charcoal mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                Livrez-vous à l'étranger ?
              </h3>
              <p className="text-gray-600 text-sm">
                Oui, nous livrons internationalement via DHL et Sendwave. Les frais de livraison 
                sont calculés selon le poids et la destination.
              </p>
            </div>

            {/* FAQ Item 5 */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg text-charcoal mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                Comment puis-je suivre ma commande ?
              </h3>
              <p className="text-gray-600 text-sm">
                Après expédition, vous recevrez un numéro de suivi par WhatsApp. Vous pourrez 
                suivre votre colis en temps réel.
              </p>
            </div>

            {/* FAQ Item 6 */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg text-charcoal mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                Puis-je visiter votre showroom ?
              </h3>
              <p className="text-gray-600 text-sm">
                Oui ! Nous vous accueillons sur rendez-vous à Cocody, Abidjan. Contactez-nous 
                via WhatsApp pour fixer une visite.
              </p>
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
                <li><Link href="/" className="hover:text-accent-terracotta transition">Accueil</Link></li>
                <li><Link href="/shop" className="hover:text-accent-terracotta transition">Shop</Link></li>
                <li><Link href="/galerie" className="hover:text-accent-terracotta transition">Galerie</Link></li>
                <li><Link href="/guide" className="hover:text-accent-terracotta transition">Guide d'Achat</Link></li>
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
