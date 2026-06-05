import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import checker from "vite-plugin-checker";

export default defineConfig(() => {
    return {
        plugins: [tanstackStart(), react(), checker({ typescript: true, overlay: true })],
        server: { open: true },
    };
});
