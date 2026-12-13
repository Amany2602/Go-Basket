import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const moments = [
  {
    eyebrow: "The everyday restock",
    title: "Pantry staples, close at hand.",
    description: "Rice, lentils, cooking essentials and the little things that keep home running.",
    image: "/images/categories/grocery.jpg",
    href: "/categories/grocery",
    imageAlt: "Everyday grocery and pantry products",
    theme: "from-[#312b35]/85 via-[#312b35]/35 to-transparent",
  },
  {
    eyebrow: "When hunger calls",
    title: "Make snack time a meal.",
    description: "Explore fast food, frozen bites, noodles and snacks for sharing.",
    image: "/images/categories/fast-food.jpg",
    href: "/categories/fast-food",
    imageAlt: "Prepared fast food and quick bites",
    theme: "from-[#30241e]/85 via-[#30241e]/35 to-transparent",
  },
  {
    eyebrow: "A reason to celebrate",
    title: "Add something sweet.",
    description: "Browse cakes, bakery treats, biscuits and chocolates for the moment.",
    image: "/images/categories/bakery.jpg",
    href: "/categories/bakery",
    imageAlt: "Bakery treats and celebration cakes",
    theme: "from-[#34232c]/85 via-[#34232c]/35 to-transparent",
  },
];

export function ShopByMoment() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-7 max-w-2xl">
        <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#FF3F5D]">A basket for every kind of day</p>
        <h2 className="heading-balance text-2xl font-extrabold tracking-tight text-[#302b43] sm:text-3xl">What are you in the mood for?</h2>
        <p className="mt-2 text-sm leading-6 text-[#77737c]">From everyday top-ups to a quick bite or a little celebration, start with what you need today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {moments.map((moment) => (
          <Link key={moment.title} href={moment.href} className="group relative isolate flex min-h-[300px] overflow-hidden rounded-[26px] border border-white/70 bg-[#eee7e3] shadow-[0_18px_48px_-34px_rgba(48,43,67,.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_52px_-30px_rgba(48,43,67,.4)] sm:min-h-[340px]">
            <Image src={moment.image} alt={moment.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-t ${moment.theme}`} />
            <div className="mt-auto p-6 text-white sm:p-7">
              <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-white/75">{moment.eyebrow}</p>
              <h3 className="mt-2 max-w-[18rem] text-2xl font-extrabold leading-tight tracking-tight">{moment.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-white/85">{moment.description}</p>
              <span className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 text-xs font-bold backdrop-blur transition group-hover:bg-white group-hover:text-[#302b43]">
                Explore collection <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
