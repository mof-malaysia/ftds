import Hem from "@/components/ui/hem.astro";

export default {
  title: "Core/Hem",
  component: Hem,
  parameters: { layout: "padded" },
};

export const Default = { args: { class: "text-brand-line" } };
export const Bill = { args: { height: 10, class: "text-brand-line" } };
export const Notice = { args: { height: 8, class: "text-brand-line" } };
