import type { Metadata } from "next";

import { howItWorks, planSteps } from "@/lib/content";

export const metadata: Metadata = { title: "Create your plan" };

export default function PlanPage() {
  return (
    <>
      <section>
        <h1>Create a plan</h1>
        <p>
          Build a subscription plan that best fits your needs. We offer an
          assortment of the best artisan coffees from around the globe delivered
          fresh to your door.
        </p>
      </section>

      <section>
        <div aria-hidden="true" />
        <ul>
          {howItWorks.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <h2>{step.title}</h2>
              <p>{step.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <ol>
          {planSteps.map((step, index) => (
            <li key={step.name}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.label}</h3>
            </li>
          ))}
        </ol>
      </section>

      <section>
        {planSteps.map((step) => (
          <fieldset key={step.name}>
            <legend>{step.legend}</legend>
            {step.options.map((option) => (
              <label key={option.value}>
                <input type="radio" name={step.name} value={option.value} />
                <span>{option.title}</span>
                <span>{option.description}</span>
              </label>
            ))}
          </fieldset>
        ))}
      </section>

      <section>
        <h2>Order Summary</h2>
        <p>
          “I drink coffee _____, with a _____ type of bean. _____ ground ala
          _____, sent to me _____.”
        </p>
        <button type="button">Create my plan!</button>
      </section>
    </>
  );
}
