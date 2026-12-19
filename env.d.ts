/// <reference types="vite/client" />

declare module '*.md?legal' {
  const document: import('@/lib/legal').LegalDocument
  export default document
}
