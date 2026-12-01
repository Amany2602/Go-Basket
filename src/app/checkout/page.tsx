import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout via WhatsApp",
  description:
    "Review your Go Basket order summary, enter your Janakpur delivery address, and send your order directly via WhatsApp.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
