import type { Metadata } from "next";
import { BASE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(`https://arun-lal.github.io${BASE}/`),
  title: "AI Engineering: a study playbook",
  description:
    "A personal study playbook on AI engineering. It starts with the basics of LLM inference: one prompt from tokens to the KV cache, with block diagrams, interactive figures and a 12-week lab roadmap for serving models with vLLM on Kubernetes.",
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: {
    title: "AI Engineering",
    description: "A study playbook on AI engineering, starting with LLM inference: tokens, attention, sampling, the KV cache and serving.",
    type: "website",
    images: [`${BASE}/share.jpg`],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&family=DM+Mono:wght@400;500&display=swap"
        />
        <link rel="stylesheet" href={`${BASE}/katex/katex.min.css`} />
        <link rel="stylesheet" href={`${BASE}/site.css`} />
      </head>
      <body>{children}</body>
    </html>
  );
}
