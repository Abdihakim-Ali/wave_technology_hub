import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig(({ command }) => ({
    base: command === "build"
        ? process.env.VITE_BASE || "/wave_technology_hub/"
        : "/",

    build: {
        rollupOptions: {
            input: {
                main: fileURLToPath(
                    new URL("./index.html", import.meta.url)
                ),

                about: fileURLToPath(
                    new URL("./about.html", import.meta.url)
                )
            }
        }
    }
}));