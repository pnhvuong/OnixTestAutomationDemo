export interface ApiResult<TBody> {
  status: number;
  headers: Record<string, string>;
  body: TBody;
}
