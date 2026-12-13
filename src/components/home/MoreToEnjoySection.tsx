import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CakeSlice, Clock3, MapPin, Utensils } from "lucide-react";
import { buildGeneralWhatsAppUrl, buildWhatsAppOrderUrl } from "@/lib/whatsapp";
import { BUSINESS_CONFIG } from "@/config/business";

const foodMenu = [
  {
    title: "Burgers",
    items: ["Classic Veg · Rs 120", "Aloo Tikki · Rs 100", "Cheese · Rs 150", "Double Patty · Rs 220"],
  },
  {
    title: "Pizza",
    items: ["Margherita · Rs 250", "Paneer · Rs 280", "Paneer Tikka · Rs 300", "Veg · Rs 250", "Veg Overload · Rs 320"],
  },
  {
    title: "Sandwiches",
    items: ["Veg Cheese · Rs 120", "Paneer · Rs 150", "Paneer with Cheese · Rs 180"],
  },
  {
    title: "Drinks",
    items: ["Iced Coffee · Rs 120", "Chocolate Shake · Rs 130", "Strawberry Shake · Rs 130", "Mix Shake · Rs 140", "Banana Shake · Rs 120"],
  },
];

const foodMenuWhatsApp = buildWhatsAppOrderUrl(
  `Hello ${BUSINESS_CONFIG.brandName}! I would like to ask about the food menu and today's availability.`
);

const cakes = [
  { name: "Vanilla", price: "Rs 650–800" },
  { name: "Chocolate", price: "Rs 800–1,200" },
  { name: "Strawberry", price: "Rs 750–1,000" },
  { name: "Black Forest", price: "Rs 600–1,100" },
  { name: "White Forest", price: "Rs 600–1,000" },
  { name: "Pineapple", price: "Rs 600–1,000" },
  { name: "Blueberry", price: "Rs 1,000–1,200" },
  { name: "Orange", price: "Rs 650–900" },
  { name: "Oreo", price: "Rs 900–1,200" },
  { name: "Butterscotch", price: "Rs 750–1,100" },
  { name: "Red Velvet", price: "Rs 900–1,200" },
  { name: "Fruit", price: "Rs 750–1,400" },
  { name: "Rasmalai", price: "Rs 800–1,500" },
];

export function MoreToEnjoySection() {
  return (
    <section id="more-to-enjoy" className="scroll-mt-28 overflow-hidden bg-white/55 text-[#302b43] backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12">
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#f5c3cc] bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#c54d63]">
              <Utensils className="h-3.5 w-3.5" aria-hidden="true" /> More to love
            </p>
            <h2 className="heading-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Groceries are just the <span className="text-[#e94d67]">beginning.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#716b70] sm:text-base">
              Make room for a treat. Go Basket also brings hot bites, cool drinks, and celebration cakes to Janakpur.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#5b535a]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e9dfdc] bg-white px-3 py-2"><MapPin className="h-3.5 w-3.5 text-[#e94d67]" /> Janakpur</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e9dfdc] bg-white px-3 py-2"><Clock3 className="h-3.5 w-3.5 text-[#e94d67]" /> Freshly made favorites</span>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <article className="overflow-hidden rounded-[28px] border border-[#e9dfdc] bg-white shadow-[0_16px_45px_-34px_rgba(48,43,67,.35)] lg:col-span-7">
            <div className="grid h-full md:grid-cols-[0.92fr_1.08fr]">
              <div className="flex flex-col p-6 sm:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff0f2] text-[#e94d67]"><Utensils className="h-5 w-5" /></span>
                  <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#c54d63]">Hot & hearty</p><h3 className="text-xl font-extrabold">Food menu</h3></div>
                </div>
                <div className="space-y-5">
                  {foodMenu.map((group) => (
                    <div key={group.title}>
                      <h4 className="mb-2 text-sm font-bold text-[#302b43]">{group.title}</h4>
                      <ul className="space-y-1.5">
                        {group.items.map((item) => <li key={item} className="flex items-center gap-2 text-xs text-[#716b70] sm:text-sm"><span className="h-1 w-1 rounded-full bg-[#e94d67]" />{item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-auto pt-6">
                  <p className="mb-3 text-xs leading-5 text-[#858089]">Delivery available in Janakpur within 10 km.</p>
                  <a href={foodMenuWhatsApp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FF3F5D] px-5 text-sm font-extrabold text-white transition hover:bg-[#C92343]">
                    Ask about the food menu <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="relative flex items-center justify-center bg-[#171514] p-3 sm:p-5">
                <Image src="/images/catalogues/food-menu.jpeg" alt="Go Basket food menu featuring burgers, pizza, sandwiches, and drinks" width={1199} height={1312} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 70vw, 38vw" className="h-auto max-h-[760px] w-full rounded-2xl object-contain" />
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-[28px] border border-[#e9dfdc] bg-white shadow-[0_16px_45px_-34px_rgba(48,43,67,.35)] lg:col-span-5">
            <div className="relative flex min-h-[280px] items-center justify-center bg-[#fffaf7] p-3 sm:min-h-[380px]">
              <Image src="/images/catalogues/cakes-menu.jpeg" alt="Go Basket celebration cake menu with thirteen cake flavors" width={1024} height={1536} sizes="(max-width: 1024px) 80vw, 28vw" className="h-[330px] w-auto max-w-full object-contain sm:h-[445px]" />
              <div className="absolute bottom-4 left-5 flex items-center gap-2 rounded-full border border-white/80 bg-white/95 px-3 py-2 text-xs font-bold text-[#302b43] shadow-sm"><CakeSlice className="h-4 w-4 text-[#e94d67]" /> Celebration cakes</div>
            </div>
            <div className="px-6 pb-6 sm:px-7 sm:pb-7">
              <h3 className="text-2xl font-extrabold">Make it a little sweeter.</h3>
              <p className="mt-2 text-sm leading-6 text-[#716b70]">Thirteen cake flavors for birthdays, gatherings, and just-because days.</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <h4 className="text-xs font-extrabold uppercase tracking-[.1em] text-[#8c626a]">Flavor &amp; guide price</h4>
                <span className="rounded-full bg-[#fff0f2] px-2.5 py-1 text-[10px] font-bold text-[#C92343]">Per 1 lb</span>
              </div>
              <ul className="mt-2 grid grid-cols-1 gap-x-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {cakes.map((cake) => (
                  <li key={cake.name} className="flex items-center justify-between gap-2 border-b border-[#f0e9e7] py-2 text-xs">
                    <span className="font-medium text-[#635c62]">{cake.name}</span>
                    <span className="shrink-0 font-extrabold tabular-nums text-[#302b43]">{cake.price}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] leading-5 text-[#858089]">Indicative Nepal market ranges, not confirmed Go Basket prices. Final price varies by size, design, and availability; please confirm with our team before ordering.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FF3F5D] px-4 text-xs font-extrabold text-white transition hover:bg-[#C92343]">Confirm a cake price <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
                <Link href="/shop?category=bakery" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#edb2bc] px-4 text-xs font-bold text-[#c23c56] transition hover:border-[#FF3F5D] hover:bg-[#FF3F5D] hover:text-white">
                  Browse bakery <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
        <p className="mt-5 text-center text-[11px] leading-5 text-[#858089]">Food menu prices are from our catalogue. Cake prices are indicative market ranges per pound; ask our store to confirm current availability and final pricing.</p>
      </div>
    </section>
  );
}
