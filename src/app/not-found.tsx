import { ButtonLink } from "@/components/Button";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Page not found | Akshada Arts", "This page does not exist. The art is on the home page.");

export default function NotFound() {
  return (
    <section className="container-x py-20 lg:py-32">
      <h1 className="text-title text-oxide">This page is not here</h1>
      <p className="mt-5 max-w-[50ch] text-lead">The address may have changed. All the art is on the home page.</p>
      <ButtonLink href="/" className="mt-8">
        See the art
      </ButtonLink>
    </section>
  );
}
