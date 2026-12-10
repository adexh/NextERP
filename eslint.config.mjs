import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...nextVitals,
  { rules: { "react-hooks/set-state-in-effect": "warn", "react-hooks/immutability": "warn" } },
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
];

export default config;
