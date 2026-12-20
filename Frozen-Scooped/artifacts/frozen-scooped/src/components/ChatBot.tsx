import { useState, useRef, useEffect } from "react";
import { X, Send, User, Bot, Sparkles } from "lucide-react";

interface ChatMessage {
  role: "user" | "bot";
  text: string;
}

const FAQ_CHIPS = [
  "What is Frozen Scooped?",
  "How do I place an order?",
  "What flavors do you have?",
  "Do you offer delivery?",
  "What are today's offers?",
  "How do I join the Sweet Club?",
  "What are your opening hours?",
  "Do you have sugar-free options?",
  "Can I order for a party?",
  "What payment methods do you accept?",
  "How much do scoops cost?",
  "Where is your shop?",
];

function getBotResponse(input: string): string {
  const q = input.toLowerCase();

  // About the brand
  if (q.includes("what is") || q.includes("who are") || q.includes("about frozen") || q.includes("tell me about")) {
    return "Frozen Scooped is a luxury dessert boutique that feels like stepping into a soft-lit Parisian patisserie. We handcraft every scoop with the finest ingredients — from premium Belgian chocolate to Alphonso mangoes. Every flavor tells a story of care, craft, and pure indulgence.";
  }

  // How to order
  if (q.includes("how do i order") || q.includes("place order") || q.includes("buy") || q.includes("get ice cream") || q.includes("purchase")) {
    return "Ordering is simple! Browse our Menu section, click 'Add to Cart' on any flavor you love, then click the shopping bag icon in the top-right. Enter your name, phone number, and delivery address, then hit 'Place Order'. Your order is instantly confirmed and our team starts preparing it right away!";
  }

  // Cart / checkout
  if (q.includes("cart") || q.includes("checkout") || q.includes("shopping bag") || q.includes("bag")) {
    return "Click the shopping bag icon at the top-right of the page to view your cart. You can adjust quantities, remove items, or proceed to checkout. At checkout, fill in your delivery details and place your order — it's that easy!";
  }

  // Flavors / Menu
  if (q.includes("flavor") || q.includes("menu") || q.includes("products") || q.includes("what do you sell") || q.includes("what do you have") || q.includes("scoop")) {
    return "We have 15 handcrafted flavors: Strawberry Dream Cone, Belgian Chocolate Cup, Mango Sorbet Stick, Pistachio Rose Cup, Cookies & Cream Cone, Vanilla Bean Royale, Blueberry Cheesecake, Salted Caramel Swirl, Mint Chocolate Chip, Red Velvet Scoop, Raspberry Ripple, Lychee & Rose, Passion Fruit Sorbet, Watermelon Freeze, and Dark Chocolate Truffle. Browse them in the Menu section!";
  }

  // Categories
  if (q.includes("categor") || q.includes("cup") || q.includes("cone") || q.includes("stick") || q.includes("collection")) {
    return "We organize treats into 12 categories: Cup Ice Cream, Cone Ice Cream, Stick Ice Cream, Ice Cream Cakes, Chocolate Collection, Fruit Collection, Premium Collection, Kids Collection, Family Packs, Sugar-Free, Seasonal, and Limited Edition. Click any category to filter the menu!";
  }

  // Budget / Price
  if (q.includes("price") || q.includes("cost") || q.includes("how much") || q.includes("cheap") || q.includes("afford") || q.includes("budget") || q.includes("under")) {
    return "Our scoops range from ₹30 (Watermelon Freeze Stick) to ₹75 (Dark Chocolate Truffle Cup). Use the 'Shop by Budget' filters to find treats under ₹50, under ₹100, Premium picks (₹65+), or Family Packs (sticks and budget-friendly options).";
  }

  // Offers / Deals
  if (q.includes("offer") || q.includes("deal") || q.includes("discount") || q.includes("promo") || q.includes("sale") || q.includes("free") || q.includes("weekend")) {
    return "We have two sweet deals right now: (1) Buy 2 Get 1 Free on all Cup Ice Creams — this weekend only! (2) 20% Off Family Packs so you can bring the joy home. Check the Offers section for details.";
  }

  // Delivery
  if (q.includes("deliver") || q.includes("shipping") || q.includes("send") || q.includes("home delivery")) {
    return "Yes, we deliver! During checkout, just enter your delivery address (house number, street, city, and pincode) and our team will bring your ice cream right to your door. Delivery fees are calculated at checkout based on your location.";
  }

  // Pickup
  if (q.includes("pickup") || q.includes("collect") || q.includes("take away") || q.includes("store")) {
    return "You can also pick up your order from our boutique at 123 Patisserie Avenue, Parisian District. Just mention it in your delivery address or contact us after placing your order.";
  }

  // Payment
  if (q.includes("payment") || q.includes("pay") || q.includes("cash") || q.includes("card") || q.includes("online") || q.includes("upi")) {
    return "We accept all major payment methods — cash on delivery, credit/debit cards, UPI, and digital wallets. Choose your preferred method during checkout. All transactions are secure and encrypted.";
  }

  // Gift cards / vouchers
  if (q.includes("gift") || q.includes("voucher") || q.includes("present") || q.includes("gift card")) {
    return "Digital gift cards are coming very soon! You'll be able to buy them in any amount and send them to friends via email. Stay tuned — join our Sweet Club newsletter to be the first to know!";
  }

  // Loyalty / Sweet Club
  if (q.includes("loyalty") || q.includes("reward") || q.includes("points") || q.includes("member") || q.includes("sweet club") || q.includes("newsletter") || q.includes("subscribe")) {
    return "Join our Sweet Club! Scroll to the bottom and enter your email in the newsletter section. You'll get updates on new flavors, seasonal specials, and exclusive weekend offers. Members are the first to know about everything sweet!";
  }

  // Hours
  if (q.includes("hour") || q.includes("open") || q.includes("close") || q.includes("time") || q.includes("when")) {
    return "We're open every day from 10:00 AM to 10:00 PM. Weekend hours extend until 11:00 PM for those late-night sweet cravings!";
  }

  // Location / Address
  if (q.includes("location") || q.includes("address") || q.includes("where") || q.includes("find you") || q.includes("shop")) {
    return "Find us at 123 Patisserie Avenue, Parisian District, City. You can also email us at hello@frozenscooped.com for any inquiries.";
  }

  // Contact / Email
  if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("help") || q.includes("support") || q.includes("talk")) {
    return "You can reach us at hello@frozenscooped.com or visit our Contact section at the bottom of the page. We respond to all emails within 24 hours. For urgent orders, just place them directly on the website!";
  }

  // Sugar-free / Dietary
  if (q.includes("sugar free") || q.includes("sugar-free") || q.includes("diet") || q.includes("diabetic") || q.includes("calorie") || q.includes("health")) {
    return "We have a dedicated Sugar-Free category in our menu! These flavors are crafted with natural sweeteners and have lower calorie counts. Look for the Sugar-Free category tile or use the budget filter to find health-conscious options.";
  }

  // Allergens / Vegan
  if (q.includes("allerg") || q.includes("nut") || q.includes("dairy") || q.includes("vegan") || q.includes("gluten") || q.includes("lactose")) {
    return "Our menu includes both dairy and dairy-free options. Fruit sorbets like Mango, Passion Fruit, and Watermelon are naturally dairy-free. For allergen concerns with specific flavors like Pistachio Rose or Cookies & Cream, please email us at hello@frozenscooped.com and we'll provide full ingredient details.";
  }

  // Custom / Bulk / Party
  if (q.includes("custom") || q.includes("bulk") || q.includes("party") || q.includes("event") || q.includes("wedding") || q.includes("catering") || q.includes("corporate")) {
    return "We love custom orders and bulk bookings! Whether it's a birthday, wedding, or corporate event, we can create custom flavor combinations, branded packaging, and large quantities. Email us at hello@frozenscooped.com with your event details.";
  }

  // Ice cream cakes
  if (q.includes("cake") || q.includes("birthday")) {
    return "Yes, we offer Ice Cream Cakes! We can create beautiful ice cream cakes for birthdays and celebrations through custom orders. Reach out to us at hello@frozenscooped.com with your requirements.";
  }

  // Refund / Cancel
  if (q.includes("refund") || q.includes("cancel") || q.includes("return") || q.includes("money back")) {
    return "If you need to cancel or modify an order, contact us immediately at hello@frozenscooped.com. Cancellations made within 15 minutes of placing the order are fully refunded. For quality issues, we offer replacements or full refunds.";
  }

  // New flavors / seasonal
  if (q.includes("new") || q.includes("seasonal") || q.includes("coming soon") || q.includes("launch")) {
    return "We rotate seasonal flavors every quarter! Currently, our Summer specials include Watermelon Freeze and Mango Sorbet. We also launch Limited Edition flavors — watch for the 'New' and 'Summer' badges on our menu. Join the Sweet Club for first access!";
  }

  // Best seller / trending
  if (q.includes("best") || q.includes("trending") || q.includes("popular") || q.includes("recommend") || q.includes("favorite") || q.includes("must try") || q.includes("try")) {
    return "Our Best Seller is the Strawberry Dream Cone! Other must-tries include Belgian Chocolate Cup (Trending), Pistachio Rose (Premium), and Chef's Pick Blueberry Cheesecake. For something new, try Red Velvet Scoop or Raspberry Ripple!";
  }

  // Gallery
  if (q.includes("gallery") || q.includes("photo") || q.includes("picture") || q.includes("image") || q.includes("look")) {
    return "Check out our Gallery section for beautiful photos of our creations! You'll see our signature scoops, cones, and sticks. It's a feast for the eyes — scroll down or click 'Gallery' in the navigation.";
  }

  // Brand story
  if (q.includes("story") || q.includes("brand") || q.includes("history") || q.includes("started") || q.includes("founder")) {
    return "Frozen Scooped was born from a love for extraordinary flavors and unforgettable moments. We craft every scoop with the finest ingredients, handpicked from premium farms and artisan suppliers. Every flavor tells a story of care and pure indulgence.";
  }

  // Reviews
  if (q.includes("review") || q.includes("rating") || q.includes("feedback") || q.includes("customer")) {
    return "Our customers love us! Sophie M. says the Belgian Chocolate is 'absolutely divine, like stepping into a Parisian cafe.' James L. calls our Pistachio 'the best he's ever had.' And Clara T. raves about our beautiful packaging. We're rated 5 stars by thousands of happy customers!";
  }

  // Social media
  if (q.includes("instagram") || q.includes("facebook") || q.includes("social") || q.includes("follow")) {
    return "Follow us on Instagram and Facebook for daily scoops of joy! We post new flavors, behind-the-scenes crafting moments, and special flash offers. Links are in the footer at the bottom of the page.";
  }

  // Privacy / Terms
  if (q.includes("privacy") || q.includes("terms") || q.includes("policy") || q.includes("data")) {
    return "Your privacy matters to us. We only collect information needed to process your orders (name, phone, address). We never share your data with third parties. Read our full Privacy Policy and Terms of Service linked in the footer.";
  }

  // Generic fallback
  return "I'm Scoopy, your Frozen Scooped assistant! I can help you with ordering, flavors, offers, delivery, the Sweet Club, dietary options, and much more. Try asking about our menu, how to order, or current deals!";
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      text: "Hi there! I'm Scoopy, your Frozen Scooped assistant. How can I sweeten your day today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botText = getBotResponse(text);
      const botMsg: ChatMessage = { role: "bot", text: botText };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600 + Math.random() * 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[60] w-14 h-14 rounded-full shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center overflow-hidden bg-[#F8DDE3] border-2 border-[#7B5B4A]/20"
        aria-label="Open chat"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-[#7B5B4A]" />
        ) : (
          <img
            src="/chatbot-icon.png"
            alt="Chat with Scoopy"
            className="w-10 h-10 object-contain"
          />
        )}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-[60] w-[360px] max-w-[calc(100vw-48px)] h-[500px] max-h-[calc(100vh-120px)] rounded-3xl shadow-2xl overflow-hidden flex flex-col bg-white border border-[#F8DDE3] animate-in slide-in-from-bottom-4 fade-in duration-300">
          {/* Header */}
          <div className="bg-[#F8DDE3] px-5 py-4 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden shrink-0 border border-[#7B5B4A]/10">
              <img src="/chatbot-icon.png" alt="Scoopy" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <p className="font-serif font-bold text-[#7B5B4A] text-sm leading-tight">Scoopy</p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <p className="text-xs text-[#7B5B4A]/70">Frozen Scooped Assistant</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#FFF8F0]/50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === "user"
                      ? "bg-[#7B5B4A] text-white"
                      : "bg-[#F8DDE3] text-[#7B5B4A]"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>
                <div
                  className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[80%] ${
                    msg.role === "user"
                      ? "bg-[#7B5B4A] text-white rounded-br-md"
                      : "bg-white text-[#5C4033] border border-[#F8DDE3] rounded-bl-md shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full bg-[#F8DDE3] text-[#7B5B4A] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="px-4 py-2.5 rounded-2xl rounded-bl-md bg-white border border-[#F8DDE3] shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#D8B58A] animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#D8B58A] animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#D8B58A] animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* FAQ Chips - horizontal scroll, compact */}
          <div className="px-4 pt-2 pb-1 shrink-0 bg-[#FFF8F0]/50">
            <p className="text-[10px] font-semibold text-[#7B5B4A]/50 uppercase tracking-wider mb-1">Quick Questions</p>
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
              {FAQ_CHIPS.map((chip) => (
                <button
                  key={chip}
                  onClick={() => sendMessage(chip)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-[#F8DDE3]/60 text-[#7B5B4A] hover:bg-[#F8DDE3] transition-colors border border-[#F8DDE3] whitespace-nowrap shrink-0"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="px-4 py-3 border-t border-[#F8DDE3] bg-white flex gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything sweet..."
              className="flex-1 bg-[#FFF8F0] rounded-full px-4 py-2 text-sm text-[#5C4033] placeholder:text-[#7B5B4A]/40 outline-none focus:ring-2 focus:ring-[#F8DDE3] border border-[#F8DDE3]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="w-9 h-9 rounded-full bg-[#7B5B4A] text-white flex items-center justify-center hover:bg-[#5C4033] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
