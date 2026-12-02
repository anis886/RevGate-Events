import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,HeaderComponent],template:'<a class="skip-link" href="#main-content">Skip to content</a><app-header/><main id="main-content"><router-outlet/></main>'})
export class AppComponent {}
