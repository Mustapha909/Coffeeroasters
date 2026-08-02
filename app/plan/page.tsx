import type { Metadata } from "next";

import PlanBuilder from "@/components/plan-builder";
import { howItWorks } from "@/lib/content";

export const metadata: Metadata = { title: "Create your plan" };

export default function PlanPage() {
  return (
    <>
      <section className="rounded-10 bg-cover bg-center py-30 text-white bg-[url('/assets/plan/mobile/image-hero-blackcup.jpg')] md:bg-[url('/assets/plan/tablet/image-hero-blackcup.jpg')] lg:bg-[url('/assets/plan/desktop/image-hero-blackcup.jpg')]">
        <div className="mx-6 max-w-[445px] text-center md:mx-14 md:text-left lg:mx-24">
          <h1 className="mb-6 text-preset-1">Create a plan</h1>
          <p>
            Coffee the way you wanted it to be. For coffee delivered tomorrow,
            or next week. For whatever brew method you use. For choice, for
            convenience, for quality.
          </p>
        </div>
      </section>

      <section className="mt-16 rounded-10 bg-neutral-900 px-6 py-16 text-white md:px-14 lg:mt-24 lg:px-24 lg:py-20">
        <ol className="relative grid grid-cols-1 gap-12 md:grid-cols-3">
          <span
            aria-hidden="true"
            className="absolute left-4 right-[calc(100%/3-3rem)] top-4 hidden h-0.5 bg-neutral-500 md:block"
          />
          {howItWorks.map((step) => (
            <li
              key={step.number}
              className="flex flex-col text-center md:text-left"
            >
              <span
                aria-hidden="true"
                className="relative mx-auto mb-8 hidden size-8 rounded-full border-2 border-teal-300 bg-neutral-900 md:mx-0 md:block"
              />
              <span className="mb-6 font-heading text-6xl font-black text-orange-200">
                {step.number}
              </span>
              <h2 className="mb-6 text-preset-4">{step.title}</h2>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <PlanBuilder />
    </>
  );
}
