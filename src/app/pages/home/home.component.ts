import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { EventCategoriesComponent } from '../../components/event-categories/event-categories.component';
import { UpcomingEventsComponent } from '../../components/upcoming-events/upcoming-events.component';
import { CommunityGalleryComponent } from '../../components/community-gallery/community-gallery.component';
import { StatisticsBarComponent } from '../../components/statistics-bar/statistics-bar.component';
@Component({selector:'app-home',standalone:true,imports:[HeroComponent,EventCategoriesComponent,UpcomingEventsComponent,CommunityGalleryComponent,StatisticsBarComponent],templateUrl:'./home.component.html',styleUrl:'./home.component.scss'})
export class HomeComponent {}
