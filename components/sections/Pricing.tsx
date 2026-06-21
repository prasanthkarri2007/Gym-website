import FadeIn from "@/components/ui/FadeIn";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Pricing() {
  const plans = [
    {
      name: "STARTER",
      price: "₹999",
      features: [
        "Gym Access",
        "Locker Access",
        "Basic Support",
      ],
      featured: false,
    },
    {
      name: "PRO",
      price: "₹1999",
      features: [
        "Gym Access",
        "Group Classes",
        "Nutrition Guidance",
      ],
      featured: true,
    },
    {
      name: "ELITE",
      price: "₹2999",
      features: [
        "Personal Coach",
        "Custom Workout Plan",
        "Priority Support",
      ],
      featured: false,
    },
  ];

  return (
    <FadeIn>
      <section
  id="membership"
  className="py-32"
>
        <div className="mx-auto max-w-7xl px-6">

          <SectionTitle
            label="Membership"
            title="Choose Your Plan."
            description="Flexible memberships built for every fitness journey."
          />

          <div className="grid gap-6 md:grid-cols-3">

            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`
                  border
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  ${
                    plan.featured
                      ? "border-lime-400 bg-lime-400/5"
                      : "border-white/10 bg-[#0b0f12]"
                  }
                `}
              >
                <h3 className="heading-font text-5xl">
                  {plan.name}
                </h3>

                <div className="mt-6">
                  <span className="heading-font text-7xl text-lime-400">
                    {plan.price}
                  </span>

                  <span className="text-zinc-500">
                    /month
                  </span>
                </div>

                <ul className="mt-8 space-y-4 text-zinc-400">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      ✓ {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className="
                  mt-10
                  w-full
                  bg-lime-400
                  py-4
                  font-bold
                  text-black
                  transition-all
                  hover:shadow-[0_0_40px_rgba(198,255,0,.4)]
                  "
                >
                  JOIN NOW
                </button>
              </div>
            ))}

          </div>

        </div>
      </section>
    </FadeIn>
  );
}