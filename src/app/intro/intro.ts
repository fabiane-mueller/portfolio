import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-intro',
  styleUrl: './intro.scss',
  templateUrl: './intro.html',
})
export class Intro {
  business = true;

  loadPrivateContent(){
    this.business = false;
  }
  loadBusinessContent(){
    this.business = true;
  }
}
