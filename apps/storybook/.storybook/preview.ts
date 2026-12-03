import { Preview } from "@storybook/react-vite";
import "./global.css";

const preview: Preview = {
  tags: ["autodocs"],
  globalTypes: {
    density: {
      description: "Component density (DESIGN.md)",
      toolbar: {
        title: "Density",
        icon: "component",
        items: [
          { value: "comfortable", title: "Comfortable (citizens)" },
          { value: "compact", title: "Compact (officers)" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    density: "comfortable",
    backgrounds: { value: "light" },
  },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.density =
        context.globals.density ?? "comfortable";
      return Story();
    },
  ],
  parameters: {
    backgrounds: {
      options: {
        light: { name: "light", value: "#F4F1E8" },
      },
    },
    options: {
      storySort: {
        order: ["Introduction", "Core", "App", "Marketing", "Examples"],
      },
    },
    deepControls: { enabled: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
