import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StoreService } from '../../../core/services/store.service';

@Component({
  selector: 'app-auth-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './auth-modal.html',
  styleUrl: './auth-modal.css'
})
export class AuthModal {
  readonly store = inject(StoreService);
  readonly loginForm = { email: '', password: '' };
  readonly registerForm = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  async submit(): Promise<void> {
    this.store.clearError();

    if (this.store.authModalType() === 'login') {
      if (!this.loginForm.email || !this.loginForm.password) {
        this.store.setError('Por favor complete todos los campos.');
        return;
      }

      if (!this.validateEmail(this.loginForm.email)) {
        this.store.setError('Por favor ingrese un email valido.');
        return;
      }

      const success = await this.store.login(this.loginForm.email, this.loginForm.password);
      if (success) {
        this.resetForms();
      }
      return;
    }

    if (
      !this.registerForm.name ||
      !this.registerForm.email ||
      !this.registerForm.password ||
      !this.registerForm.confirmPassword
    ) {
      this.store.setError('Por favor complete todos los campos.');
      return;
    }

    if (!this.validateEmail(this.registerForm.email)) {
      this.store.setError('Por favor ingrese un email valido.');
      return;
    }

    if (this.registerForm.password.length < 6) {
      this.store.setError('La contrasena debe tener al menos 6 caracteres.');
      return;
    }

    if (this.registerForm.password !== this.registerForm.confirmPassword) {
      this.store.setError('Las contrasenas no coinciden.');
      return;
    }

    const success = await this.store.register(
      this.registerForm.name,
      this.registerForm.email,
      this.registerForm.password
    );
    if (success) {
      this.resetForms();
    }
  }

  close(): void {
    this.store.closeAuthModal();
    this.resetForms();
  }

  switchType(): void {
    this.store.toggleAuthModalType();
    this.resetForms();
  }

  private resetForms(): void {
    this.loginForm.email = '';
    this.loginForm.password = '';
    this.registerForm.name = '';
    this.registerForm.email = '';
    this.registerForm.password = '';
    this.registerForm.confirmPassword = '';
  }

  private validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
