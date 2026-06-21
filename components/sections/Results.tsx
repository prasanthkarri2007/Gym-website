import FadeIn from "@/components/ui/FadeIn";

export default function Results() {
  const results = [
    {
      metric: "-12kg",
      label: "BODY WEIGHT",
    },
    {
      metric: "+8kg",
      label: "MUSCLE GAIN",
    },
    {
      metric: "-14%",
      label: "BODY FAT",
    },
  ];

  return (
    <FadeIn>
    <section className="pb-32">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-lime-400">
            / Results
          </p>

          <h2 className="heading-font text-6xl md:text-8xl leading-none">
            RESULTS.
            <br />
            NOT PROMISES.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {results.map((result) => (
            <div
              key={result.metric}
              className="
                border
                border-white/10
                bg-[#0b0f12]
              "
            >
              <div className="h-[250px] bg-gradient-to-b from-zinc-800 to-black" />

              <div className="p-6">
                <h3 className="heading-font text-6xl text-lime-400">
                  {result.metric}
                </h3>

                <p className="text-zinc-500">
                  {result.label}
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