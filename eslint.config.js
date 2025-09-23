// eslint.config.js
import babelParser from "@babel/eslint-parser";
import pluginReact from "eslint-plugin-react";
import pluginReactNative from "eslint-plugin-react-native";

export default [
  {
    files: ["**/*.{js,jsx}"],

    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false, // needed for babel parser in many setups
        babelOptions: {
          presets: ["@babel/preset-react"],
        },
      },
      globals: pluginReactNative.environments["react-native"].globals,
    },

    plugins: {
      react: pluginReact,
      "react-native": pluginReactNative,
    },

    settings: {
      react: {
        version: "detect",
      },
    },

    rules: {
      ...pluginReact.configs.recommended.rules,
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",
    },

    linterOptions: {
      reportUnusedDisableDirectives: true,
    },
  },
];
