import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, finalize, of, switchMap } from 'rxjs';

import { House } from '../../core/models/house.model';
import { AuthService } from '../../core/services/auth.service';
import { ContactService } from '../../core/services/contact.service';
import { HouseService } from '../../core/services/house.service';
import { readHttpError } from '../../core/utils/http-error';
import { propertyGallery, propertyImage } from '../../shared/utils/property-media';

@Component({
  selector: 'app-property-detail-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './property-detail-page.html',
  styleUrl: './property-detail-page.scss',
})
export class PropertyDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly houseService = inject(HouseService);
  private readonly contactService = inject(ContactService);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);

  protected readonly auth = inject(AuthService);

  protected readonly contactForm = this.fb.group({
    message: ['', [Validators.required, Validators.minLength(12)]],
  });

  protected house: House | null = null;
  protected relatedHouses: House[] = [];
  protected gallery: string[] = [];
  protected activeImage = '';
  protected isLoading = true;
  protected isSending = false;
  protected infoMessage = '';
  protected errorMessage = '';

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          this.resetViewState();

          const id = Number(params.get('id'));
          if (!Number.isInteger(id) || id <= 0) {
            this.errorMessage = 'This listing could not be loaded.';
            this.isLoading = false;
            this.cdr.markForCheck();
            return of(null);
          }

          return this.houseService.getHouseById(id).pipe(
            catchError((error) => {
              this.errorMessage = readHttpError(error, 'This listing could not be loaded.');
              this.cdr.markForCheck();
              return of(null);
            }),
            finalize(() => {
              this.isLoading = false;
              this.cdr.markForCheck();
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (house) => {
          if (!house) {
            return;
          }

          this.house = house;
          this.gallery = propertyGallery(house);
          this.activeImage = this.gallery[0] ?? propertyImage(house);
          this.loadRelatedHouses(house);
          this.cdr.markForCheck();
        },
      });
  }

  protected setActiveImage(image: string): void {
    this.activeImage = image;
  }

  protected toggleFavorite(): void {
    if (!this.house) {
      return;
    }

    if (!this.auth.isAuthenticated()) {
      void this.router.navigateByUrl('/login');
      return;
    }

    this.houseService
      .toggleFavorite(this.house.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.infoMessage =
            response.status === 'added'
              ? 'Listing saved to your favorites.'
              : 'Listing removed from your favorites.';
          this.errorMessage = '';
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage = 'Unable to update favorites right now.';
          this.cdr.markForCheck();
        },
      });
  }

  protected sendMessage(): void {
    if (!this.house) {
      return;
    }

    if (!this.auth.isAuthenticated()) {
      void this.router.navigateByUrl('/login');
      return;
    }

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSending = true;
    this.errorMessage = '';
    this.infoMessage = '';

    this.contactService
      .sendMessage(this.house.id, this.contactForm.getRawValue().message ?? '')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.contactForm.reset({ message: '' });
          this.infoMessage = 'Message sent to the listing owner.';
          this.isSending = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          this.errorMessage = readHttpError(error, 'Unable to send the message.');
          this.isSending = false;
          this.cdr.markForCheck();
        },
      });
  }

  protected isOwner(): boolean {
    return !!this.house && this.auth.currentUser()?.id === this.house.owner.id;
  }

  protected mapLink(): string {
    if (!this.house) {
      return '#';
    }

    return `https://www.openstreetmap.org/?mlat=${this.house.latitude}&mlon=${this.house.longitude}#map=15/${this.house.latitude}/${this.house.longitude}`;
  }

  protected coverFor(house: House): string {
    return propertyImage(house);
  }

  private resetViewState(): void {
    this.house = null;
    this.relatedHouses = [];
    this.gallery = [];
    this.activeImage = '';
    this.infoMessage = '';
    this.errorMessage = '';
    this.isLoading = true;
  }

  private loadRelatedHouses(house: House): void {
    this.houseService
      .getHouses({ city: house.city })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.relatedHouses = response.results.filter((item) => item.id !== house.id).slice(0, 3);
          this.cdr.markForCheck();
        },
      });
  }
}
