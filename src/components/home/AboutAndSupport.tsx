import Link from "next/link";
import { ArrowRight, Clock3, Mail, MapPin, MessageCircle, Phone, ShoppingBasket } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { CATEGORIES } from "@/data/categories";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

const faqs = [
  {
    question: "How do I place an order?",
    answer: "Add products to your basket, continue to checkout, and send the order request to Go Basket on WhatsApp. Our Janakpur team will review it and confirm the order details with you.",
  },
  {
    question: "Where does Go Basket deliver?",
    answer: `We serve Janakpur and nearby neighborhoods. Current delivery areas include ${BUSINESS_CONFIG.delivery.zones.map((zone) => zone.name).join(", ")}. Choose your area at checkout or message us to check another nearby address.`,
  },
  {
    question: "What is the delivery fee?",
    answer: `${BUSINESS_CONFIG.delivery.feeDisclosureNote} The final delivery details are confirmed by our store before your order is completed.`,
  },
  {
    question: "Is every item available right now?",
    answer: "Availability can change during the day. Your order is a request until our team confirms the items and any changes with you on WhatsApp.",
  },
  {
    question: "Can I order food or a cake with groceries?",
    answer: "Yes. Add available fast food, bakery items, drinks, or cake inquiries to your basket. For made-to-order food and cakes, please confirm availability and preparation details with the store on WhatsApp.",
  },
  {
    question: "How do I pay?",
    answer: "The website sends your order request to the store on WhatsApp; it does not take online payment. Please confirm the available payment arrangements directly with our team when they confirm your order.",
  },
  {
    question: "What should I know about adult beverages?",
    answer: `Adult beverage orders are subject to the store's ${BUSINESS_CONFIG.compliance.liquorMinimumAge}+ age-check policy. Our team may ask to verify age at delivery, and availability is confirmed with the store.`,
  },
];

export function AboutAndSupport() {
  const phoneHref = BUSINESS_CONFIG.contactPhoneDisplay.replace(/[^\d+]/g, "");

  return (
    <>
      <section id="about-us" className="scroll-mt-28 px-4 py-9 sm:px-6 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.88fr_1.12fr] lg:items-center lg:gap-14">
          <div>
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#FF3F5D]">A little about us</p>
            <h2 className="heading-balance text-3xl font-extrabold leading-tight tracking-tight text-[#302b43] sm:text-4xl">Your neighborhood store, brought a little closer.</h2>
            <p className="mt-4 text-sm leading-7 text-[#716b70]">Go Basket is a local store serving Janakpur, Nepal. We bring everyday shopping and a few of life&apos;s extras together in one place—from pantry staples and household essentials to snacks, bakery treats, cakes, and quick food.</p>
            <p className="mt-3 text-sm leading-7 text-[#716b70]">Browse at your own pace, build one basket, then speak directly with our team to confirm availability and delivery details. It is a straightforward way to shop with a local business.</p>
            <Link href="/shop" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FF3F5D] px-5 text-sm font-extrabold text-white transition hover:bg-[#C92343]">Explore the store <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>

          <div className="rounded-[30px] border border-[#f0e5e5] bg-white/75 p-6 shadow-[0_18px_55px_-42px_rgba(48,43,67,.4)] backdrop-blur sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0F2] text-[#C92343]"><ShoppingBasket className="h-5 w-5" aria-hidden="true" /></span>
              <div><h3 className="text-lg font-extrabold text-[#302b43]">More in one local basket</h3><p className="mt-1 text-sm leading-6 text-[#77737c]">A broad neighborhood catalog for everyday needs, cravings, and celebrations.</p></div>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {CATEGORIES.filter((category) => category.slug !== "liquor").map((category) => (
                <li key={category.slug}><Link href={`/categories/${category.slug}`} className="flex min-h-11 items-center rounded-xl border border-[#f0e9e7] bg-[#fffdfb] px-3 text-xs font-semibold text-[#544e56] transition hover:border-[#efb2bd] hover:text-[#C92343]">{category.shortName}</Link></li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] leading-5 text-[#858089]">Product availability and order details are confirmed by the store. Adult beverages, where listed, follow the store&apos;s age-check policy.</p>
          </div>
        </div>
      </section>

      <section id="faqs" className="scroll-mt-28 border-y border-[#f1e9e7] bg-white/45 px-4 py-9 sm:px-6 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-14">
          <div>
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#FF3F5D]">Helpful to know</p>
            <h2 className="heading-balance text-3xl font-extrabold leading-tight tracking-tight text-[#302b43] sm:text-4xl">Your questions, answered.</h2>
            <p className="mt-4 text-sm leading-7 text-[#716b70]">Ordering, delivery, availability, food, and payment—here are the details to help you shop with confidence.</p>
            <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#C92343] hover:text-[#FF3F5D]">Ask us on WhatsApp <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group rounded-[18px] border border-[#eee7e5] bg-white/90 px-5 py-4 open:border-[#efc2ca] open:shadow-[0_12px_30px_-25px_rgba(120,54,68,.4)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#302b43] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-3"><span className="mt-0.5 text-[10px] font-extrabold tracking-wider text-[#d197a1]">{String(index + 1).padStart(2, "0")}</span>{faq.question}</span>
                  <span aria-hidden="true" className="text-lg leading-none text-[#C92343] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="ml-8 mt-3 max-w-3xl text-sm leading-6 text-[#716b70]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact-us" className="scroll-mt-28 px-4 py-9 sm:px-6 sm:py-12">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[30px] border border-[#f0e5e5] bg-white/80 shadow-[0_18px_55px_-42px_rgba(48,43,67,.4)] backdrop-blur lg:grid-cols-[1fr_.9fr] sm:rounded-[36px]">
          <div className="p-6 sm:p-10 lg:p-12">
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#FF3F5D]">We are here to help</p>
            <h2 className="heading-balance text-3xl font-extrabold leading-tight tracking-tight text-[#302b43] sm:text-4xl">Talk to your local Go Basket team.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#716b70]">Need help with a product, a delivery area, or a food and cake order? Contact us directly and we will help you confirm the next step.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex min-h-[62px] items-center gap-3 rounded-2xl bg-[#FF3F5D] px-4 text-sm font-extrabold text-white transition hover:bg-[#C92343]"><MessageCircle className="h-5 w-5" aria-hidden="true" /> Message on WhatsApp</a>
              <a href={`tel:${phoneHref}`} className="flex min-h-[62px] items-center gap-3 rounded-2xl border border-[#eee7e5] bg-white px-4 text-sm font-bold text-[#302b43] transition hover:border-[#efb2bd]"><Phone className="h-5 w-5 text-[#C92343]" aria-hidden="true" /> {BUSINESS_CONFIG.contactPhoneDisplay}</a>
              <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`} className="flex min-h-[62px] items-center gap-3 rounded-2xl border border-[#eee7e5] bg-white px-4 text-sm font-bold text-[#302b43] transition hover:border-[#efb2bd]"><Mail className="h-5 w-5 text-[#C92343]" aria-hidden="true" /> {BUSINESS_CONFIG.supportEmail}</a>
              <div className="flex min-h-[62px] items-center gap-3 rounded-2xl border border-[#eee7e5] bg-white px-4 text-sm font-bold text-[#302b43]"><MapPin className="h-5 w-5 shrink-0 text-[#C92343]" aria-hidden="true" /> {BUSINESS_CONFIG.location.streetAddress}</div>
            </div>
          </div>
          <div className="flex flex-col justify-between bg-[linear-gradient(145deg,#fff4f3,#fffaf6_55%,#f8f2f4)] p-6 sm:p-10 lg:p-12">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#C92343] shadow-sm"><Clock3 className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="mt-5 text-xl font-extrabold text-[#302b43]">Local delivery, personally confirmed.</h3>
              <p className="mt-3 text-sm leading-7 text-[#716b70]">We currently serve {BUSINESS_CONFIG.location.city} and nearby neighborhoods. Send us your area and order details, and our team will confirm whether delivery is available for your address.</p>
            </div>
            <div className="mt-7 rounded-2xl border border-white/90 bg-white/75 p-5">
              <p className="text-xs font-extrabold uppercase tracking-[.12em] text-[#C92343]">Delivery information</p>
              <p className="mt-2 text-sm leading-6 text-[#544e56]">{BUSINESS_CONFIG.delivery.feeDisclosureNote}</p>
              <p className="mt-2 text-xs leading-5 text-[#858089]">{BUSINESS_CONFIG.delivery.availabilityNote}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
