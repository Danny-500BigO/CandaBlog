import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter,withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimationsAsync(),
        providePrimeNG({
            theme: {
                preset: Aura
            }
        }),
        provideRouter(
            routes,
            withInMemoryScrolling({
              scrollPositionRestoration: 'top', // 'top' ensures every new route loads at the top
              anchorScrolling: 'enabled', // Optional: enables scrolling to an anchor if present
            })
          ),
    provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)]
};
