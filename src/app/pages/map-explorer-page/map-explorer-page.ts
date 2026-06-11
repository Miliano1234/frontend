import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { House } from '../../core/models/house.model';
import { HouseService } from '../../core/services/house.service';
import { propertyImage } from '../../shared/utils/property-media';

interface MapPoint {
  house: House;
  left: number;
  top: number;
}

@Component({
  selector: 'app-map-explorer-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './map-explorer-page.html',
  styleUrl: './map-explorer-page.scss',
})
export class MapExplorerPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly houseService = inject(HouseService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);

  protected readonly filtersForm = this.fb.group({
    city: [''],
    status: [''],
  });

  protected houses: House[] = [];
  protected points: MapPoint[] = [];
  protected selectedHouse: House | null = null;
  protected isLoading = true;
  protected errorMessage = '';
  protected userCoords: { lat: number; lng: number } | null = null;

  constructor() {
    this.loadInventory();
  }

  protected loadInventory(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const values = this.filtersForm.getRawValue();
    this.houseService
      .getHouses({
        city: values.city?.trim() || undefined,
        status: values.status || undefined,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.houses = response.results;
          this.points = this.computePoints(response.results);
          this.selectedHouse = response.results[0] ?? null;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage = 'Unable to retrieve the property map inventory.';
          this.isLoading = false;
          this.cdr.markForCheck();
        },
      });
  }

  protected useCurrentLocation(): void {
    if (!navigator.geolocation) {
      this.errorMessage = 'This browser does not expose geolocation.';
      this.cdr.markForCheck();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        this.userCoords = { lat: latitude, lng: longitude };

        this.houseService
          .getNearby(latitude, longitude, 15)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (houses) => {
              this.houses = houses;
              this.points = this.computePoints(houses, this.userCoords ?? undefined);
              this.selectedHouse = houses[0] ?? null;
              this.isLoading = false;
              this.cdr.markForCheck();
            },
            error: () => {
              this.errorMessage = 'Unable to load nearby listings from your position.';
              this.isLoading = false;
              this.cdr.markForCheck();
            },
          });
      },
      () => {
        this.errorMessage = 'Location access was denied.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    );
  }

  protected selectHouse(house: House): void {
    this.selectedHouse = house;
  }

  protected coverFor(house: House): string {
    return propertyImage(house);
  }

  protected pointFor(house: House): MapPoint | undefined {
    return this.points.find((point) => point.house.id === house.id);
  }

  private computePoints(
    houses: House[],
    userCoords?: { lat: number; lng: number },
  ): MapPoint[] {
    if (!houses.length) {
      return [];
    }

    const latitudes = houses.map((house) => house.latitude);
    const longitudes = houses.map((house) => house.longitude);

    if (userCoords) {
      latitudes.push(userCoords.lat);
      longitudes.push(userCoords.lng);
    }

    const minLat = Math.min(...latitudes);
    const maxLat = Math.max(...latitudes);
    const minLng = Math.min(...longitudes);
    const maxLng = Math.max(...longitudes);

    return houses.map((house) => ({
      house,
      left: this.normalize(house.longitude, minLng, maxLng, 10, 88),
      top: this.normalize(house.latitude, minLat, maxLat, 12, 84, true),
    }));
  }

  private normalize(
    value: number,
    min: number,
    max: number,
    low: number,
    high: number,
    invert = false,
  ): number {
    if (max === min) {
      return (low + high) / 2;
    }

    const ratio = (value - min) / (max - min);
    const scaled = low + ratio * (high - low);
    return invert ? high - (scaled - low) : scaled;
  }
}
