import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { CartSidebar } from '../../shared/components/cart-sidebar/cart-sidebar';
import { StoreService } from '../../core/services/store.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, CartSidebar],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  readonly store = inject(StoreService);
  readonly selectedProteins = signal<Record<string, string>>(
    this.store.menuItems.reduce(
      (acc, item) => ({ ...acc, [item.id]: item.proteins[0] }),
      {} as Record<string, string>
    )
  );
  readonly addedStates = signal<Record<string, boolean>>({});

  scrollToMenu(): void {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  }

  setProtein(menuItemId: string, protein: string): void {
    this.selectedProteins.update((current) => ({ ...current, [menuItemId]: protein }));
  }

  addToCart(itemId: string): void {
    const item = this.store.menuItems.find((menuItem) => menuItem.id === itemId);
    if (!item) {
      return;
    }

    const added = this.store.addToCart(
      item,
      this.selectedProteins()[itemId] ?? item.proteins[0]
    );

    if (!added) {
      return;
    }

    this.addedStates.update((current) => ({ ...current, [itemId]: true }));
    window.setTimeout(() => {
      this.addedStates.update((current) => ({ ...current, [itemId]: false }));
    }, 1500);
  }
}
