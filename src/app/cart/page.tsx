import { Container } from "@/components/Container";
import { CartView } from "@/components/shop/CartView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Your cart | Akshada Arts", "Check your order and send it to Akshada Arts on WhatsApp. Free shipping all over India.");

export default function CartPage() {
  return (
    <Container as="section" className="pt-8 pb-20 sm:pt-12 lg:pb-28">
      <h1 className="mb-8 text-h2 text-khaki-deep sm:mb-10">Your cart</h1>
      <CartView />
    </Container>
  );
}
