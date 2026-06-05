import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { PluginOption, defineConfig } from "vite";
import checker from "vite-plugin-checker";

export default defineConfig(({ mode }) => {
    const plugins: PluginOption[] = [];

    if (mode !== "test") {
        plugins.push(tanstackStart(), react());
    }

    if (mode === "development") {
        plugins.push(checker({ typescript: true, overlay: { initialIsOpen: false, position: "br" } }));
    }

    if (mode === "production") {
        plugins.push(nitro());
    }

    return {
        plugins,
        server: { port: 3000, open: true, host: true },
        resolve: { tsconfigPaths: true },
    };
});
