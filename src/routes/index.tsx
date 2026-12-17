import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "سند — مشكلتك توصل للمكان الصح" },
      { name: "description", content: "إجابة فورية وإرشاد موثّق ومندوب يعرف دفعتك، بالعربي والإنجليزي." },
      { property: "og:title", content: "سند — مشكلتك توصل للمكان الصح" },
      { property: "og:description", content: "اكتب مشكلتك مرة، وسند يوصلها للمسار الصحيح." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});
