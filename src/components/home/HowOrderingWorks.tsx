import Link from "next/link";
import { ArrowRight, MessageCircle, PackageCheck, ShoppingBasket } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

const steps = [
  { number: "01", title: "Build your basket", description: "Browse the store and add the products you need.", icon: ShoppingBasket },
  { number: "02", title: "Send your order", description: "Share your basket and delivery details with our shop on WhatsApp.", icon: MessageCircle },
  { number: "03", title: "We confirm with you", description: "Our Janakpur team confirms the order and delivery details directly.", icon: PackageCheck },
];

export function HowOrderingWorks() {
  return (
    <section className="px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-[#f0e5e5] bg-white/70 p-6 shadow-[0_18px_55px_-42px_rgba(48,43,67,.4)] backdrop-blur sm:rounded-[36px] sm:p-10 lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-12">
          <div>
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#FF3F5D]">A simpler way to shop local</p>
            <h2 className="heading-balance text-3xl font-extrabold leading-tight tracking-tight text-[#302b43] sm:text-4xl">Your basket, confirmed by a real local shop.</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#716b70]">No account or online payment needed. Place your order request and our team will confirm the details with you on WhatsApp.</p>
            <p className="mt-3 text-xs font-semibold text-[#858089]">{BUSINESS_CONFIG.delivery.feeDisclosureNote}</p>
            <Link href="/shop" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FF3F5D] px-5 text-sm font-extrabold text-white transition hover:bg-[#C92343]">
              Start a basket <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="grid gap-3 sm:grid-cols-3">
            {steps.map(({ number, title, description, icon: Icon }) => (
              <li key={number} className="rounded-[22px] border border-[#f0e9e7] bg-[#fffdfb]/90 p-5 sm:min-h-[206px]">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF0F2] text-[#C92343]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="text-xs font-extrabold tracking-[.12em] text-[#c8bfc1]">{number}</span>
                </div>
                <h3 className="mt-5 text-sm font-extrabold text-[#302b43]">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#77737c]">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
