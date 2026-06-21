import FadeIn from "@/components/ui/FadeIn";
import Link from "next/link";

export default function CTA() {
  return (
    <FadeIn>
    <section
  id="contact"
  className="relative py-32"
>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,255,0,0.08),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div
          className="
          border
          border-lime-400/20
          bg-[#0b0f12]
          p-12
          md:p-20
          "
        >

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-lime-400">
            / Membership
          </p>

          <h2 className="heading-font text-6xl leading-none md:text-9xl">
            READY TO
            <br />
            CHANGE
            <br />
            EVERYTHING?
          </h2>

          <p className="mt-8 max-w-xl text-zinc-400">
            Join Fitness Forest and start your transformation
            with elite coaching, structured programs and
            a community built for results.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
  href="/register"
  className="
    bg-lime-400
    px-8
    py-4
    font-bold
    text-black
    transition-all
    hover:scale-105
  "
>
  CLAIM FREE TRIAL
</Link>

            <a
  href="#membership"
  className="
    border
    border-white/10
    px-8
    py-4
    text-white
    transition-all
    hover:border-lime-400/40
  "
>
  VIEW MEMBERSHIPS
</a>

          </div>

        </div>

      </div>
    </section>
    </FadeIn>
  );
}