export default function Stats() {
  const stats = [
    {
      value: "500+",
      label: "ACTIVE MEMBERS",
    },
    {
      value: "15",
      label: "ELITE COACHES",
    },
    {
      value: "24/7",
      label: "ACCESS",
    },
    {
      value: "98%",
      label: "RETENTION RATE",
    },
  ];

  return (
    <section className="border-y border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">

        {stats.map((item) => (
          <div
            key={item.label}
            className="
            border-white/10
            p-10
            text-center
            md:border-r
            "
          >
            <h3 className="heading-font text-6xl text-lime-400">
              {item.value}
            </h3>

            <p className="mt-2 text-xs tracking-widest text-zinc-500">
              {item.label}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}