import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {

  menuData = {
    icon: 'assets/img/learning-me.png',
    activeIcon: 'assets/img/learning-me-active.png'
  };

  myImgSrc = this.menuData.icon;
  isImageChanging = false;

  changeImage(newSrc: string) {
    this.isImageChanging = true;

    setTimeout(() => {
      this.myImgSrc = newSrc;

      setTimeout(() => {
        this.isImageChanging = false;
      }, 50);

    }, 300);
  }
}