import { BaseTableComponent } from '@framework/ui/components/base-table.component';

export abstract class BaseOrganizationSwitcherTableComponent extends BaseTableComponent {
  protected abstract get descriptionColumnKey(): string;

  public async selectByDescription(name: string): Promise<void> {
    await this.selectRowByColumnValue(this.descriptionColumnKey, name);
  }
}
