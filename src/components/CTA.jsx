export default function CTA() {
    return (
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-indigo-50 via-white to-indigo-100 p-10 md:p-14">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(99,102,241,0.18) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          <div className="relative text-center">
            <p className="text-indigo-600 font-bold tracking-widest text-sm">
              BOOST YOUR WRITING PRODUCTIVITY
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">
              End writer’s block today
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              It’s like having access to a team of copywriting experts writing powerful copy for
              you in 1-click.
            </p>
  
            <button className="mt-8 px-8 py-4 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">
              Start writing for free →
            </button>
  
            <div className="mt-6 flex flex-wrap gap-6 justify-center text-sm text-gray-600">
              <span>✅ No credit card required</span>
              <span>✅ Cancel anytime</span>
              <span>✅ 10+ tools to explore</span>
            </div>
          </div>
        </div>
      </section>
    );
  }
  