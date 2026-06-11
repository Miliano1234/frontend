import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { House, HouseFilters } from '../../core/models/house.model';
import { HouseService } from '../../core/services/house.service';
import { propertyImage } from '../../shared/utils/property-media';

@Component({
  selector: 'app-home-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly houseService = inject(HouseService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  protected readonly auth = inject(AuthService);
  protected readonly cityExplorerImage = '/images1/city explorer.png';

  protected readonly filtersForm = this.fb.group({
    search: [''],
    city: [''],
    neighborhood: [''],
    status: [''],
    bedrooms: [''],
    priceMax: [''],
  });

  protected houses: House[] = [];
  protected featuredHouses: House[] = [];
  protected totalCount = 0;
  protected activePage = 1;
  protected hasNext = false;
  protected hasPrevious = false;
  protected isLoading = true;
  protected errorMessage = '';

  constructor() {
    this.loadHouses();
  }

  protected loadHouses(page = 1): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.activePage = page;

    this.houseService
      .getHouses(this.buildFilters(page))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.houses = response.results;
          this.featuredHouses = response.results.slice(0, 3);
          this.totalCount = response.count;
          this.hasNext = !!response.next;
          this.hasPrevious = !!response.previous;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage = 'Unable to load the property inventory right now.';
          this.isLoading = false;
          this.cdr.markForCheck();
        },
      });
  }

  protected applyFilters(): void {
    this.loadHouses(1);
  }

  protected resetFilters(): void {
    this.filtersForm.reset({
      search: '',
      city: '',
      neighborhood: '',
      status: '',
      bedrooms: '',
      priceMax: '',
    });
    this.loadHouses(1);
  }

  protected goToPage(direction: 'next' | 'previous'): void {
    const page = direction === 'next' ? this.activePage + 1 : this.activePage - 1;
    if (page < 1) {
      return;
    }
    this.loadHouses(page);
  }

  protected openFavorites(): void {
    if (this.auth.isAuthenticated()) {
      void this.router.navigateByUrl('/favorites');
      return;
    }

    void this.router.navigateByUrl('/login');
  }

  protected coverFor(house: House, offset = 0): string {
    return propertyImage(house, offset);
  }

  private buildFilters(page: number): HouseFilters {
    const values = this.filtersForm.getRawValue();
    return {
      page,
      search: values.search?.trim() || undefined,
      city: values.city?.trim() || undefined,
      neighborhood: values.neighborhood?.trim() || undefined,
      status: values.status || undefined,
      bedrooms: values.bedrooms ? Number(values.bedrooms) : undefined,
      price__lte: values.priceMax ? Number(values.priceMax) : undefined,
    };
  }
}
