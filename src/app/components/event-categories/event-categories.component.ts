import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES } from '../../data/content';
import { EventsService } from '../../services/events.service';
@Component({selector:'app-event-categories',standalone:true,imports:[RouterLink],templateUrl:'./event-categories.component.html',styleUrl:'./event-categories.component.scss'})
export class EventCategoriesComponent {
readonly categories=CATEGORIES; readonly service=inject(EventsService);
}
