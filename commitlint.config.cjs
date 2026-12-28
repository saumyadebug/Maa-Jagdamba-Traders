module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "header-max-length": [2, "always", 100],
    "scope-enum": [
      2,
      "always",
      ["api", "ci", "config", "db", "docs", "mobile", "previews", "repo", "shared", "validation"],
    ],
  },
};
