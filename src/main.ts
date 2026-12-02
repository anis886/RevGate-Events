import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

const DEFAULT_WIDTH_BY_ASSET: Record<string, number> = {
  'assets/images/hero/revgate-egypt-hero.webp': 1440,
  'assets/images/events/buc-event.webp': 512
};

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      withViewTransitions()
    ),
    {
      provide: IMAGE_LOADER,
      useValue: (config: ImageLoaderConfig) => {
        if (!config.width || DEFAULT_WIDTH_BY_ASSET[config.src] === config.width) {
          return config.src;
        }
        return config.src.replace(/\.webp$/i, `-${config.width}w.webp`);
      }
    }
  ]
}).catch(console.error);
