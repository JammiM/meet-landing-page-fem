/** @type {import('stylelint').Config} */
export default {
  extends: [
    "stylelint-config-standard-scss",
    "stylelint-config-idiomatic-order",
  ],
  ignoreFiles: ["dist/**", "node_modules/**"],
  rules: {
    "selector-class-pattern": null,
    "scss/selector-class-pattern": [
      "^[a-z]([-]?[a-z0-9]+)*(__[a-z0-9]([-]?[a-z0-9]+)*)?(--[a-z0-9]([-]?[a-z0-9]+)*)?$",
      {
        resolveNestedSelectors: true,
        message:
          "Expected class selector to match BEM naming convention (e.g., block__element--modifier)",
      },
    ],
    // Prevents .block .other-block nesting (forces flat BEM selectors)
    "selector-max-class": 2,
    // Prevents nesting more than 3 levels deep (block -> element -> modifier/media)
    "max-nesting-depth": 3,
  },
};
