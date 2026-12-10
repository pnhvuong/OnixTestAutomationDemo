export class ApiLogger {
  private readonly recentLogs: string[] = [];

  public logRequest(method: string, endpoint: string): void {
    this.recentLogs.push(`Request: ${method} ${endpoint}`);
  }

  public logResponse(statusCode: number): void {
    this.recentLogs.push(`Response status: ${statusCode}`);
  }

  public getRecentLogs(): string {
    return this.recentLogs.join('\n');
  }
}
