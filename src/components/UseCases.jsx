function UseCard({ title, desc, icon }) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-sm border">
        <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-2xl">
          {icon}
        </div>
  
        <h3 className="mt-6 text-xl font-bold text-gray-900">{title}</h3>
        <p className="mt-3 text-gray-600 leading-relaxed">{desc}</p>
      </div>
    );
  }
  
  export default function UseCases() {
    return (
      <section id="usecases" className="mx-auto max-w-6xl px-4 py-20">
        <p className="text-indigo-600 font-bold text-sm tracking-widest text-center">
          GET STARTED FOR FREE
        </p>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-center">
          AI Generate content in seconds
        </h2>
        <p className="mt-4 text-gray-600 text-center max-w-3xl mx-auto">
          Give our AI a few descriptions and we&apos;ll automatically create blog articles, product
          descriptions and more for you within just few second.
        </p>
  
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <UseCard
            icon="📘"
            title="Blog Post & Articles"
            desc="Generate optimized blog post and articles to get organic traffic - making you visible to the world."
          />
          <UseCard
            icon="🧾"
            title="Product Description"
            desc="Create a perfect description for your products to engage your customers to click and buy."
          />
          <UseCard
            icon="📣"
            title="Social Media Ads"
            desc="Create ads copies for your social media - make an impact with your online marketing campaigns."
          />
          <UseCard
            icon="🧩"
            title="Product Benefits"
            desc="Create a bullet point list of your product benefits that appeal to your customers to purchase."
          />
          <UseCard
            icon="🪧"
            title="Landing Page Content"
            desc="Write very attractive headlines, slogans or paragraph for your landing page of your website."
          />
          <UseCard
            icon="✨"
            title="Suggest Improvements"
            desc="Need to improve your existing content? Our AI will rewrite and improve the content for you."
          />
        </div>
      </section>
    );
  }
  