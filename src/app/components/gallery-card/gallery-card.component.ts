import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GalleryItem } from '../../models/content';
@Component({selector:'app-gallery-card',standalone:true,imports:[NgOptimizedImage,RouterLink],templateUrl:'./gallery-card.component.html',styleUrl:'./gallery-card.component.scss'})
export class GalleryCardComponent {
readonly item=input.required<GalleryItem>();
}
