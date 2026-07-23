import type { Metadata } from "next";

import { headquarters } from "@/lib/content";

export const metadata: Metadata = { title: "About us" };

export default function AboutPage() {
  return (
    <>
      <section>
        <h1>About Us</h1>
        <p>
          Coffeeroasters began its journey of exotic discovery in 1999,
          highlighting stories of coffee from around the world. We have since
          been dedicated to bringing the perfect cup - from bean to brew - in
          every shipment.
        </p>
      </section>

      <section>
        <picture>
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
          />
        </picture>

        <div>
          <h2>Our commitment</h2>
          <p>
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

      <section>
        <div>
          <h2>Uncompromising quality</h2>
          <p>
            Although we work with growers who pay close attention to all stages
            of harvest and processing, we employ, on our end, a rigorous quality
            control program to avoid over-roasting or baking the coffee dry.
            Every bag of coffee is tagged with a roast date and batch number.
            Our goal is to roast consistent, user-friendly coffee, so that
            brewing is easy and enjoyable.
          </p>
        </div>

        <picture>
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
          />
        </picture>
      </section>

      <section>
        <ul>
          {headquarters.map((hq) => (
            <li key={hq.country}>
              <img src={hq.illustration} alt="" />
              <h3>{hq.country}</h3>
              <address>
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
