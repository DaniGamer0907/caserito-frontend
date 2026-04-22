import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StoreService } from '../../core/services/store.service';
import { AuthModal } from '../../shared/components/auth-modal/auth-modal';

@Component({
  selector: 'app-main-layout',
  imports: [CommonModule, RouterOutlet, AuthModal],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css'
})
export class MainLayout {
  readonly store = inject(StoreService);
}
