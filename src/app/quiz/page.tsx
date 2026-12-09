import { pageMeta } from "@/lib/seo";

export { default } from "./preview/page";

export const metadata = pageMeta({
  title: "Natural Hair Quiz: Find Your Routine",
  description: "Answer four quick questions to find a product routine for your hair type and goals. The porosity question is optional.",
  path: "/quiz",
});
