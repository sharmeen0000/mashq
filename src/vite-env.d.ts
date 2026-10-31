/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENABLE_REMOTE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
