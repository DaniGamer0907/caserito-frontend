import { MenuItem } from './menu-item.model';

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  selectedProtein: string;
  quantity: number;
}
