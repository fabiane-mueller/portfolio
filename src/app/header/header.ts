import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {

  showMobileMenu() {
    const mobileMenuRef = document.getElementById("mobileMenu");
    mobileMenuRef?.classList.toggle("header__mobile-menu--visible");
    const burgerButtonRef = document.querySelector(".header__mobile-nav");
    burgerButtonRef?.classList.toggle("is-active");
  }

}