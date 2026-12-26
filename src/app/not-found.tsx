import { PageHero } from "@/components/ui/PageHero";
import { PillLink } from "@/components/ui/PillLink";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Error 404"
      title={"This page\nmoved further"}
      intro="The link may be old or mistyped. Let's get you back to something real."
    >
      <PillLink href="/" size="lg" className="self-start">
        Back to home
      </PillLink>
    </PageHero>
  );
}
