import base from "@mjt/config/eslint/base";

export default [...base, { ignores: ["node_modules/**", "coverage/**", "src/generated/**"] }];
