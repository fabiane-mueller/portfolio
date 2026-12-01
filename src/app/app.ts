import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './header/header';
import {Hero} from './hero/hero';
import {Intro} from './intro/intro';
import {Skills} from './skills/skills';
import {Portfolio} from './portfolio/portfolio';
import {Testimonials} from './testimonials/testimonials';
import {Contact} from './contact/contact';
import {Footer} from './footer/footer';

@Component({
  imports: [RouterOutlet, Header, Hero, Intro, Skills, Portfolio, Testimonials, Contact, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('portfolio-fabiane');
}
