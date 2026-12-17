import { ButtonLink } from "@/components/Button";
import { Section } from "@/components/Section";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Page not found | Akshada Arts", "This page does not exist. The art is on the home page.");

export default function NotFound() {
  return (
    <Section tone="cream">
      <h1 className="max-w-[18ch] text-h1 text-khaki-deep">This page is not here</h1>
      <p className="mt-6 max-w-[50ch] text-lead text-muted">The address may have changed. All the art is on the home page.</p>
      <ButtonLink href="/" className="mt-8">
        See the art
      </ButtonLink>
    </Section>
  );
}
