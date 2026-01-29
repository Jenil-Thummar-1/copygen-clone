export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {" "}
      {/* background gradient */}{" "}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-indigo-100 dark:from-[#050b1d] dark:via-[#050b1d] dark:to-[#0b1a44]" />{" "}
      {/* dotted pattern */}{" "}
      <div
        className="absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(99,102,241,0.18) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />{" "}
      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-20 text-center">
        {" "}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          {" "}
          Unlock the power of Copywriting AI <br /> and Create Content Faster{" "}
        </h1>{" "}
        <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          {" "}
          AI Copywriting is revolutionizing the way content is created. AI can
          create content for blogs, articles, websites, social media and more.{" "}
        </p>{" "}
        <div className="mt-10 flex flex-col items-center gap-3">
          {" "}
          <button className="px-8 py-4 rounded-2xl bg-gray-900 text-white font-semibold hover:bg-black dark:bg-indigo-600 dark:hover:bg-indigo-700">
            {" "}
            Start writing for free{" "}
          </button>{" "}
          <p className="text-sm text-gray-500 dark:text-gray-300">
            {" "}
            No credit card required{" "}
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
