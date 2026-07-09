// Ambient declarations so a standalone `tsc` accepts non-code imports that
// Next.js handles through its own build pipeline.
declare module "*.css";
declare module "*.svg" {
  const content: string;
  export default content;
}
