import Microtext from "@/components/ui/microtext.astro";

export default {
  title: "Core/Microtext",
  component: Microtext,
  parameters: { layout: "padded" },
};

export const Default = { args: { class: "text-brand-line" } };
