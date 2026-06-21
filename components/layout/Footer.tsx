export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">

        <div>
          <h3 className="heading-font text-4xl">
            FITNESS FOREST
          </h3>

          <p className="text-zinc-500">
            Stronger than yesterday.
          </p>
        </div>

        <div className="flex gap-8 text-zinc-400">
          <a href="#">Programs</a>
          <a href="#">Coaches</a>
          <a href="#">Results</a>
          <a href="#">Contact</a>
        </div>

      </div>
    </footer>
  );
}