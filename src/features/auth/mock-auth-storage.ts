/** Chave usada no localStorage para simular sessão (MVP sem backend). */
export const MOCK_AUTH_STORAGE_KEY = "isAuthenticated" as const;

export function isMockAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(MOCK_AUTH_STORAGE_KEY) === "true";
}

export function setMockAuthenticated(): void {
  window.localStorage.setItem(MOCK_AUTH_STORAGE_KEY, "true");
}

export function clearMockAuthenticated(): void {
  window.localStorage.removeItem(MOCK_AUTH_STORAGE_KEY);
}
