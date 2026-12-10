import { BaseComponent } from '@framework/ui/components/base.component';
import { SearchBoxComponent } from '@shared/components/common/search-box.component';
import { UsersTableComponent } from './users-table.component';

export class UsersTabComponent extends BaseComponent {
  public static readonly LOCATOR = '#tabUsers';

  private get searchBox(): SearchBoxComponent {
    return new SearchBoxComponent(this.component.locator('.search-wrapper'), {
      input: '#user-list-free-text-search',
      searchButton: '#search-icon',
      clearButton: '#clear-search-icon',
    });
  }

  private get table(): UsersTableComponent {
    return new UsersTableComponent(this.component.locator(UsersTableComponent.LOCATOR));
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.waitUntilActive();
    await this.waitUntilDisplayed();
  }

  public async searchUserByEmail(email: string): Promise<void> {
    await this.searchBox.search(email);
  }

  public async openUserDetails(email: string): Promise<void> {
    await this.table.openUserDetailsByEmail(email);
  }

  public async getLastLogin(email: string): Promise<string | null> {
    return await this.table.getLastLogin(email);
  }

  public async scrollToUserLastLogin(email: string): Promise<void> {
    await this.table.scrollToUserLastLogin(email);
  }
}
