import FadeIn from "@/components/ui/FadeIn";

export default function Coaches() {
  const coaches = [
    {
      name: "Alex Morgan",
      role: "Strength Coach",
    },
    {
      name: "Jessica Lee",
      role: "Performance Coach",
    },
    {
      name: "Daniel Cole",
      role: "Nutrition Coach",
    },
  ];

  return (
    <FadeIn>
    <section
  id="results"
  className="pb-32"
>
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-20 grid gap-12 lg:grid-cols-4">

          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-lime-400">
              / Coaches
            </p>

            <h2 className="heading-font text-6xl md:text-8xl leading-none">
              TRAIN
              <br />
              WITH
              <br />
              THE BEST.
            </h2>

            <button className="mt-8 border border-white/10 px-6 py-3 hover:border-lime-400/40">
              Meet The Team
            </button>
          </div>

          {coaches.map((coach) => (
            <div
              key={coach.name}
              className="
                group
                border
                border-white/10
                bg-[#0b0f12]
                overflow-hidden
                transition-all
                duration-300
                hover:border-lime-400/40
              "
            >
              <div className="h-[380px] bg-gradient-to-b from-zinc-800 to-black" />

              <div className="p-6">
                <h3 className="heading-font text-4xl">
                  {coach.name}
                </h3>

                <p className="text-zinc-400">
                  {coach.role}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
    </FadeIn>
  );
}