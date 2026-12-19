import { ButtonLink } from "@/components/Button";
import { Kolam } from "@/components/Kolam";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Page not found | Akshada Arts", "This page does not exist. The art is on the home page.");

export default function NotFound() {
  return (
    <section className="wall-plaster flex min-h-[60svh] flex-col items-center px-5 py-20 text-center lg:py-28">
      <Kolam shape="step" className="mb-8 h-auto w-[120px] text-brass" />
      <h1 className="text-title text-kumkum">This page is not here</h1>
      <p className="mt-5 max-w-[50ch] text-lead">The address may have changed. All the art is on the home page.</p>
      <ButtonLink href="/" className="mt-8">
        See the art
      </ButtonLink>
    </section>
  );
}
