import { Injectable, computed, signal } from '@angular/core';
import { EVENTS } from '../data/content';
import { CategoryId } from '../models/content';

@Injectable({ providedIn: 'root' })
export class EventsService {
  readonly activeCategory = signal<CategoryId>('all');
  readonly search = signal('');
  readonly hasEvents = computed(() => EVENTS.length > 0);
  readonly hasActiveFilters = computed(() => this.activeCategory() !== 'all' || this.search().trim().length > 0);
  readonly filteredEvents = computed(() => {
    const category = this.activeCategory();
    const query = this.search().trim().toLowerCase();
    return EVENTS.filter(
      e =>
        (category === 'all' || e.categories.includes(category)) &&
        (!query || [e.title, e.location, e.time ?? '', ...e.tags].join(' ').toLowerCase().includes(query))
    );
  });

  reset() {
    this.activeCategory.set('all');
    this.search.set('');
  }
}
