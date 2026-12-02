import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { STATISTICS } from '../../data/content';
@Component({selector:'app-statistics-bar',standalone:true,imports:[NgOptimizedImage],templateUrl:'./statistics-bar.component.html',styleUrl:'./statistics-bar.component.scss'})
export class StatisticsBarComponent {
readonly statistics=STATISTICS;
}
