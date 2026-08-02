"use client";

import { useRef, useState } from "react";

import { planSteps, pricePerShipment, shipmentsPerMonth } from "@/lib/content";

export type Selections = Record<string, string | null>;

const emptySelections: Selections = Object.fromEntries(
  planSteps.map((step) => [step.name, null] as [string, string | null]),
);

/** One slot in the summary sentence: the chosen value, or an empty blank.
 *  `valueClass` differs by background — teal-300 on dark, teal-600 on cream. */
function Slot({
  label,
  valueClass,
}: {
  label: string | null;
  valueClass: string;
}) {
  return label ? (
    <span className={valueClass}>{label}</span>
  ) : (
    <span className="text-neutral-500">_____</span>
  );
}

export default function PlanBuilder() {
  const [selections, setSelections] = useState<Selections>(emptySelections);
  const [openGroups, setOpenGroups] = useState<Set<string>>(
    () => new Set([planSteps[0].name]),
  );
  const dialogRef = useRef<HTMLDialogElement>(null);

  function choose(group: string, value: string) {
    setSelections((previous) => ({ ...previous, [group]: value }));

    const index = planSteps.findIndex((step) => step.name === group);
    const nextStep = planSteps[index + 1];
    if (nextStep) {
      revealGroup(nextStep.name);
    }
  }

  function revealGroup(group: string) {
    setOpenGroups((current) => new Set(current).add(group));
  }

  function toggleGroup(group: string) {
    setOpenGroups((current) => {
      const next = new Set(current);
      if (next.has(group)) {
        next.delete(group);
      } else {
        next.add(group);
      }
      return next;
    });
  }

  const isCapsule = selections["brew-method"] === "capsule";

  /** Grind is meaningless for capsules, so it isn't required in that case. */
  const requiredGroups = planSteps
    .map((step) => step.name)
    .filter((name) => !(isCapsule && name === "grind-type"));

  const isComplete = requiredGroups.every((name) => selections[name] !== null);

  /** The human-readable title for whatever is selected in a group. */
  function labelFor(groupName: string) {
    const value = selections[groupName];
    if (!value) return null;
    const step = planSteps.find((candidate) => candidate.name === groupName);
    return (
      step?.options.find((option) => option.value === value)?.title ?? null
    );
  }

  const quantity = selections["quantity"];
  const frequency = selections["delivery-frequency"];
  const monthlyCents =
    quantity && frequency
      ? pricePerShipment[quantity][frequency] * shipmentsPerMonth[frequency]
      : 0;
  const monthlyPrice = `$${(monthlyCents / 100).toFixed(2)}`;

  /** The sentence appears twice — dark panel and modal — so it lives once. */
  function summarySentence(valueClass: string) {
    return (
      <>
        “I drink my coffee{" "}
        {labelFor("brew-method") ? (
          <>
            {isCapsule ? "using " : "as "}
            <Slot label={labelFor("brew-method")} valueClass={valueClass} />
          </>
        ) : (
          <Slot label={null} valueClass={valueClass} />
        )}
        , with a <Slot label={labelFor("bean-type")} valueClass={valueClass} />{" "}
        type of bean.{" "}
        <Slot label={labelFor("quantity")} valueClass={valueClass} />
        {!isCapsule && (
          <>
            {" "}
            ground ala{" "}
            <Slot label={labelFor("grind-type")} valueClass={valueClass} />
          </>
        )}
        , sent to me{" "}
        <Slot label={labelFor("delivery-frequency")} valueClass={valueClass} />
        .”
      </>
    );
  }

  return (
    <div className="py-16 lg:mx-auto lg:grid lg:max-w-[1110px] lg:grid-cols-[15rem_1fr] lg:gap-20 lg:py-24">
      <nav
        aria-label="Plan steps"
        className="mb-16 lg:sticky lg:top-12 lg:mb-0 lg:self-start"
      >
        <ol className="flex flex-col gap-4">
          {planSteps.map((step, index) => {
            const isAnswered = selections[step.name] !== null;

            return (
              <li
                key={step.name}
                className={
                  index > 0 ? "border-t border-neutral-500/25 pt-4" : ""
                }
              >
                <button
                  type="button"
                  onClick={() => revealGroup(step.name)}
                  className={`flex items-baseline gap-6 font-heading text-preset-4 font-black transition-colors hover:text-neutral-900 ${
                    isAnswered ? "text-neutral-900" : "text-neutral-500"
                  }`}
                >
                  <span className={isAnswered ? "text-teal-600" : ""}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="flex flex-col gap-12">
        {planSteps.map((step) => {
          const isOpen = openGroups.has(step.name);
          const panelId = `${step.name}-panel`;

          return (
            <fieldset
              key={step.name}
              className="border-t border-neutral-500/25 pt-6"
            >
              <legend className="w-full">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleGroup(step.name)}
                  className="flex w-full items-center justify-between gap-4 text-left font-heading text-preset-4 font-black text-neutral-500 lg:text-preset-3"
                >
                  {step.legend}
                  <img
                    src="/assets/plan/desktop/icon-arrow.svg"
                    alt=""
                    className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </legend>

              <div
                id={panelId}
                hidden={!isOpen}
                className="mt-8 flex flex-col gap-3 md:flex-row"
              >
                {step.options.map((option) => {
                  const isSelected = selections[step.name] === option.value;

                  return (
                    <label
                      key={option.value}
                      className={`flex w-full cursor-pointer flex-col gap-3 rounded-lg p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal-600 md:aspect-square md:min-w-0 md:max-w-[180px] md:flex-1 md:p-5 ${
                        isSelected
                          ? "bg-teal-600 text-white"
                          : "bg-neutral-100 hover:bg-teal-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name={step.name}
                        value={option.value}
                        checked={isSelected}
                        onChange={() => choose(step.name, option.value)}
                        className="sr-only"
                      />
                      <span className="font-heading text-preset-5 font-black">
                        {option.title}
                      </span>
                      <span>{option.description}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          );
        })}

        <section className="mt-12">
          <div className="rounded-lg bg-neutral-900 px-6 py-8 text-white md:px-12">
            <h2 className="mb-4 text-preset-8 uppercase text-neutral-500">
              Order summary
            </h2>
            <p className="font-heading text-preset-4 font-black lg:text-preset-3">
              {summarySentence("text-teal-300")}
            </p>
          </div>

          <div className="mt-10 flex justify-end">
            <button
              type="button"
              disabled={!isComplete}
              onClick={() => dialogRef.current?.showModal()}
              className="rounded-10 bg-teal-600 px-8 py-4 font-heading font-black text-white transition-colors hover:bg-teal-300 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:hover:bg-neutral-200"
            >
              Create your plan
            </button>
          </div>
        </section>

        <dialog
          ref={dialogRef}
          aria-labelledby="order-summary-title"
          onClick={(event) => {
            if (event.target === dialogRef.current) dialogRef.current.close();
          }}
          className="m-auto w-[calc(100%-2rem)] max-w-[540px] rounded-lg p-0 backdrop:bg-neutral-900/60"
        >
          <h2
            id="order-summary-title"
            className="rounded-t-lg bg-neutral-900 px-6 py-8 font-heading text-preset-3 font-black text-white md:px-12"
          >
            Order Summary
          </h2>

          <div className="bg-neutral-50 px-6 py-8 md:px-12">
            <p className="mb-6 font-heading text-preset-4 font-black">
              {summarySentence("text-teal-600")}
            </p>
            <p className="mb-10 text-neutral-500">
              Is this correct? You can proceed to checkout or go back to plan
              selection if something is off. Subscription discount codes can
              also be redeemed at the checkout.
            </p>
            <div className="flex flex-col items-stretch gap-6 md:flex-row md:items-center md:justify-between">
              <p className="font-heading text-preset-3 font-black">
                {monthlyPrice}/ mo
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="rounded-10 bg-teal-600 px-8 py-4 font-heading font-black text-white transition-colors hover:bg-teal-300"
              >
                Checkout
              </button>
            </div>
          </div>
        </dialog>
      </div>
    </div>
  );
}
