import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { AuthService } from '../../core/services/auth.service';
import { readHttpError } from '../../core/utils/http-error';

@Component({
  selector: 'app-login-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  protected isSubmitting = false;
  protected errorMessage = '';

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Enter a valid email address and password.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.auth
      .login({
        email: this.form.getRawValue().email ?? '',
        password: this.form.getRawValue().password ?? '',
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
          this.errorMessage = readHttpError(error, 'Invalid email or password.');
          this.cdr.markForCheck();
        },
      });
  }
}
