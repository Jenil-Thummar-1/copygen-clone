"use client";
import { useState } from "react";

function Item({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b py-5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left font-semibold"
      >
        <span>{q}</span>
        <span className="text-xl">{open ? "–" : "+"}</span>
      </button>

      {open && <p className="mt-3 text-gray-600">{a}</p>}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 pb-24">

      <h2 className="text-3xl md:text-4xl font-extrabold text-center">
        Frequently Asked Questions
      </h2>

      <div className="mt-10 max-w-3xl mx-auto">
        <Item
          q="What is a copy?"
          a="Yes, you can write longer article for your blog posts, product descriptions or any long article with CopyGen."
        />
        <Item
          q="Does CopyGen to write long articles?"
          a="Yes, our AI can generate long form content depending on your instructions and plan."
        />
        <Item
          q="Is the generated content original?"
          a="Yes, generated content is unique and optimized based on your input instructions."
        />
        <Item
          q="Do you have wordpress plugin?"
          a="Yes, WordPress plugin can be integrated (demo feature in this clone)."
        />
      </div>
    </section>
  );
}
