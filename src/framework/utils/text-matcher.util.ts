import { StringUtil } from './string.util';

export class TextMatcher {
  private constructor() {}

  public static equalsIgnoreCase(actual: string, expected: string): boolean {
    return (
      StringUtil.normalizeText(actual).toLowerCase() ===
      StringUtil.normalizeText(expected).toLowerCase()
    );
  }

  public static exactIgnoreCase(value: string): RegExp {
    const normalizedValue = StringUtil.normalizeText(value);

    const escapedValue = this.escapeRegExp(normalizedValue);

    const flexibleWhitespace = escapedValue.replace(/\s+/g, '[\\s\\u00a0]+');

    return new RegExp(`^[\\s\\u00a0]*${flexibleWhitespace}[\\s\\u00a0]*$`, 'i');
  }

  private static escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
