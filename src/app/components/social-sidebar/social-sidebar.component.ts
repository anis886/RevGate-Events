import { Component } from '@angular/core';
import { SOCIAL_LINKS } from '../../data/content';

@Component({
  selector: 'app-social-sidebar',
  standalone: true,
  imports: [],
  templateUrl: './social-sidebar.component.html',
  styleUrl: './social-sidebar.component.scss'
})
export class SocialSidebarComponent {
  readonly links = SOCIAL_LINKS.filter(link => Boolean(link.url));
}
