import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import viteTsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [reactRouter(), viteTsconfigPaths()],
});
