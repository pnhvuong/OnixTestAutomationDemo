export class EquipmentTestDataGenerator {
  private constructor() {}

  public static generateSerialNumber(prefix = 'AUTO-EQP'): string {
    const now = new Date();

    const timestamp = [
      now.getFullYear(),
      this.pad(now.getMonth() + 1),
      this.pad(now.getDate()),
      '-',
      this.pad(now.getHours()),
      this.pad(now.getMinutes()),
      this.pad(now.getSeconds()),
      this.pad(now.getMilliseconds(), 3),
    ].join('');

    const randomSuffix = crypto.randomUUID().slice(0, 4).toUpperCase();

    return `${prefix}-${timestamp}-${randomSuffix}`;
  }

  private static pad(value: number, length = 2): string {
    return value.toString().padStart(length, '0');
  }
}
