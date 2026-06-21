import FadeIn from "@/components/ui/FadeIn";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Programs() {
  const programs = [
    {
      title: "STRENGTH",
      items: [
        "Powerlifting",
        "Olympic Lifting",
        "Strength Cycles",
        "Progressive Overload",
      ],
    },
    {
      title: "FAT LOSS",
      items: [
        "Nutrition Coaching",
        "HIIT Conditioning",
        "Calorie Tracking",
        "Sustainable Results",
      ],
    },
    {
      title: "ATHLETIC",
      items: [
        "Speed & Agility",
        "Power Development",
        "Sport Performance",
        "Explosive Training",
      ],
    },
    {
      title: "RECOVERY",
      items: [
        "Mobility Work",
        "Stretch Therapy",
        "Recovery Protocols",
        "Injury Prevention",
      ],
    },
  ];

  return (
    <FadeIn>
    <section
  id="programs"
  className="py-32"
>
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
  label="Programs"
  title="Built For Results."
  description="Science-backed training programs designed to get you stronger, leaner and more confident."
/>

        <div className="grid gap-6 md:grid-cols-4">

          {programs.map((program) => (
            <div
              key={program.title}
              className="
              border
              border-white/10
              bg-[#0b0f12]
              p-8
              transition-all
              duration-300
              hover:border-lime-400/40
              hover:-translate-y-2
              "
            >
              <h3 className="heading-font mb-6 text-4xl">
                {program.title}
              </h3>

              <ul className="space-y-3 text-zinc-400">
                {program.items.map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}
              </ul>

              <button className="mt-8 text-lime-400">
                Learn More →
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
    </FadeIn>
  );
}