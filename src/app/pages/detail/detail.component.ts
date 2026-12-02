import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatePipe, NgOptimizedImage } from '@angular/common';
import { EVENTS, GALLERY } from '../../data/content';
@Component({selector:'app-detail',standalone:true,imports:[RouterLink,DatePipe,NgOptimizedImage],templateUrl:'./detail.component.html',styleUrl:'./detail.component.scss'})
export class DetailComponent {
 private readonly route=inject(ActivatedRoute); private readonly params=toSignal(this.route.paramMap,{initialValue:this.route.snapshot.paramMap}); private readonly data=toSignal(this.route.data,{initialValue:this.route.snapshot.data});
 readonly isEvent=computed(()=>this.data()['kind']==='event');
 readonly event=computed(()=>this.isEvent()?EVENTS.find(e=>e.id===this.params().get('id')):undefined);
 readonly gallery=computed(()=>!this.isEvent()?GALLERY.find(e=>e.id===this.params().get('id')):undefined);
}
