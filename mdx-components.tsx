import type { MDXComponents } from "mdx/types";
import {
  CaseStudyGallery,
  CaseStudyScreenshot,
} from "@/components/molecules/CaseStudyMedia";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="case-study-heading text-2xl font-semibold tracking-tight text-foreground">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="case-study-section-label tech-label text-[0.78rem] font-semibold text-primary">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="case-study-subheading text-lg font-semibold tracking-tight text-foreground">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="case-study-paragraph text-sm leading-7 text-muted-foreground sm:text-base">
        {children}
      </p>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    ul: ({ children }) => (
      <ul className="case-study-list list-disc space-y-1 pl-5 text-sm text-muted-foreground sm:text-base">
        {children}
      </ul>
    ),
    code: ({ children }) => (
      <code className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="overflow-x-auto rounded-md border border-border bg-surface-muted p-4 text-xs text-foreground">
        {children}
      </pre>
    ),
    CaseStudyGallery,
    CaseStudyScreenshot,
    ...components,
  };
}
