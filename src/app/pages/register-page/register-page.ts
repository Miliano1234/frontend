import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { AuthService } from '../../core/services/auth.service';
import { readHttpError } from '../../core/utils/http-error';

@Component({
  selector: 'app-register-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register-page.html',
  styleUrl: './register-page.scss',
})
export class RegisterPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);

  protected readonly form = this.fb.group({
    username: ['', [Validators.required]],
    first_name: [''],
    last_name: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    role: ['client', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    password2: ['', [Validators.required]],
  });

  protected isSubmitting = false;
  protected errorMessage = '';

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Complete the required fields before creating the account.';
      return;
    }

    const payload = this.form.getRawValue();
    if (payload.password !== payload.password2) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.auth
      .register({
        username: payload.username ?? '',
        first_name: payload.first_name ?? '',
        last_name: payload.last_name ?? '',
        email: payload.email ?? '',
        phone: payload.phone ?? '',
        role: (payload.role as 'agent' | 'client') ?? 'client',
        password: payload.password ?? '',
        password2: payload.password2 ?? '',
      })
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
        }),
      )
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          void this.router.navigateByUrl(this.auth.isAgent() ? '/dashboard' : '/favorites');
          this.cdr.markForCheck();
        },
        error: (error) => {
          this.errorMessage = readHttpError(
            error,
            'Unable to create the account with the supplied data.',
          );
          this.cdr.markForCheck();
        },
      });
  }
}
