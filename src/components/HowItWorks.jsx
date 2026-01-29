export default function HowItWorks() {
    return (
      <section className="relative overflow-hidden py-24">
        {/* dotted bg */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(99,102,241,0.16) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4">
          <p className="text-indigo-600 font-bold text-sm tracking-widest text-center">
            HOW IT WORKS
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-center">
            Instruct to our AI and generate copy
          </h2>
          <p className="mt-4 text-gray-600 text-center max-w-3xl mx-auto">
            Give our AI a few descriptions and we&apos;ll automatically create blog articles, product
            descriptions and more for you within just few second.
          </p>
  
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex gap-5">
              <div className="text-7xl font-extrabold text-indigo-200 leading-none">1</div>
              <div>
                <h3 className="text-lg font-bold">Select writing template</h3>
                <p className="text-gray-600 mt-2">
                  Simply choose a template from available list to write content for blog posts,
                  landing page, website content etc.
                </p>
              </div>
            </div>
  
            <div className="flex gap-5">
              <div className="text-7xl font-extrabold text-indigo-200 leading-none">2</div>
              <div>
                <h3 className="text-lg font-bold">Describe your topic</h3>
                <p className="text-gray-600 mt-2">
                  Provide our AI content writer with few sentences on what you want to write, and
                  it will start writing for you.
                </p>
              </div>
            </div>
  
            <div className="flex gap-5">
              <div className="text-7xl font-extrabold text-indigo-200 leading-none">3</div>
              <div>
                <h3 className="text-lg font-bold">Generate quality content</h3>
                <p className="text-gray-600 mt-2">
                  Our powerful AI tools will generate content in few second, then you can export
                  it to wherever you need.
                </p>
              </div>
            </div>
          </div>
  
          <div className="mt-14 flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">
              Start free trial today
            </button>
  
            <button className="px-8 py-4 rounded-2xl bg-indigo-50 text-indigo-700 font-semibold hover:bg-indigo-100 border">
              ▶ See action in video
            </button>
          </div>
        </div>
      </section>
    );
  }
  