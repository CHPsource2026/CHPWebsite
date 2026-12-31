import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function NewsStoryDetails({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group/story mt-2">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm text-sm font-semibold text-[#1a2b1f] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
        <span className="group-open/story:hidden">Read more</span>
        <span className="hidden group-open/story:inline">Show less</span>
        <span className="sr-only">: {title}</span>
        <ChevronDown size={16} aria-hidden="true" className="group-open/story:rotate-180" />
      </summary>
      <div className="mt-4 border-t border-[#1a2b1f]/11 pt-5">{children}</div>
    </details>
  );
}
