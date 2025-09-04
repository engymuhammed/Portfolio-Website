import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from "./footer/footer";   
import { About } from './about/about';  
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { ProjectsComponent } from './projects/projects';

@Component({
  selector: 'app-root',
  imports: [Header, Footer , About, Contact,Home, ProjectsComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('AngularPortfolio');
}
