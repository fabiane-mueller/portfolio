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
}
