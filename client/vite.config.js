import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: `http://localhost:${process.env.API_PORT || 3005}`,
        secure: false,
      },
    },
  },

  plugins: [react()],
});