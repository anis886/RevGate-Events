import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { EventsService } from '../../services/events.service';
@Component({selector:'app-header',standalone:true,imports:[RouterLink,RouterLinkActive],templateUrl:'./header.component.html',styleUrl:'./header.component.scss'})
export class HeaderComponent {
readonly links = [{label:'Home',path:'/'},{label:'Events',path:'/events'},{label:'About',path:'/about'},{label:'Gallery',path:'/gallery'},{label:'Partners',path:'/partners'},{label:'Community',path:'/community'},{label:'Contact',path:'/contact'}];
  readonly menuOpen=signal(false); readonly searchOpen=signal(false); readonly service=inject(EventsService); private readonly router=inject(Router);
  toggleMenu(){this.menuOpen.update(v=>!v);this.searchOpen.set(false);}
  toggleSearch(){this.searchOpen.update(v=>!v);this.menuOpen.set(false);}
  close(){this.menuOpen.set(false);this.searchOpen.set(false);}
  submitSearch(event: globalThis.Event){event.preventDefault();this.service.activeCategory.set('all');this.close();void this.router.navigate(['/events']);}
}
