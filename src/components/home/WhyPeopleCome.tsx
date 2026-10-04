import React from "react";
import { cafeConfig } from "@/data/cafe";

export function WhyPeopleCome() {
  return (
    <section className="py-20 lg:py-24 bg-cream-50 border-b border-espresso-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs uppercase tracking-widest text-terracotta-500 font-semibold font-sans">
            Our Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-espresso-950 font-normal mt-2">
            Why people come here and stay awhile.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cafeConfig.attributes.map((attr, idx) => (
            <div
              key={idx}
              className="pt-6 border-t-2 border-espresso-900/20 hover:border-terracotta-500 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono text-espresso-400 font-semibold mb-3 block">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-xl text-espresso-950 font-medium mb-3">
                  {attr.title}
                </h3>
                <p className="font-sans text-sm text-espresso-700 leading-relaxed">
                  {attr.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
