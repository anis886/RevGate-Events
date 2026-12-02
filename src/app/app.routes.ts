import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
export const routes:Routes=[
 {path:'',component:HomeComponent,title:'REVGATE EVENTS | Home',pathMatch:'full'},
 {path:'events',loadComponent:()=>import('./pages/events/events.component').then(m=>m.EventsComponent),title:'Events | REVGATE'},
 {path:'events/:id',loadComponent:()=>import('./pages/detail/detail.component').then(m=>m.DetailComponent),data:{kind:'event'},title:'Event details | REVGATE'},
 {path:'gallery/:id',loadComponent:()=>import('./pages/detail/detail.component').then(m=>m.DetailComponent),data:{kind:'gallery'},title:'Gallery details | REVGATE'},
 ...[
 {path:'about',title:'About us',description:'Egypt’s home for car culture. Driven by people.'},
 {path:'gallery',title:'Community in focus',description:'People. Passion. Progress.'},
 {path:'partners',title:'Partners',description:'Building a stronger automotive community together.'},
 {path:'community',title:'Our community',description:'More than cars — the people who make every experience possible.'},
 {path:'contact',title:'Contact',description:'Get in touch with REVGATE EVENTS.'},
 {path:'tickets',title:'Get tickets',description:'Explore event ticket information.'}
 ].map(p=>({path:p.path,loadComponent:()=>import('./pages/info/info.component').then(m=>m.InfoComponent),data:{kind:p.path,title:p.title,description:p.description},title:p.title+' | REVGATE'})),
 {path:'**',loadComponent:()=>import('./pages/info/info.component').then(m=>m.InfoComponent),title:'Page not found | REVGATE'}
];
