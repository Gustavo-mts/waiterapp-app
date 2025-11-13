import { defineConfig } from "eslint/config"
import js from "@eslint/js"
import tseslint from "typescript-eslint"
import pluginReact from "eslint-plugin-react"

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
    settings: {
      "import/resolver": {
        node: {
          extensions: [".js", ".jsx", ".ts", ".tsx"],
        },
      },
    },
    rules: {
      "react-native/no-unused-styles": "off",
      "react-native/split-platform-components": "off",
      "react-native/no-color-literals": "off",
      "react-native/no-inline-styles": "off",
      "react/react-in-jsx-scope": "on",
    },
  },

  { files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"], plugins: { js }, extends: ["js/recommended"] },

  tseslint.configs.recommended,

  pluginReact.configs.flat.recommended,
])
