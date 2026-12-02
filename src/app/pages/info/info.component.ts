import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { GalleryCardComponent } from '../../components/gallery-card/gallery-card.component';
import { GALLERY, EVENTS, SOCIAL_LINKS } from '../../data/content';

@Component({
  selector: 'app-info',
  standalone: true,
  imports: [RouterLink, GalleryCardComponent],
  templateUrl: './info.component.html',
  styleUrl: './info.component.scss'
})
export class InfoComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly data = toSignal(this.route.data, { initialValue: this.route.snapshot.data });
  private readonly query = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });

  readonly kind = computed(() => String(this.data()['kind'] ?? 'not-found'));
  readonly title = computed(() => String(this.data()['title'] ?? 'Page not found'));
  readonly description = computed(() => String(this.data()['description'] ?? 'Choose a section from the navigation.'));

  readonly gallery = GALLERY;
  readonly bookableEvents = EVENTS.filter(event => Boolean(event.bookingUrl));
  readonly social = SOCIAL_LINKS.filter(link => Boolean(link.url));
  readonly choice = signal('');
  readonly selectedEvent = computed(() => {
    const id = this.choice() || this.query().get('event') || '';
    return this.bookableEvents.find(event => event.id === id);
  });
}
