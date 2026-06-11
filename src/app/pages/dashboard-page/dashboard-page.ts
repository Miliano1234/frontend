import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize, forkJoin } from 'rxjs';

import { ContactMessage } from '../../core/models/contact.model';
import { House } from '../../core/models/house.model';
import { ContactService } from '../../core/services/contact.service';
import { HouseService } from '../../core/services/house.service';
import { readHttpError } from '../../core/utils/http-error';
import { propertyImage } from '../../shared/utils/property-media';

@Component({
  selector: 'app-dashboard-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss',
})
export class DashboardPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly houseService = inject(HouseService);
  private readonly contactService = inject(ContactService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);

  protected readonly listingForm = this.fb.group({
    title: ['', [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(24)]],
    price: ['', [Validators.required]],
    city: ['', [Validators.required]],
    neighborhood: [''],
    bedrooms: [3, [Validators.required]],
    bathrooms: [2, [Validators.required]],
    area_sqm: ['150', [Validators.required]],
    status: ['sale', [Validators.required]],
    latitude: ['4.0511', [Validators.required]],
    longitude: ['9.7679', [Validators.required]],
  });

  protected myListings: House[] = [];
  protected inbox: ContactMessage[] = [];
  protected selectedFiles: File[] = [];
  protected isLoading = true;
  protected isSubmitting = false;
  protected errorMessage = '';
  protected successMessage = '';

  constructor() {
    this.refreshDashboard();
  }

  protected refreshDashboard(): void {
    this.isLoading = true;
    forkJoin({
      listings: this.houseService.getMine(),
      inbox: this.contactService.getInbox(),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ listings, inbox }) => {
          this.myListings = listings;
          this.inbox = inbox;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          this.errorMessage = readHttpError(error, 'Unable to load the dashboard data.');
          this.isLoading = false;
          this.cdr.markForCheck();
        },
      });
  }

  protected onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFiles = input.files ? Array.from(input.files) : [];
  }

  protected createListing(): void {
    if (this.listingForm.invalid) {
      this.listingForm.markAllAsTouched();
      this.errorMessage =
        'Complete the required listing fields. Description must be at least 24 characters.';
      this.successMessage = '';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formData = new FormData();
    const payload = this.listingForm.getRawValue();

    for (const [key, value] of Object.entries(payload)) {
      formData.append(key, String(value ?? ''));
    }

    for (const file of this.selectedFiles) {
      formData.append('uploaded_images', file);
    }

    this.houseService
      .createHouse(formData)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
        }),
      )
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (createdHouse) => {
          this.successMessage = 'Listing created successfully.';
          this.myListings = [createdHouse, ...this.myListings];
          this.listingForm.reset({
            title: '',
            description: '',
            price: '',
            city: '',
            neighborhood: '',
            bedrooms: 3,
            bathrooms: 2,
            area_sqm: '150',
            status: 'sale',
            latitude: '4.0511',
            longitude: '9.7679',
          });
          this.selectedFiles = [];
          this.refreshDashboard();
          this.cdr.markForCheck();
        },
        error: (error) => {
          this.errorMessage = readHttpError(error, 'Unable to create the listing.');
          this.cdr.markForCheck();
        },
      });
  }

  protected deleteListing(house: House): void {
    if (!window.confirm(`Delete "${house.title}"?`)) {
      return;
    }

    this.houseService
      .deleteHouse(house.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.successMessage = 'Listing deleted.';
          this.myListings = this.myListings.filter((item) => item.id !== house.id);
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage = 'Unable to delete the listing.';
          this.cdr.markForCheck();
        },
      });
  }

  protected deleteMessage(message: ContactMessage): void {
    if (!window.confirm(`Delete the message from ${message.sender_name}?`)) {
      return;
    }

    this.contactService
      .deleteMessage(message.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.successMessage = 'Message deleted.';
          this.inbox = this.inbox.filter((item) => item.id !== message.id);
          this.cdr.markForCheck();
        },
        error: (error) => {
          this.errorMessage = readHttpError(error, 'Unable to delete the message.');
          this.cdr.markForCheck();
        },
      });
  }

  protected coverFor(house: House): string {
    return propertyImage(house);
  }
}
