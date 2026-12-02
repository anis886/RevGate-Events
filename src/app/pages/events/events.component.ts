import { Component, inject } from '@angular/core';
import { EventCategoriesComponent } from '../../components/event-categories/event-categories.component';
import { EventCardComponent } from '../../components/event-card/event-card.component';
import { EventsService } from '../../services/events.service';
@Component({selector:'app-events',standalone:true,imports:[EventCategoriesComponent,EventCardComponent],templateUrl:'./events.component.html',styleUrl:'./events.component.scss'})
export class EventsComponent { readonly service=inject(EventsService); }
