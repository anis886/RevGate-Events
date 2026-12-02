import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GalleryCardComponent } from '../gallery-card/gallery-card.component';
import { GALLERY } from '../../data/content';
@Component({selector:'app-community-gallery',standalone:true,imports:[RouterLink,GalleryCardComponent],templateUrl:'./community-gallery.component.html',styleUrl:'./community-gallery.component.scss'})
export class CommunityGalleryComponent {
readonly gallery=GALLERY;
}
