import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { House } from '../../core/models/house.model';
import { HouseService } from '../../core/services/house.service';
import { propertyImage } from '../../shared/utils/property-media';

@Component({
  selector: 'app-favorites-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './favorites-page.html',
  styleUrl: './favorites-page.scss',
})
export class FavoritesPageComponent {
  private readonly houseService = inject(HouseService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);

  protected houses: House[] = [];
  protected isLoading = true;
  protected errorMessage = '';

  constructor() {
    this.houseService
      .getFavorites()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (houses) => {
          this.houses = houses;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage = 'Unable to load your saved listings.';
          this.isLoading = false;
          this.cdr.markForCheck();
        },
      });
  }

  protected coverFor(house: House): string {
    return propertyImage(house);
  }
}
