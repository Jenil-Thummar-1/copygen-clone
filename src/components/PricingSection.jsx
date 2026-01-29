function PriceCard({ name, price, active, items }) {
    return (
      <div
        className={`rounded-2xl border bg-white p-8 shadow-sm ${
          active ? "border-indigo-600" : ""
        }`}
      >
        <h3 className="font-bold">{name}</h3>
  
        <div className="mt-5">
          <span className="text-4xl font-extrabold">${price}</span>
          <span className="text-gray-500"> /month</span>
        </div>
  
        <button
          className={`mt-6 w-full py-3 rounded-xl font-semibold ${
            active
              ? "bg-indigo-600 text-white hover:bg-indigo-700"
              : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
          }`}
        >
          Start free trial today
        </button>
  
        <ul className="mt-6 space-y-2 text-gray-700 text-sm">
          {items.map((x, i) => (
            <li key={i}>✅ {x}</li>
          ))}
        </ul>
      </div>
    );
  }
  
  export default function PricingSection() {
    return (
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-24">
        <p className="text-indigo-600 font-bold text-sm tracking-widest text-center">
          PRICING
        </p>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-center">
          Start your content writing with AI
        </h2>
        <p className="mt-4 text-gray-600 text-center max-w-3xl mx-auto">
          With our simple plans, supercharge your content writing to help your business increase
          traffic and productivity.
        </p>
  
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <PriceCard
            name="Bronze"
            price="9"
            items={[
              "10,000 Monthly Word Limit",
              "10+ Templates",
              "30+ Languages",
              "Advance Editor Tool",
              "Regular Technical Support",
              "Unlimited Logins",
            ]}
          />
  
          <PriceCard
            name="Silver"
            price="19"
            active
            items={[
              "20,000 Monthly Word Limit",
              "30+ Templates",
              "50+ Languages",
              "Advance Editor Tool",
              "Regular Technical Support",
              "Unlimited Logins",
            ]}
          />
  
          <PriceCard
            name="Diamond"
            price="39"
            items={[
              "60,000 Monthly Word Limit",
              "All Templates",
              "70+ Languages",
              "Advance Editor Tool",
              "Regular Technical Support",
              "Unlimited Logins",
            ]}
          />
        </div>
      </section>
    );
  }
  