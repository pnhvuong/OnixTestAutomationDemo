import { BaseFilterPanelComponent } from '@onix-console/components/common/base-filter-panel.component';
import { OrdersTextFilterCriterion } from '@onix-console/constants/orders/orders-filter-criteria';

export class OrdersFilterPanelComponent extends BaseFilterPanelComponent {
  public async fillTextCriterion(
    criterion: OrdersTextFilterCriterion,
    value: string,
  ): Promise<void> {
    const container = this.getCriterionContainer(criterion.label);
    await container.locator('input').fill(value);
  }
}
