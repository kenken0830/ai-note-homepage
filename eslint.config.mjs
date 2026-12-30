import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  // Vendored, minified Three.js. Keep linting the Street Walks source.
  { ignores: ["public/street-walks/three.js"] },
];

export default eslintConfig;
