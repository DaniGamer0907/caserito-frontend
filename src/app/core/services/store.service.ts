import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { MenuItem } from '../models/menu-item.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  readonly brand = 'Caseritos';
  readonly whatsappNumber = '573016221347';
  readonly featureCards = [
    {
      icon: 'S',
      title: 'Sabor Casero',
      text: 'Cocinamos con recetas tradicionales y el amor de hogar.'
    },
    {
      icon: 'F',
      title: 'Ingredientes Frescos',
      text: 'Usamos solo ingredientes frescos y de la mejor calidad.'
    },
    {
      icon: 'W',
      title: 'Pedidos Rapidos',
      text: 'Pide facil por WhatsApp y recibe tu almuerzo al instante.'
    }
  ];
  readonly menuItems: MenuItem[] = [
    {
      id: 'seco',
      name: 'Almuerzo Seco',
      description:
        'Arroz + lentejas + ensalada + patacon + jugo. Incluye proteina a eleccion.',
      price: 13000,
      image:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-eMu5FvGyMG2rfjj8KO2AfRXCw0tzTo.png',
      proteins: ['Cerdo asado', 'Pechuga bechamel', 'Cerdo BBQ']
    },
    {
      id: 'corriente',
      name: 'Almuerzo Corriente',
      description:
        'Arroz + lentejas + ensalada + patacon + sopa del dia + jugo. El almuerzo mas completo.',
      price: 16000,
      image:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-eMu5FvGyMG2rfjj8KO2AfRXCw0tzTo.png',
      proteins: ['Cerdo asado', 'Pechuga bechamel', 'Cerdo BBQ']
    }
  ];
  private readonly users: Array<{ email: string; password: string; name: string }> = [];
  readonly cart = signal<CartItem[]>([]);
  readonly user = signal<User | null>(null);
  readonly mobileMenuOpen = signal(false);
  readonly showAuthModal = signal(false);
  readonly authModalType = signal<'login' | 'register'>('login');
  readonly loading = signal(false);
  readonly error = signal('');
  readonly isAuthenticated = computed(() => this.user() !== null);
  readonly cartTotal = computed(() =>
    this.cart().reduce((total, item) => total + item.menuItem.price * item.quantity, 0)
  );
  readonly cartCount = computed(() =>
    this.cart().reduce((count, item) => count + item.quantity, 0)
  );

  openAuthModal(type: 'login' | 'register'): void {
    this.authModalType.set(type);
    this.showAuthModal.set(true);
    this.mobileMenuOpen.set(false);
    this.error.set('');
  }

  closeAuthModal(): void {
    this.showAuthModal.set(false);
    this.error.set('');
    this.loading.set(false);
  }

  toggleAuthModalType(): void {
    this.authModalType.update((type) => (type === 'login' ? 'register' : 'login'));
    this.error.set('');
    this.loading.set(false);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((value) => !value);
  }

  logout(): void {
    this.user.set(null);
    this.cart.set([]);
    this.mobileMenuOpen.set(false);
  }

  addToCart(item: MenuItem, protein: string): boolean {
    if (!this.isAuthenticated()) {
      this.openAuthModal('login');
      return false;
    }

    this.cart.update((currentCart) => {
      const existingItem = currentCart.find(
        (cartItem) =>
          cartItem.menuItem.id === item.id && cartItem.selectedProtein === protein
      );

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.id === existingItem.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [
        ...currentCart,
        {
          id: this.createId(),
          menuItem: item,
          selectedProtein: protein,
          quantity: 1
        }
      ];
    });
    return true;
  }

  updateQuantity(itemId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(itemId);
      return;
    }

    this.cart.update((currentCart) =>
      currentCart.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  }

  removeFromCart(itemId: string): void {
    this.cart.update((currentCart) => currentCart.filter((item) => item.id !== itemId));
  }

  clearCart(): void {
    this.cart.set([]);
  }

  async login(email: string, password: string): Promise<boolean> {
    this.loading.set(true);
    await this.delay(500);

    const foundUser = this.users.find(
      (user) => user.email === email && user.password === password
    );

    if (!foundUser) {
      this.error.set('Email o contrasena incorrectos.');
      this.loading.set(false);
      return false;
    }

    this.user.set({
      id: this.createId(),
      name: foundUser.name,
      email: foundUser.email
    });
    this.loading.set(false);
    this.closeAuthModal();
    return true;
  }

  async register(name: string, email: string, password: string): Promise<boolean> {
    this.loading.set(true);
    await this.delay(500);

    if (this.users.some((user) => user.email === email)) {
      this.error.set('Este email ya esta registrado.');
      this.loading.set(false);
      return false;
    }

    this.users.push({ name, email, password });
    this.user.set({
      id: this.createId(),
      name,
      email
    });
    this.loading.set(false);
    this.closeAuthModal();
    return true;
  }

  setError(message: string): void {
    this.error.set(message);
  }

  clearError(): void {
    this.error.set('');
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  }

  openWhatsApp(baseMessage?: string): void {
    const url = baseMessage
      ? `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(baseMessage)}`
      : `https://wa.me/${this.whatsappNumber}`;
    window.open(url, '_blank', 'noopener');
  }

  submitWhatsAppOrder(): void {
    if (!this.cart().length) {
      return;
    }

    const orderDetails = this.cart()
      .map(
        (item) =>
          `- ${item.quantity}x ${item.menuItem.name} (${item.selectedProtein}) - ${this.formatPrice(item.menuItem.price * item.quantity)}`
      )
      .join('\n');

    this.openWhatsApp(
      `Hola! Quiero hacer un pedido:\n\n${orderDetails}\n\nTotal: ${this.formatPrice(this.cartTotal())}`
    );
  }

  private createId(): string {
    return Math.random().toString(36).slice(2, 10);
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }
}
