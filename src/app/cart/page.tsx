import { CartView } from "@/components/shop/CartView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Your cart | Akshada Arts", "Check your order and send it to Akshada Arts on WhatsApp. Free shipping all over India.");

export default function CartPage() {
  return (
    <section className="wall-plaster">
      <div className="container-x pt-10 pb-20 lg:pt-14 lg:pb-28">
        <h1 className="mb-8 text-title text-kumkum lg:mb-10">Your cart</h1>
        <CartView />
      </div>
    </section>
  );
}
