import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Event } from '../../models/content';
@Component({selector:'app-event-card',standalone:true,imports:[NgOptimizedImage,RouterLink],templateUrl:'./event-card.component.html',styleUrl:'./event-card.component.scss'})
export class EventCardComponent {
readonly event=input.required<Event>();
readonly parts=computed(()=>{const [year,month,day]=this.event().date.split('-');return {year,month:new Intl.DateTimeFormat('en-US',{month:'short',timeZone:'UTC'}).format(new Date(Date.UTC(Number(year),Number(month)-1,1))).toUpperCase(),day};});
}
