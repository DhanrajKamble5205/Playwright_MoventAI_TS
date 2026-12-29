import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier";
 
export default tseslint.config(
  tseslint.configs.recommended,
  eslintConfigPrettier,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
    },
  }
<<<<<<< HEAD
);
=======
);
>>>>>>> ab5f979cb2de320a8dadb907e8d3ee3e41a48c41
