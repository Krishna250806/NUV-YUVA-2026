import fs from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import * as esbuild from "esbuild";

/**
 * Dev/build-time structural guard ensuring src/data/committee.ts
 * strictly exports exactly 3 core members and 10 teams.
 */
function verifyCommitteeCountsPlugin(): Plugin {
  const committeePath = fileURLToPath(new URL("./src/data/committee.ts", import.meta.url));

  const validate = async () => {
    const source = fs.readFileSync(committeePath, "utf8");
    const { code } = await esbuild.transform(source, { loader: "ts", format: "esm" });
    const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`;
    const mod = (await import(dataUrl)) as { core?: unknown[]; teams?: unknown[] };

    if (!Array.isArray(mod.core) || mod.core.length !== 3) {
      throw new Error(
        `[committee-check] Build failed: expected core.length === 3, received ${mod.core?.length ?? "undefined"}`,
      );
    }
    if (!Array.isArray(mod.teams) || mod.teams.length !== 10) {
      throw new Error(
        `[committee-check] Build failed: expected teams.length === 10, received ${mod.teams?.length ?? "undefined"}`,
      );
    }
  };

  return {
    name: "verify-committee-counts",
    async buildStart() {
      await validate();
    },
  };
}

export default defineConfig({
  plugins: [react(), verifyCommitteeCountsPlugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "three-core": ["three"],
          "three-react": ["@react-three/fiber", "@react-three/drei"],
          "three-fx": ["@react-three/postprocessing", "postprocessing"],
          motion: ["gsap", "lenis"],
          forms: ["react-hook-form", "@hookform/resolvers", "zod"],
        },
      },
    },
  },
});
