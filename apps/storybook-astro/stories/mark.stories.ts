import Mark from "@/components/ui/mark.astro";

export default {
  title: "Core/Mark",
  component: Mark,
  parameters: { layout: "centered" },
};

export const Default = { args: {} };
export const Titled = { args: { title: "FTDS" } };
export const Size16 = { args: { size: 16, title: "FTDS, 16px" } };
export const Size48 = { args: { size: 48, title: "FTDS, 48px" } };
export const Size96 = { args: { size: 96, title: "FTDS, 96px" } };
export const Size160 = { args: { size: 160, title: "FTDS, 160px" } };
