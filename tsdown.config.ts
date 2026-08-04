import { defineConfig } from "tsdown";

const tsdownConfig = defineConfig({
  entry: ["src/index.ts"],
  deps: {
    onlyBundle: [],
  },
  dts: true,
  format: "esm",
  fixedExtension: false,
});

export default tsdownConfig;
