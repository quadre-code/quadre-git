module.exports = {
  parserOptions: { sourceType: "module" },
  extends: "moody-tsx",
  env: { es6: true, node: true },
  globals: {
    $: false,
    brackets: false,
    define: false,
    window: false,
  },
  rules: {
    "max-len": "off",
    "no-invalid-this": "off",
    "operator-linebreak": "off",
    "multiline-ternary": "off",
    "@typescript-eslint/member-delimiter-style": "off",
  },
  overrides: [
    // TypeScript
    {
      files: [
        "**/*.ts",
        "**/*.tsx"
      ],
      excludedFiles: "**/*.js",
      rules: {
        "@typescript-eslint/naming-convention": "off",
        "@typescript-eslint/explicit-function-return-type": "off",
        "@typescript-eslint/array-type": "off",
      }
    },
    {
      files: [
        "src/declarations/**/*.ts"
      ],
      excludedFiles: "**/*.js",
      rules: {
        "@typescript-eslint/no-unused-vars": "off",
      }
    }
  ]
};
