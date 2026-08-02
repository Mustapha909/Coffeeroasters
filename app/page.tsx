import Card from "@/components/card";
import PlanButton from "@/components/plan-button";
import { benefits, coffees, howItWorks } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="rounded-10 bg-cover bg-center py-12 text-white bg-[url('/assets/home/mobile/image-hero-coffeepress.jpg')] md:bg-[url('/assets/home/tablet/image-hero-coffeepress.jpg')] lg:bg-[url('/assets/home/desktop/image-hero-coffeepress.jpg')]">
        <div className="m-16 max-w-[540px] text-center md:max-w-[420px] lg:max-w-[500px] lg:text-left">
          <h1 className="text-preset-1">Great coffee made simple.</h1>
          <p className="pb-8">
            Start your mornings with the world’s best coffees. Try our expertly
            curated artisan coffees from our best roasters delivered directly to
            your door, at your schedule.
          </p>
          <PlanButton />
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <h2 className="bg-linear-to-b from-neutral-500 to-neutral-50 bg-clip-text text-center font-heading text-[clamp(2.5rem,11vw,9.375rem)] leading-none font-black lowercase text-transparent">
          Our collection
        </h2>
        <ul
          role="list"
          className="-mt-2 mx-auto flex max-w-[1040px] flex-col items-center gap-16 md:-mt-6 md:items-stretch md:gap-20 lg:-mt-10 lg:grid lg:grid-cols-4 lg:justify-items-center lg:gap-8"
        >
          {coffees.map((coffee) => (
            <Card
              key={coffee.name}
              image={coffee.image}
              imageAlt={`${coffee.name} Coffee`}
              title={coffee.name}
              description={coffee.description}
              className="grid max-w-[220px] grid-cols-1 justify-items-center gap-2 text-center md:max-w-none md:grid-cols-[auto_1fr] md:grid-rows-[auto_auto] md:items-center md:justify-items-start md:gap-x-8 md:gap-y-1 md:text-left lg:max-w-[220px] lg:grid-cols-1 lg:grid-rows-none lg:justify-items-center lg:gap-2 lg:text-center"
              imageClassName="mb-6 h-[190px] w-auto object-contain md:row-span-2 md:mb-0 md:h-[150px] lg:mb-6 lg:h-[240px]"
              titleClassName="mb-2 text-preset-5 md:mb-1 lg:mb-2"
            />
          ))}
        </ul>
      </section>

      <section className="py-8">
        <div className="rounded-10 bg-neutral-900 px-6 pt-16 pb-16 text-center text-white md:px-16 md:pb-40 lg:px-24">
          <h2 className="mb-6 text-preset-2">Why choose us?</h2>
          <p className="mx-auto max-w-135">
            A large part of our role is choosing which particular coffees will
            be featured in our range. This means working closely with the best
            coffee growers to give you a more impactful experience on every
            level.
          </p>
        </div>

        <ul className="-mt-8 grid grid-cols-1 gap-8 px-6 md:px-12 md:-mt-32 lg:grid-cols-3 lg:px-16">
          {benefits.map((benefit) => (
            <Card
              key={benefit.title}
              image={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              className="flex flex-col items-center gap-8 rounded-10 bg-teal-600 px-10 py-14 text-center"
              imageClassName="h-20 shrink-0"
              titleClassName="text-preset-4"
            />
          ))}
        </ul>
      </section>

      <section className="py-8">
        <h2 className="mb-10 text-preset-3 text-neutral-500">How it works</h2>
        <ol className="relative grid grid-cols-1 gap-12 md:grid-cols-3">
          <span
            aria-hidden="true"
            className="absolute left-4 right-[calc(100%/3-3rem)] top-4 hidden h-0.5 bg-orange-200 md:block"
          />
          {howItWorks.map((step) => (
            <li key={step.number} className="flex flex-col">
              <span
                aria-hidden="true"
                className="relative mb-10 hidden size-8 rounded-full border-2 border-teal-600 bg-neutral-50 md:block"
              />
              <span className="mb-6 font-heading text-5xl font-black text-orange-200">
                {step.number}
              </span>
              <h3 className="mb-6 text-preset-4">{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <PlanButton />
        </div>
      </section>
    </>
  );
}
