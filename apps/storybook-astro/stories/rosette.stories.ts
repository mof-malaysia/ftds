import Rosette from "@/components/ui/rosette.astro";

export default {
  title: "Core/Rosette",
  component: Rosette,
  parameters: { layout: "centered" },
};

export const Default = { args: { size: 300, class: "text-brand-line" } };
export const Small = {
  args: { kind: "s", size: 132, class: "text-brand-line" },
};
