import { ButtonLink } from "@/components/ui";
export default function NotFound() {
  return (
    <section className="container page-intro">
      <p className="eyebrow">PAGE NOT FOUND</p>
      <h1>
        Let’s find your
        <br />
        way forward.
      </h1>
      <p className="intro-copy">
        This page isn’t available. Explore our advisory services or return home.
      </p>
      <ButtonLink href="/">Back to Home</ButtonLink>
    </section>
  );
}
