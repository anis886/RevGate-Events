import { NgOptimizedImage } from '@angular/common';
import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SocialSidebarComponent } from '../social-sidebar/social-sidebar.component';
import { STORY_VIDEO_URL } from '../../data/content';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [NgOptimizedImage, RouterLink, SocialSidebarComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  readonly storyVideoUrl = STORY_VIDEO_URL;
  private readonly story = viewChild<ElementRef<HTMLDialogElement>>('story');

  openStory() {
    this.story()?.nativeElement.showModal();
  }

  closeStory() {
    this.story()?.nativeElement.close();
  }

  stopVideo() {
    this.story()?.nativeElement.querySelector('video')?.pause();
  }
}
