import { Reveal } from "@/components/reveal";

const statements = [
  {
    word: "MISSION",
    label: "Our mission",
    tone: "signal" as const,
    body: "Provide digital and software solutions that help businesses work with greater clarity, reliability and reach.",
  },
  {
    word: "VISION",
    label: "Our vision",
    tone: "flare" as const,
    body: "Technology that is reliable, clear and useful — software, applications and digital systems that support ordinary working days, not only launch day.",
  },
  {
    word: "VALUES",
    label: "Our values",
    tone: "ember" as const,
    body: "Professional delivery, modern tools used where they serve the product, and business-first thinking. Security, performance and clarity guide the work.",
  },
  {
    word: "GOALS",
    label: "Our goals",
    tone: "signal" as const,
    body: "Design, build and improve the systems that support customers, teams and growth — custom software, mobile applications, digital marketing, SEO, e-commerce, IT support, PC builds and laptop repair.",
  },
];

export function StatementBand() {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] px-5 py-16 text-canvas sm:px-8 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 0%, color-mix(in srgb, var(--signal) 22%, transparent), transparent 46%), radial-gradient(ellipse at 90% 80%, color-mix(in srgb, var(--ember) 18%, transparent), transparent 40%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="accent-kicker text-canvas/55">How we work</p>
          <p className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em] text-canvas sm:text-4xl">
            Mission, vision, values and goals.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6">
          {statements.map((item, index) => (
            <Reveal key={item.word} delay={index * 70} className="h-full">
              <article className="statement-row flex h-full flex-col rounded-[1.6rem] border border-canvas/12 bg-canvas/[0.03] p-6 sm:p-8">
                <h2
                  className="extrude-word text-4xl sm:text-5xl"
                  data-tone={item.tone}
                >
                  {item.word}
                </h2>
                <div className="mt-8 max-w-md">
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-canvas">
                    <span className="accent-underline" data-tone={item.tone}>
                      {item.label}
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-7 text-canvas/62">{item.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
