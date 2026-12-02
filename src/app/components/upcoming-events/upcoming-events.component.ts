import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventCardComponent } from '../event-card/event-card.component';
import { EventsService } from '../../services/events.service';
@Component({selector:'app-upcoming-events',standalone:true,imports:[RouterLink,EventCardComponent],templateUrl:'./upcoming-events.component.html',styleUrl:'./upcoming-events.component.scss'})
export class UpcomingEventsComponent {
readonly service=inject(EventsService); readonly offset=signal(0); readonly carouselPosition=signal(0); private readonly rail=viewChild<ElementRef<HTMLElement>>('rail');
readonly items=computed(()=>{const list=this.service.filteredEvents();const n=this.offset()%Math.max(1,list.length);return [...list.slice(n),...list.slice(0,n)];});
constructor(){effect(()=>{this.service.filteredEvents();this.offset.set(0);this.carouselPosition.set(0);this.rail()?.nativeElement.scrollTo({left:0});});}
next(){const el=this.rail()?.nativeElement;if(!el || this.items().length<2)return;const max=el.scrollWidth-el.clientWidth;if(max>5){const step=(el.firstElementChild?.getBoundingClientRect().width??250)+14;el.scrollTo({left:el.scrollLeft>=max-5?0:Math.min(max,el.scrollLeft+step),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}else{this.offset.update(v=>(v+1)%this.items().length);}}
onScroll(){this.carouselPosition.set(this.rail()?.nativeElement.scrollLeft??0);}
}
