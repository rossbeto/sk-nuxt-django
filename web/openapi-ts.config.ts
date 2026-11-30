// `pnpm gen:api` regenerates app/client from the API's schema (start the API first: make -C ../api up).
import {defineConfig} from "@hey-api/openapi-ts";

export default defineConfig({
  input: process.env.OPENAPI_URL ?? "http://127.0.0.1:14710/api/v1/openapi.json",
  output: "app/client",
  plugins: ["@hey-api/typescript"],
});
