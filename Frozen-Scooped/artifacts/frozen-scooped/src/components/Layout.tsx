import { useEffect, useState } from "react";
import { IceCream, ShoppingBag, Menu, X, ArrowUp, ChevronLeft, CheckCircle } from "lucide-react";
import { ChatBot } from "./ChatBot";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";

type CheckoutStep = "cart" | "checkout" | "success";

export function Layout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>("cart");
  const [orderNames, setOrderNames] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [errors, setErrors] = useState({ name: "", phone: "", address: "" });

  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, total, itemCount, clearCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset checkout step when cart closes
  useEffect(() => {
    if (!isCartOpen) {
      setTimeout(() => setCheckoutStep("cart"), 300);
    }
  }, [isCartOpen]);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Menu", href: "#menu" },
    { name: "Customize", href: "#customize" },
    { name: "Categories", href: "#categories" },
    { name: "Offers", href: "#offers" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const validateAndCheckout = () => {
    const e = { name: "", phone: "", address: "" };
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit number";
    if (!form.address.trim()) e.address = "Delivery address is required";
    setErrors(e);
    if (e.name || e.phone || e.address) return;

    const names = items.map(i => i.name);
    setOrderNames(names);
    clearCart();
    setCheckoutStep("success");
    setForm({ name: "", phone: "", address: "" });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-background selection:bg-primary selection:text-primary-foreground">
      {/* Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-nav py-3" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("#hero")}>
            <div className="bg-primary/20 p-2 rounded-full text-foreground">
              <IceCream size={24} />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight text-foreground">Frozen Scooped</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              className="relative p-2 text-foreground hover:bg-primary/10 rounded-full transition-colors"
              onClick={() => { setIsCartOpen(true); setCheckoutStep("cart"); }}
              data-testid="button-cart"
            >
              <ShoppingBag size={24} />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 bg-secondary text-secondary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1 -translate-y-1">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <span className="font-serif font-bold text-xl">Frozen Scooped</span>
            <button onClick={() => setMobileMenuOpen(false)} className="p-2"><X /></button>
          </div>
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-lg font-medium text-left p-2 hover:bg-primary/10 rounded-lg"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Cart / Checkout Sheet */}
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent className="w-full sm:max-w-md flex flex-col bg-card border-l-border">

          {/* ── CART VIEW ── */}
          {checkoutStep === "cart" && (
            <>
              <SheetHeader>
                <SheetTitle className="font-serif text-2xl">Your Indulgence</SheetTitle>
              </SheetHeader>

              <ScrollArea className="flex-1 -mx-6 px-6 mt-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-40 text-center space-y-4">
                    <IceCream size={48} className="text-muted-foreground/50" />
                    <p className="text-muted-foreground">Your cart is feeling a bit lonely.</p>
                    <Button variant="outline" onClick={() => { setIsCartOpen(false); scrollTo("#menu"); }}>
                      Explore Menu
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-20 h-20 rounded-xl bg-primary/20 overflow-hidden shrink-0">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center"><IceCream className="text-primary" /></div>
                          )}
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-medium text-foreground">{item.name}</h4>
                              <p className="text-sm text-muted-foreground">{item.flavor}{item.isCustom && item.toppings && item.toppings.length > 0 ? ` + ${item.toppings.join(", ")}` : ""}</p>
                            </div>
                            <span className="font-semibold">₹{item.price}</span>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-3 bg-background rounded-full px-2 py-1 border border-border">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center hover:text-primary">-</button>
                              <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center hover:text-primary">+</button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="text-xs text-destructive hover:underline">Remove</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>

              {items.length > 0 && (
                <div className="pt-6 mt-auto border-t border-border space-y-4">
                  <div className="flex justify-between items-center text-lg font-medium">
                    <span>Subtotal</span>
                    <span>₹{total}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Taxes and delivery calculated at checkout</p>
                  <Button
                    data-testid="button-checkout"
                    className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-full h-12 text-lg"
                    onClick={() => setCheckoutStep("checkout")}
                  >
                    Proceed to Checkout
                  </Button>
                </div>
              )}
            </>
          )}

          {/* ── CHECKOUT FORM VIEW ── */}
          {checkoutStep === "checkout" && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-3">
                  <button onClick={() => setCheckoutStep("cart")} className="p-1 rounded-full hover:bg-primary/10 transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                  <SheetTitle className="font-serif text-2xl">Delivery Details</SheetTitle>
                </div>
              </SheetHeader>

              <ScrollArea className="flex-1 -mx-6 px-6 mt-6">
                <div className="space-y-6">
                  {/* Order summary */}
                  <div className="bg-primary/10 rounded-2xl p-4 space-y-2">
                    <p className="text-sm font-semibold text-foreground/70 uppercase tracking-wide">Your Order</p>
                    {items.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.name}{item.isCustom && item.toppings && item.toppings.length > 0 ? ` (${item.toppings.join(", ")})` : ""} × {item.quantity}</span>
                        <span className="font-medium">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                    <Separator className="my-2" />
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span>₹{total}</span>
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="checkout-name">Full Name</Label>
                      <Input
                        id="checkout-name"
                        data-testid="input-name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        className={`rounded-xl h-12 ${errors.name ? "border-destructive" : ""}`}
                      />
                      {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="checkout-phone">Phone Number</Label>
                      <Input
                        id="checkout-phone"
                        data-testid="input-phone"
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                        className={`rounded-xl h-12 ${errors.phone ? "border-destructive" : ""}`}
                      />
                      {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="checkout-address">Delivery Address</Label>
                      <Input
                        id="checkout-address"
                        data-testid="input-address"
                        placeholder="House no., Street, City, Pincode"
                        value={form.address}
                        onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                        className={`rounded-xl h-12 ${errors.address ? "border-destructive" : ""}`}
                      />
                      {errors.address && <p className="text-xs text-destructive">{errors.address}</p>}
                    </div>
                  </div>
                </div>
              </ScrollArea>

              <div className="pt-6 mt-auto border-t border-border">
                <Button
                  data-testid="button-place-order"
                  className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-full h-12 text-lg"
                  onClick={validateAndCheckout}
                >
                  Place Order
                </Button>
              </div>
            </>
          )}

          {/* ── SUCCESS VIEW ── */}
          {checkoutStep === "success" && (
            <div className="flex flex-col items-center justify-center flex-1 text-center space-y-6 px-4">
              <div className="w-20 h-20 bg-mint/20 rounded-full flex items-center justify-center">
                <CheckCircle size={48} className="text-green-500" />
              </div>
              <div className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-foreground">Thank You!</h2>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Your order for{" "}
                  <strong>{orderNames.join(", ")}</strong>{" "}
                  is now ongoing. We'll have it ready for you shortly.
                </p>
              </div>
              <div className="bg-primary/20 rounded-2xl p-4 w-full text-left space-y-1">
                <p className="text-xs text-foreground/50 uppercase tracking-wide font-semibold">What happens next?</p>
                <p className="text-sm text-foreground/80">Our team is preparing your order. You'll receive a confirmation shortly.</p>
              </div>
              <Button
                className="rounded-full bg-foreground text-background hover:bg-foreground/90 px-8 h-12"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Shopping
              </Button>
            </div>
          )}

        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#3D2318] text-white/90 pt-16 pb-8 border-t-4 border-primary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4 md:col-span-2">
              <div className="flex items-center gap-2">
                <IceCream size={28} className="text-primary" />
                <span className="font-serif font-bold text-2xl tracking-tight text-white">Frozen Scooped</span>
              </div>
              <p className="text-white/70 max-w-sm">
                A luxury dessert boutique that feels like stepping into a soft-lit Parisian patisserie where every scoop is an occasion.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif font-bold text-lg text-primary">Quick Links</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollTo("#hero")} className="hover:text-primary transition-colors">Home</button></li>
                <li><button onClick={() => scrollTo("#menu")} className="hover:text-primary transition-colors">Our Menu</button></li>
                <li><button onClick={() => scrollTo("#about")} className="hover:text-primary transition-colors">Brand Story</button></li>
                <li><button onClick={() => scrollTo("#contact")} className="hover:text-primary transition-colors">Contact Us</button></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif font-bold text-lg text-primary">Contact</h4>
              <ul className="space-y-2 text-white/70">
                <li>123 Patisserie Avenue</li>
                <li>Parisian District, City</li>
                <li>hello@frozenscooped.com</li>
              </ul>
            </div>
          </div>

          <Separator className="bg-white/10 mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
            <p>&copy; {new Date().getFullYear()} Frozen Scooped. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 left-6 flex flex-col gap-3 z-40">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`bg-foreground text-background p-3 rounded-full shadow-lg hover:scale-110 transition-all ${scrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
          data-testid="button-back-to-top"
        >
          <ArrowUp size={24} />
        </button>
      </div>

      <ChatBot />
    </div>
  );
}
