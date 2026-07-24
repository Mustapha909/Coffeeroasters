import type { Metadata } from "next";

import { headquarters } from "@/lib/content";

export const metadata: Metadata = { title: "About us" };

export default function AboutPage() {
  return (
    <>
      <section className="rounded-10 bg-cover bg-center py-30 text-white bg-[url('/assets/about/mobile/image-hero-whitecup.jpg')] md:bg-[url('/assets/about/tablet/image-hero-whitecup.jpg')] lg:bg-[url('/assets/about/desktop/image-hero-whitecup.jpg')]">
        <div className="mx-6 max-w-[445px] text-center md:mx-14 md:text-left lg:mx-24">
          <h1 className="mb-6 text-preset-1">About Us</h1>
          <p>
            Coffeeroasters began its journey of exotic discovery in 1999,
            highlighting stories of coffee from around the world. We have since
            been dedicated to bringing the perfect cup - from bean to brew - in
            every shipment.
          </p>
        </div>
      </section>
      <section className="flex flex-col items-center gap-10 py-12 text-center md:flex-row lg:py-24 lg:gap-28 lg:text-left">
        <picture className="w-full lg:w-auto lg:shrink-0">
          <source
            media="(min-width: 1100px)"
            srcSet="/assets/about/desktop/image-commitment.jpg"
          />
          <source
            media="(min-width: 768px)"
            srcSet="/assets/about/tablet/image-commitment.jpg"
          />
          <img
            src="/assets/about/mobile/image-commitment.jpg"
            alt="Coffee beans"
            className="w-full rounded-10"
          />
        </picture>
        <div className="max-w-xl">
          <h2 className="mb-6 text-preset-2">Our commitment</h2>
          <p className="text-neutral-500">
            We’re built on a simple mission and a commitment to doing good along
            the way. We want to make it easy for you to discover and brew the
            world’s best coffee at home. It all starts at the source. To locate
            the specific lots we want to purchase, we travel nearly 60 days a
            year trying to understand the challenges and opportunities in each
            of these places. We collaborate with exceptional coffee growers and
            empower a global community of farmers through with well above
            fair-trade benchmarks.
          </p>
        </div>
      </section>
      <section className="mt-32 mb-24 flex flex-col gap-10 rounded-10 bg-neutral-900 px-6 pb-12 text-center text-white md:px-14 lg:flex-row lg:items-end lg:gap-20 lg:px-24 lg:pt-16 lg:pb-16 lg:text-left">
        <div className="order-2 lg:order-1 lg:flex-1 lg:self-start">
          <h2 className="mb-6 text-preset-2">Uncompromising quality</h2>
          <p>
            Although we work with growers who pay close attention to all stages
            of harvest and processing, we employ, on our end, a rigorous quality
            control program to avoid over-roasting or baking the coffee dry.
            Every bag of coffee is tagged with a roast date and batch number.
            Our goal is to roast consistent, user-friendly coffee, so that
            brewing is easy and enjoyable.
          </p>
        </div>
        <picture className="order-1 lg:order-2 lg:shrink-0">
          <source
            media="(min-width: 1100px)"
            srcSet="/assets/about/desktop/image-quality.jpg"
          />
          <source
            media="(min-width: 768px)"
            srcSet="/assets/about/tablet/image-quality.jpg"
          />
          <img
            src="/assets/about/mobile/image-quality.jpg"
            alt="Coffee beans"
            className="mx-auto -mt-24 rounded-10 lg:-mt-40"
          />
        </picture>
      </section>
      <section className="py-16 text-center md:text-left">
        <h2 className="mb-16 text-preset-3 text-neutral-500">
          Our headquarters
        </h2>
        <ul
          role="list"
          className="grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-8"
        >
          {headquarters.map((hq) => (
            <li key={hq.country}>
              <img
                src={hq.illustration}
                alt=""
                className="mx-auto mb-10 h-14 md:mx-0"
              />
              <h3 className="mb-6 text-preset-4">{hq.country}</h3>
              <address className="not-italic ">
                {hq.lines.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
                <a href={`tel:${hq.phone.replace(/\s/g, "")}`}>{hq.phone}</a>
              </address>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
