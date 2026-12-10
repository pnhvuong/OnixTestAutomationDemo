export interface ApiAuthentication {
  getHeaders(): Promise<Record<string, string>>;
}
