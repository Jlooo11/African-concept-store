import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ShoppingBag, Heart, X } from "lucide-react";

/**
 * DESIGN PHILOSOPHY: Afro-Futurist Minimalist
 * - Clean e-commerce grid with active filters
 * - Terracotta and electric purple accents for category highlights
 * - Generous whitespace and bold typography
 */

const PRODUCTS = [
  {
    id: 1,
    name: "Smart Glasses Pro",
    category: "Tech",
    price: 45000,
    image: "Tech Product 1",
  },
  {
    id: 2,
    name: "African XP T-Shirt",
    category: "Mode",
    price: 15000,
    image: "Mode Product 1",
  },
  {
    id: 3,
    name: "Wireless Earbuds",
    category: "Tech",
    price: 35000,
    image: "Tech Product 2",
  },
  {
    id: 4,
    name: "Premium Tote Bag",
    category: "Mode",
    price: 25000,
    image: "Mode Product 2",
  },
  {
    id: 5,
    name: "Portable Charger",
    category: "Gadgets",
    price: 18000,
    image: "Gadgets Product 1",
  },
  {
    id: 6,
    name: "African XP Hoodie",
    category: "Mode",
    price: 35000,
    image: "Mode Product 3",
  },
  {
    id: 7,
    name: "Smart Watch",
    category: "Tech",
    price: 55000,
    image: "Tech Product 3",
  },
  {
    id: 8,
    name: "Phone Stand",
    category: "Gadgets",
    price: 12000,
    image: "Gadgets Product 2",
  },
];

const CATEGORIES = ["Tech", "Mode", "Gadgets"];

export default function Shop() {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [cart, setCart] = useState<number[]>([]);

  const toggleFilter = (category: string) => {
    setActiveFilters((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const filteredProducts =
    activeFilters.length === 0
      ? PRODUCTS
      : PRODUCTS.filter((p) => activeFilters.includes(p.category));

  const addToCart = (productId: number) => {
    setCart((prev) => [...prev, productId]);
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
            <Link href="/shop" className="text-sm uppercase font-semibold text-accent-purple">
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
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-accent-terracotta text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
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
            Shop Lifestyle
          </h1>
          <p className="text-gray-300 text-lg">
            Tech, Mode & Gadgets - Découvrez notre sélection complète
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <h3 className="font-bold text-xl text-charcoal mb-6 uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
                Filtres
              </h3>
              <div className="space-y-3">
                {CATEGORIES.map((category) => (
                  <label
                    key={category}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={activeFilters.includes(category)}
                      onChange={() => toggleFilter(category)}
                      className="w-5 h-5 rounded border-gray-300 text-accent-purple cursor-pointer"
                    />
                    <span className="text-charcoal group-hover:text-accent-purple transition font-medium">
                      {category}
                    </span>
                  </label>
                ))}
              </div>

              {/* Active Filters Display */}
              {activeFilters.length > 0 && (
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-4 font-semibold">
                    Filtres actifs:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeFilters.map((filter) => (
                      <div
                        key={filter}
                        className="bg-accent-purple text-white px-3 py-1 rounded-full text-sm flex items-center gap-2"
                      >
                        {filter}
                        <button
                          onClick={() => toggleFilter(filter)}
                          className="hover:opacity-80 transition"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-8">
              <p className="text-gray-600">
                {filteredProducts.length} produit{filteredProducts.length !== 1 ? "s" : ""} trouvé{filteredProducts.length !== 1 ? "s" : ""}
              </p>
              <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
                <option>Trier par: Nouveauté</option>
                <option>Prix: Croissant</option>
                <option>Prix: Décroissant</option>
                <option>Populaire</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group">
                  <div className="bg-gray-100 aspect-square rounded-lg mb-4 overflow-hidden relative">
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      <span className="text-gray-400 text-sm text-center px-4">
                        {product.image}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition">
                      <Heart size={20} className="text-accent-terracotta" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs uppercase text-accent-purple font-semibold mb-1">
                        {product.category}
                      </p>
              <h3 className="font-bold text-lg text-charcoal" style={{ fontFamily: "'Syne', sans-serif" }}>
                {product.name}
              </h3>
                    </div>

                    <p className="font-bold text-accent-terracotta text-lg">
                      {product.price.toLocaleString()} FCFA
                    </p>

                    <Button
                      onClick={() => addToCart(product.id)}
                      className="w-full bg-accent-purple hover:bg-[#4F2DB4] text-white font-bold uppercase"
                    >
                      Ajouter au panier
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg mb-4">
                  Aucun produit ne correspond à votre sélection.
                </p>
                <Button
                  onClick={() => setActiveFilters([])}
                  variant="outline"
                  className="border-accent-purple text-accent-purple hover:bg-accent-purple/10"
                >
                  Réinitialiser les filtres
                </Button>
              </div>
            )}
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
    </div>
  );
}
