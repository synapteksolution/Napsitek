/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string
  /** ID de medición de Google Analytics 4 (G-XXXXXXXXXX). Opcional. */
  readonly VITE_GA_MEASUREMENT_ID?: string
}
