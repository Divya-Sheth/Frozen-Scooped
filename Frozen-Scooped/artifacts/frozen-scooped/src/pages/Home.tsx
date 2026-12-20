import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Heart, MapPin, Mail, ChevronRight, Clock, Instagram, Facebook, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

// --- Mock Data ---
const PRODUCTS = [
  { id: "1",  name: "Strawberry Dream Cone",      price: 45, flavor: "Strawberry",      format: "Cone",  badge: "Best Seller", image: "/product-1.png", desc: "Fresh strawberries blended with rich cream." },
  { id: "2",  name: "Belgian Chocolate Cup",       price: 55, flavor: "Chocolate",       format: "Cup",   badge: "Trending",    image: "/product-2.png", desc: "Dark Belgian cocoa for pure indulgence." },
  { id: "3",  name: "Mango Sorbet Stick",          price: 35, flavor: "Mango",           format: "Stick", badge: "New",         image: "/product-3.png", desc: "Real Alphonso mangoes, refreshingly light." },
  { id: "4",  name: "Pistachio Rose Cup",          price: 65, flavor: "Pistachio",       format: "Cup",   badge: "Premium",     image: "/product-4.png", desc: "Roasted pistachios with a hint of Persian rose." },
  { id: "5",  name: "Cookies & Cream Cone",        price: 50, flavor: "Chocolate",       format: "Cone",  badge: undefined,     image: "/product-5.png", desc: "Crunchy chocolate cookies folded into vanilla." },
  { id: "6",  name: "Vanilla Bean Royale",         price: 60, flavor: "Vanilla",         format: "Cup",   badge: undefined,     image: "/product-6.png", desc: "Classic Madagascan vanilla bean." },
  { id: "7",  name: "Blueberry Cheesecake Scoop",  price: 70, flavor: "Blueberry",       format: "Cup",   badge: "Chef's Pick", image: "/product-7.png", desc: "Cream cheese ice cream swirled with blueberry compote." },
  { id: "8",  name: "Salted Caramel Swirl",        price: 55, flavor: "Caramel",         format: "Cone",  badge: undefined,     image: "/product-8.png", desc: "Sweet cream with ribbons of salted caramel." },
  { id: "9",  name: "Mint Chocolate Chip",         price: 45, flavor: "Mint",            format: "Cup",   badge: undefined,     image: "/product-9.png",  desc: "Cool mint cream scattered with dark chocolate chips." },
  { id: "10", name: "Red Velvet Scoop",            price: 65, flavor: "Red Velvet",      format: "Cup",   badge: "New",         image: "/product-10.png", desc: "Rich red velvet cake pieces in sweet cream cheese ice cream." },
  { id: "11", name: "Raspberry Ripple Cup",        price: 48, flavor: "Raspberry",       format: "Cup",   badge: "New",         image: "/product-11.png", desc: "Tangy wild raspberries swirled through creamy vanilla." },
  { id: "12", name: "Lychee & Rose Stick",         price: 38, flavor: "Lychee",          format: "Stick", badge: undefined,     image: "/product-12.png", desc: "Delicate lychee with a whisper of rose water." },
  { id: "13", name: "Passion Fruit Sorbet",        price: 42, flavor: "Passion Fruit",   format: "Cup",   badge: undefined,     image: "/product-13.png", desc: "Vibrant tropical passion fruit, perfectly tart and sweet." },
  { id: "14", name: "Watermelon Freeze Stick",     price: 30, flavor: "Watermelon",      format: "Stick", badge: "Summer",      image: "/product-14.png", desc: "Chilled watermelon juice frozen to a refreshing popsicle." },
  { id: "15", name: "Dark Chocolate Truffle Cup",  price: 75, flavor: "Dark Chocolate",  format: "Cup",   badge: "Premium",     image: "/product-2.png", desc: "Intense 70% dark chocolate with truffle ganache ribbons." },
  { id: "16", name: "Premium Family Box (6 Cups)", price: 180, flavor: "Assorted",        format: "Box",   badge: "Family Pack", image: "/family-pack-1.png", desc: "A beautiful gift box with 6 handcrafted cup ice creams — perfect for sharing." },
  { id: "17", name: "Assorted Joy Box (8 Pcs)",  price: 220, flavor: "Assorted",        format: "Box",   badge: "Family Pack", image: "/family-pack-2.png", desc: "8 assorted artisanal ice creams in an elegant patisserie gift box." },
];

const CATEGORIES = [
  { name: "Cup Ice Cream", image: "/product-2.png" },
  { name: "Cone Ice Cream", image: "/product-1.png" },
  { name: "Stick Ice Cream", image: "/product-3.png" },
  { name: "Ice Cream Cakes", image: "/product-7.png" },
  { name: "Chocolate Collection", image: "/product-5.png" },
  { name: "Fruit Collection", image: "/product-3.png" },
  { name: "Premium Collection", image: "/product-4.png" },
  { name: "Kids Collection", image: "/product-1.png" },
  { name: "Family Packs", image: "/family-pack-1.png" },
  { name: "Sugar-Free", image: "/product-8.png" },
  { name: "Seasonal", image: "/product-7.png" },
  { name: "Limited Edition", image: "/product-4.png" }
];

const REVIEWS = [
  { name: "Sophie M.", rating: 5, text: "The Belgian Chocolate is absolutely divine. Like stepping into a Parisian café!" },
  { name: "James L.", rating: 5, text: "Best Pistachio ice cream I've ever had. So creamy and authentic." },
  { name: "Clara T.", rating: 5, text: "Beautiful packaging, incredible taste. The Strawberry Dream is a must-try." }
];

const FRUIT_FLAVORS = ["Strawberry", "Mango", "Blueberry", "Raspberry", "Lychee", "Passion Fruit", "Watermelon", "Cherry", "Peach", "Kiwi", "Guava", "Pineapple"];

const CATEGORY_FILTER: Record<string, (p: typeof PRODUCTS[0]) => boolean> = {
  "Cup Ice Cream":         (p) => p.format === "Cup",
  "Cone Ice Cream":        (p) => p.format === "Cone",
  "Stick Ice Cream":       (p) => p.format === "Stick",
  "Chocolate Collection":  (p) => p.flavor.toLowerCase().includes("chocolate"),
  "Fruit Collection":      (p) => FRUIT_FLAVORS.some(f => p.flavor.toLowerCase().includes(f.toLowerCase())),
  "Premium Collection":    (p) => p.badge === "Premium" || p.price >= 65,
  "Kids Collection":       (p) => p.price <= 40,
  "Ice Cream Cakes":       () => true,
  "Family Packs":          (p) => p.format === "Box",
  "Sugar-Free":            () => true,
  "Seasonal":              (p) => p.badge === "Summer" || p.flavor === "Watermelon" || p.flavor === "Mango",
  "Limited Edition":       (p) => p.badge === "New" || p.badge === "Chef's Pick",
};

const BUDGET_FILTER: Record<string, (p: typeof PRODUCTS[0]) => boolean> = {
  "All":         () => true,
  "Under ₹50":   (p) => p.price < 50,
  "Under ₹100":  (p) => p.price < 100,
  "Premium":     (p) => p.price >= 65,
  "Family Packs":(p) => p.format === "Box",
};

// ── Customizer Component ──

const BASE_FLAVORS = [
  { id: "b1", name: "Strawberry Dream",    price: 45, image: "/product-1.png" },
  { id: "b2", name: "Belgian Chocolate",   price: 55, image: "/product-2.png" },
  { id: "b3", name: "Mango Sorbet",        price: 35, image: "/product-3.png" },
  { id: "b4", name: "Pistachio Rose",      price: 65, image: "/product-4.png" },
  { id: "b5", name: "Cookies & Cream",     price: 50, image: "/product-5.png" },
  { id: "b6", name: "Vanilla Bean Royale", price: 60, image: "/product-6.png" },
  { id: "b7", name: "Blueberry Cheesecake",price: 70, image: "/product-7.png" },
  { id: "b8", name: "Salted Caramel",      price: 55, image: "/product-8.png" },
  { id: "b9", name: "Mint Chocolate Chip", price: 45, image: "/product-9.png" },
  { id: "b10", name: "Red Velvet",         price: 65, image: "/product-10.png" },
  { id: "b11", name: "Raspberry Ripple",   price: 48, image: "/product-11.png" },
  { id: "b12", name: "Lychee & Rose",      price: 38, image: "/product-12.png" },
];

const TOPPINGS = [
  { id: "t1", name: "Choco Chips",    price: 20, image: "/topping-choco-chips.png" },
  { id: "t2", name: "Candy Gems",     price: 15, image: "/topping-gems.png" },
  { id: "t3", name: "Rainbow Sprinkles", price: 10, image: "/topping-sprinkles.png" },
  { id: "t4", name: "Mixed Nuts",     price: 25, image: "/topping-nuts.png" },
  { id: "t5", name: "Caramel Drizzle",price: 18, image: "/topping-caramel.png" },
];

function CustomizerSection() {
  const { addToCart } = useCart();
  const [selectedFlavor, setSelectedFlavor] = useState<string | null>(null);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);

  const flavor = BASE_FLAVORS.find((b) => b.id === selectedFlavor);

  const toggleTopping = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const toppingTotal = selectedToppings.reduce(
    (sum, tid) => sum + (TOPPINGS.find((t) => t.id === tid)?.price || 0),
    0
  );
  const total = (flavor?.price || 0) + toppingTotal;

  const handleAddToCart = () => {
    if (!flavor) return;
    const toppingNames = selectedToppings.map(
      (tid) => TOPPINGS.find((t) => t.id === tid)?.name || ""
    );
    addToCart({
      id: `custom-${flavor.id}-${selectedToppings.join("-")}`,
      name: `Custom: ${flavor.name}`,
      price: total,
      image: flavor.image,
      flavor: flavor.name,
      toppings: toppingNames,
      isCustom: true,
    });
    setSelectedFlavor(null);
    setSelectedToppings([]);
  };

  return (
    <section id="customize" className="py-24 bg-[#FFF8F0]">
      <div className="container px-4">
        <div className="text-center mb-12 space-y-3">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#5C4033]">Create Your Own</h2>
          <p className="text-[#7B5B4A]/80 max-w-xl mx-auto text-lg">
            Pick your favorite flavor and pile on the toppings. Your scoop, your rules.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* LEFT: Flavor Selection */}
          <div className="space-y-6">
            <h3 className="text-xl font-serif font-bold text-[#5C4033]">Step 1: Choose a Base Flavor</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {BASE_FLAVORS.map((f) => {
                const isActive = selectedFlavor === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFlavor(isActive ? null : f.id)}
                    className={`relative rounded-2xl overflow-hidden aspect-square p-3 text-left transition-all duration-300 border-2 ${
                      isActive
                        ? "border-[#7B5B4A] shadow-lg scale-[1.02]"
                        : "border-transparent hover:shadow-md"
                    }`}
                    style={{ background: "#F8DDE3" }}
                  >
                    <img
                      src={f.image}
                      alt={f.name}
                      className="w-full h-[60%] object-contain mx-auto"
                    />
                    <div className="mt-2">
                      <p className="text-sm font-bold text-[#5C4033] leading-tight">{f.name}</p>
                      <p className="text-xs text-[#7B5B4A]/70">₹{f.price}</p>
                    </div>
                    {isActive && (
                      <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#7B5B4A] text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Toppings + Preview */}
          <div className="space-y-6">
            <h3 className="text-xl font-serif font-bold text-[#5C4033]">Step 2: Add Toppings</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TOPPINGS.map((t) => {
                const isActive = selectedToppings.includes(t.id);
                return (
                  <button
                    key={t.id}
                    onClick={() => toggleTopping(t.id)}
                    className={`relative rounded-2xl overflow-hidden p-3 text-center transition-all duration-300 border-2 ${
                      isActive
                        ? "border-[#7B5B4A] shadow-lg scale-[1.02] bg-white"
                        : "border-transparent hover:shadow-md bg-white/60"
                    }`}
                  >
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-14 h-14 object-contain mx-auto"
                    />
                    <p className="text-sm font-bold text-[#5C4033] mt-1">{t.name}</p>
                    <p className="text-xs text-[#7B5B4A]/70">+₹{t.price}</p>
                    {isActive && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#7B5B4A] text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Order Preview */}
            <div className="bg-white rounded-3xl p-6 border border-[#F8DDE3] shadow-sm">
              <h4 className="font-serif font-bold text-[#5C4033] mb-3">Your Creation</h4>
              {flavor ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img src={flavor.image} alt={flavor.name} className="w-12 h-12 rounded-full object-cover border border-[#F8DDE3]" />
                    <div>
                      <p className="font-medium text-[#5C4033] text-sm">{flavor.name}</p>
                      <p className="text-xs text-[#7B5B4A]/70">Base ₹{flavor.price}</p>
                    </div>
                  </div>
                  {selectedToppings.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedToppings.map((tid) => {
                        const t = TOPPINGS.find((x) => x.id === tid);
                        return (
                          <span key={tid} className="inline-flex items-center gap-1 text-xs bg-[#F8DDE3] text-[#7B5B4A] px-2.5 py-1 rounded-full">
                            <img src={t?.image} alt="" className="w-3 h-3 object-contain" />
                            {t?.name} (+₹{t?.price})
                          </span>
                        );
                      })}
                    </div>
                  )}
                  <div className="border-t border-[#F8DDE3] pt-3 flex justify-between items-center">
                    <span className="font-bold text-[#5C4033]">Total</span>
                    <span className="font-bold text-[#5C4033] text-lg">₹{total}</span>
                  </div>
                  <Button
                    className="w-full rounded-full bg-[#7B5B4A] text-white hover:bg-[#5C4033] h-12"
                    onClick={handleAddToCart}
                  >
                    <Plus className="w-4 h-4 mr-2" /> Add to Cart
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-[#7B5B4A]/60 text-center py-4">
                  Select a base flavor to start building your creation.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const { addToCart } = useCart();
  const [activeBudget, setActiveBudget] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail("");
  };

  const filteredProducts = PRODUCTS.filter(p => {
    const passesCategory = selectedCategory
      ? (CATEGORY_FILTER[selectedCategory]?.(p) ?? true)
      : true;
    const passesBudget = BUDGET_FILTER[activeBudget]?.(p) ?? true;
    return passesCategory && passesBudget;
  });

  const handleCategoryClick = (catName: string) => {
    const next = selectedCategory === catName ? null : catName;
    setSelectedCategory(next);
    setActiveBudget("All");
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBudgetClick = (budget: string) => {
    setActiveBudget(budget);
    setSelectedCategory(null);
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background/90 z-10" />
          <img 
            src="/hero.png" 
            alt="Premium Ice Cream" 
            className="w-full h-full object-cover object-center blur-[2px] scale-105"
          />
        </div>
        
        <div className="container relative z-20 px-4 flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/80 border border-primary text-foreground text-sm font-medium backdrop-blur-sm"
          >
            <Star className="w-4 h-4 text-primary fill-primary" /> Premium Handcrafted Ice Cream
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold font-serif text-foreground leading-tight"
          >
            Every Scoop Brings <br/> <span className="text-primary italic">Happiness</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-foreground/80 max-w-2xl"
          >
            Experience the luxury of artisanal flavors. Handcrafted daily with the finest ingredients, served in a warm, indulgent ambiance.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <Button size="lg" className="rounded-full bg-foreground text-background hover:bg-foreground/90 h-14 px-8 text-lg" onClick={() => document.getElementById('menu')?.scrollIntoView({behavior: 'smooth'})}>
              Explore Menu
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-primary text-foreground hover:bg-primary/10 h-14 px-8 text-lg" onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
              Contact Us
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED SECTION / MENU */}
      <section id="menu" className="py-24 bg-background">
        <div className="container px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Our Signature Collection</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">Discover our most loved flavors, crafted with passion and premium ingredients.</p>
            {(selectedCategory || activeBudget !== "All") && (
              <div className="inline-flex items-center gap-2 bg-primary/30 border border-primary rounded-full px-5 py-2 text-sm font-medium text-foreground">
                <span>
                  Showing:{" "}
                  <strong>
                    {[selectedCategory, activeBudget !== "All" ? activeBudget : null].filter(Boolean).join(" · ")}
                  </strong>
                </span>
                <button
                  onClick={() => { setSelectedCategory(null); setActiveBudget("All"); }}
                  className="ml-1 w-5 h-5 rounded-full bg-foreground/20 hover:bg-foreground/40 flex items-center justify-center transition-colors text-xs leading-none"
                  aria-label="Clear filter"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          <div key={`${selectedCategory}-${activeBudget}`} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.length === 0 && (
              <div className="col-span-4 text-center py-16 text-foreground/50">
                <p className="text-lg">No products found for this filter.</p>
                <button className="mt-4 underline text-sm" onClick={() => { setSelectedCategory(null); setActiveBudget("All"); }}>Show all products</button>
              </div>
            )}
            {filteredProducts.map((product, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={product.id}
              >
                <Card className="group overflow-hidden rounded-3xl border-border bg-card hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-square bg-primary/10 p-6 flex items-center justify-center">
                    {product.badge && (
                      <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground hover:bg-secondary border-none px-3 py-1">
                        {product.badge}
                      </Badge>
                    )}
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover rounded-full shadow-lg group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-primary uppercase tracking-wider">{product.flavor} • {product.format}</p>
                        <h3 className="text-lg font-bold font-serif text-foreground leading-tight">{product.name}</h3>
                      </div>
                      <span className="text-lg font-bold text-foreground bg-primary/20 px-3 py-1 rounded-full">₹{product.price}</span>
                    </div>
                    <p className="text-sm text-foreground/70 mt-2 mb-6 line-clamp-2">{product.desc}</p>
                    <Button 
                      className="w-full rounded-full bg-background border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors h-12"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CREATE YOUR OWN */}
      <CustomizerSection />

      {/* 3. CATEGORIES */}
      <section id="categories" className="py-24 bg-card border-y border-border/50">
        <div className="container px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Explore by Category</h2>
              <p className="text-foreground/70">Find exactly what you're craving.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.name;
              return (
                <div
                  key={cat.name}
                  data-testid={`category-${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => handleCategoryClick(cat.name)}
                  className={`group relative rounded-2xl overflow-hidden aspect-square bg-muted flex items-center justify-center p-6 text-center cursor-pointer transition-all duration-300 ${isActive ? "ring-4 ring-foreground/50 shadow-xl scale-[1.03]" : "hover:shadow-lg"}`}
                >
                  <div className="absolute inset-0 z-0">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className={`absolute inset-0 transition-colors z-10 ${isActive ? "bg-primary/50" : "bg-primary/20 group-hover:bg-primary/40"}`} />
                  <div className="relative z-20 flex flex-col items-center gap-2">
                    <h3 className="font-serif font-bold text-xl text-foreground group-hover:scale-110 transition-transform">{cat.name}</h3>
                    {isActive && <span className="text-xs bg-foreground/80 text-background rounded-full px-3 py-0.5">Active — tap to clear</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BUDGET FILTER (Static mock for design) */}
      <section id="budget" className="py-16 bg-background">
        <div className="container px-4 text-center space-y-8">
          <h2 className="text-2xl font-serif font-bold">Shop by Budget</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['All', 'Under ₹50', 'Under ₹100', 'Premium', 'Family Packs'].map(budget => (
              <Button 
                key={budget}
                variant={activeBudget === budget ? "default" : "outline"}
                className={`rounded-full px-6 ${activeBudget === budget ? 'bg-foreground text-background' : 'border-border text-foreground hover:bg-primary/10'}`}
                onClick={() => handleBudgetClick(budget)}
                data-testid={`budget-${budget.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`}
              >
                {budget}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OFFERS */}
      <section id="offers" className="py-24 bg-primary/20">
        <div className="container px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Sweet Deals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-card p-8 flex flex-col justify-center items-start border border-border/50 relative overflow-hidden h-64 group cursor-pointer">
              <div className="absolute inset-0 z-0">
                <img src="/product-4.png" alt="Offer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-30" />
                <div className="absolute inset-0 bg-background/80" />
              </div>
              <div className="relative z-10 max-w-[60%]">
                <Badge className="bg-secondary text-secondary-foreground mb-4">Weekend Special</Badge>
                <h3 className="text-3xl font-serif font-bold mb-2">Buy 2 Get 1 Free</h3>
                <p className="text-foreground/80 mb-6">On all Cup Ice Creams this weekend.</p>
                <Button className="rounded-full bg-foreground text-background" onClick={() => handleCategoryClick("Cup Ice Cream")}>Shop Now</Button>
              </div>
            </div>
            
            <div className="rounded-3xl bg-[#7B5B4A] text-white p-8 flex flex-col justify-center items-start relative overflow-hidden h-64 group cursor-pointer">
              <div className="absolute inset-0 z-0">
                <img src="/product-6.png" alt="Offer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-20" />
                <div className="absolute inset-0 bg-[#7B5B4A]/80" />
              </div>
              <div className="relative z-10 max-w-[60%]">
                <Badge className="bg-white/20 text-white hover:bg-white/30 mb-4 border-none">Family Combo</Badge>
                <h3 className="text-3xl font-serif font-bold mb-2">20% Off Family Packs</h3>
                <p className="text-white/80 mb-6">Bring the joy home to your loved ones.</p>
                <Button className="rounded-full bg-white text-[#7B5B4A] hover:bg-white/90" onClick={() => handleBudgetClick("Family Packs")}>Grab Offer</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6.5 GALLERY */}
      <section id="gallery" className="py-24 bg-card border-y border-border/50">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">A Feast for the Eyes</h2>
            <p className="text-foreground/70">Moments of joy from our patisserie.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden group cursor-pointer">
                <img 
                  src={`/product-${i}.png`} 
                  alt={`Gallery ${i}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ABOUT */}
      <section id="about" className="py-24 bg-background overflow-hidden">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 space-y-6 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary rounded-full blur-3xl opacity-50" />
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground relative z-10">Crafting Moments of Pure Indulgence</h2>
              <p className="text-lg text-foreground/80 leading-relaxed relative z-10">
                Frozen Scooped was born from a love for extraordinary flavors and unforgettable moments. We craft every scoop with the finest ingredients, handpicked from premium farms and artisan suppliers. 
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed relative z-10">
                From our signature Belgian Chocolate to our seasonal Mango Sorbet, every flavor tells a story of care, craft, and pure indulgence. Step into our world and let us serve you happiness in a cone.
              </p>
              <Button variant="outline" className="rounded-full mt-4" onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}>Show Our Best <ChevronRight className="w-4 h-4 ml-2"/></Button>
            </div>
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden">
                <img 
                  src="/about.png" 
                  alt="Ice Cream Crafting" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. REVIEWS */}
      <section className="py-24 bg-card border-y border-border/50">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Loved by Thousands</h2>
            <p className="text-foreground/70">Don't just take our word for it.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <Card key={i} className="bg-background border-none shadow-sm rounded-3xl p-8">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-[#D8B58A] text-[#D8B58A]" />)}
                </div>
                <p className="text-lg italic text-foreground/90 mb-8">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center font-bold text-primary-foreground">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold font-serif">{review.name}</p>
                    <p className="text-sm text-foreground/60">Verified Customer</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER */}
      <section className="py-20 bg-foreground text-background">
        <div className="container px-4 max-w-4xl mx-auto text-center space-y-8">
          <Heart className="w-12 h-12 mx-auto text-primary" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold">Join the Sweet Club</h2>
          <p className="text-background/80 text-lg">Subscribe to get updates on new flavors, seasonal specials, and exclusive weekend offers.</p>
          {newsletterDone ? (
            <div className="flex flex-col items-center gap-3 py-4">
              <div className="w-14 h-14 rounded-full bg-primary/30 flex items-center justify-center">
                <Heart className="w-7 h-7 text-primary fill-primary" />
              </div>
              <p className="text-xl font-serif font-bold text-background">Now you are in our club!</p>
              <p className="text-background/70 text-sm">You'll be the first to know about new flavors and sweet surprises.</p>
              <button className="text-xs underline text-background/50 mt-1" onClick={() => setNewsletterDone(false)}>Subscribe another email</button>
            </div>
          ) : (
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={handleSubscribe}>
              <Input
                type="email"
                required
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                className="rounded-full h-12 bg-background/10 border-background/20 text-background placeholder:text-background/50 focus-visible:ring-primary"
                data-testid="input-newsletter-email"
              />
              <Button type="submit" className="rounded-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 px-8" data-testid="button-subscribe">Subscribe</Button>
            </form>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-background">
        <div className="container px-4 max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-3">Visit Us</h2>
            <p className="text-foreground/70">We'd love to see you — come in for a scoop.</p>
          </div>
          <Card className="bg-card border-none rounded-3xl p-10 space-y-7 shadow-sm">
            <div className="flex items-start gap-5">
              <div className="p-3 bg-primary/20 rounded-full text-foreground shrink-0"><MapPin className="w-6 h-6" /></div>
              <div>
                <h4 className="font-bold text-lg">Location</h4>
                <p className="text-foreground/70 mt-1">123 Patisserie Avenue,<br/>Parisian District, City 400001</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="p-3 bg-primary/20 rounded-full text-foreground shrink-0"><Clock className="w-6 h-6" /></div>
              <div>
                <h4 className="font-bold text-lg">Opening Hours</h4>
                <p className="text-foreground/70 mt-1">Monday – Sunday: 10:00 AM – 11:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="p-3 bg-primary/20 rounded-full text-foreground shrink-0"><Mail className="w-6 h-6" /></div>
              <div>
                <h4 className="font-bold text-lg">Email</h4>
                <p className="text-foreground/70 mt-1">hello@frozenscooped.com</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="p-3 bg-primary/20 rounded-full text-foreground shrink-0 flex gap-1">
                <Instagram className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Follow Us</h4>
                <div className="flex gap-4 mt-1">
                  <a href="#" className="text-foreground/70 hover:text-foreground transition-colors flex items-center gap-1"><Instagram className="w-4 h-4" /> Instagram</a>
                  <a href="#" className="text-foreground/70 hover:text-foreground transition-colors flex items-center gap-1"><Facebook className="w-4 h-4" /> Facebook</a>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

    </div>
  );
}
