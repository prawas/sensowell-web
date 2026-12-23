const colours = [
  "sand", "white", "graphite", "deep-teal", "ocean-blue",
  "soft-mint", "lavender", "coral", "teal-dark", "grey", "border",
];

const gradients = [
  "bg-signature", "bg-tbl1", "bg-day", "bg-night", "bg-graphite-blue",
  "bg-graphite-fade", "bg-mint-teal", "bg-lime-aqua", "bg-lime-pink",
];

export default function StyleGuide() {
  return (
    <main className="mx-auto max-w-5xl space-y-16 p-10">
      <h1 className="font-heading text-5xl font-extralight">Sensowell style guide</h1>

      {/* Colours */}
      <section>
        <h2 className="font-heading mb-4 text-2xl font-light">Colours</h2>
        <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
          {colours.map((c) => (
            <div key={c}>
              <div
                className="h-20 rounded-2xl border border-border"
                style={{ background: `var(--color-${c})` }}
              />
              <p className="mt-2 text-sm">{c}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gradients */}
      <section>
        <h2 className="font-heading mb-4 text-2xl font-light">Gradients</h2>
        <div className="grid grid-cols-3 gap-4">
          <div><div className="bg-signature h-24 rounded-2xl" /><p className="mt-2 text-sm">bg-signature</p></div>
          <div><div className="bg-tbl1 h-24 rounded-2xl" /><p className="mt-2 text-sm">bg-tbl1</p></div>
          <div><div className="bg-day h-24 rounded-2xl" /><p className="mt-2 text-sm">bg-day</p></div>
          <div><div className="bg-night h-24 rounded-2xl" /><p className="mt-2 text-sm">bg-night</p></div>
          <div><div className="bg-graphite-blue h-24 rounded-2xl" /><p className="mt-2 text-sm">bg-graphite-blue</p></div>
          <div><div className="bg-graphite-fade h-24 rounded-2xl" /><p className="mt-2 text-sm">bg-graphite-fade</p></div>
          <div><div className="bg-mint-teal h-24 rounded-2xl" /><p className="mt-2 text-sm">bg-mint-teal</p></div>
          <div><div className="bg-lime-aqua h-24 rounded-2xl" /><p className="mt-2 text-sm">bg-lime-aqua</p></div>
          <div><div className="bg-lime-pink h-24 rounded-2xl" /><p className="mt-2 text-sm">bg-lime-pink</p></div>
        </div>
      </section>

      {/* Type */}
      <section className="space-y-4">
        <h2 className="font-heading mb-4 text-2xl font-light">Typography</h2>
        <p className="font-heading text-7xl font-extralight">Display · Manrope ExtraLight</p>
        <p className="font-heading text-5xl font-light">H1 · Manrope Light</p>
        <p className="font-heading text-3xl font-light">H2 · Manrope Light</p>
        <p className="font-heading text-xl font-medium">H3 · Manrope Medium</p>
        <p className="text-base">Body · Inter Regular. Better sleep, sensed quietly.</p>
        <p className="text-sm text-grey">Small · Inter, secondary grey</p>
        <a href="#" className="text-teal-dark underline">Link · teal dark</a>
      </section>

      {/* Buttons */}
      <section>
        <h2 className="font-heading mb-4 text-2xl font-light">Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <button className="rounded-full bg-deep-teal px-6 py-3 font-medium text-white hover:bg-teal-dark">
            <span className="underline-slide">Primary</span>
          </button>
          <button className="rounded-full border border-deep-teal px-6 py-3 font-medium text-deep-teal hover:bg-soft-mint">
            <span className="underline-slide">Secondary</span>
          </button>
          <button className="rounded-full bg-graphite px-6 py-3 font-medium text-sand">
            <span className="underline-slide">Dark</span>
          </button>
        </div>
      </section>
    </main>
  );
}