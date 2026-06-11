import { HttpErrorResponse } from '@angular/common/http';

export function readHttpError(error: unknown, fallback: string): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) {
      return 'Invalid credentials.';
    }

    if (error.status === 403) {
      return 'You are not allowed to perform this action.';
    }

    if (error.status === 0) {
      return 'Unable to reach the backend at port 8000. Make sure the Django server is running.';
    }

    if (typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    if (error.error && typeof error.error === 'object') {
      if (typeof error.error.detail === 'string' && error.error.detail.trim()) {
        return error.error.detail;
      }

      const firstEntry = Object.values(error.error).find((value) => {
        if (typeof value === 'string' && value.trim()) {
          return true;
        }

        return Array.isArray(value) && value.length > 0;
      });

      if (typeof firstEntry === 'string') {
        return firstEntry;
      }

      if (Array.isArray(firstEntry) && typeof firstEntry[0] === 'string') {
        return firstEntry[0];
      }
    }
  }

  if (error instanceof Error && error.message.includes('Timeout has occurred')) {
    return 'The request timed out. Check that the backend is running and reachable.';
  }

  return fallback;
}
