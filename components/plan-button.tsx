import Link from "next/link";

export default function PlanButton({
  children = "Create your plan",
}: {
  children?: React.ReactNode;
}) {
  return (
    <Link
      href="/plan"
      className="inline-block rounded-10 bg-teal-600 px-6 py-3 font-black text-white transition-colors hover:bg-teal-300"
    >
      {children}
    </Link>
  );
}
