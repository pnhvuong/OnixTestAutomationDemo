export class StringUtil {
  private constructor() {}

  public static normalizeText(value: string): string {
    return value
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
}
