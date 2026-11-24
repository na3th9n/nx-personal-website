// content.yaml is imported as raw text (turbopack rule in next.config.ts).
declare module "*.yaml" {
  const text: string;
  export default text;
}
