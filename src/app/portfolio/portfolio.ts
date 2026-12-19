import { Component, signal } from '@angular/core';
import { designPortfolio as designPortfolioData } from './portfolio-design-data';
import { frontendPortfolio } from './portfolio-frontend-data';

@Component({
  imports: [],
  selector: 'app-portfolio',
  styleUrl: './portfolio.scss',
  templateUrl: './portfolio.html',
})
export class Portfolio {
  frontendPortfolio = frontendPortfolio;
  designPortfolio = designPortfolioData;

  activeCategory = signal('frontend');
  activeDesignCategory = signal<'digitalesDesign' | 'print' | 'logos' | 'books'>('digitalesDesign');

  changeCategory(category: string) {
    this.activeCategory.set(category);
    if (this.activeCategory() === 'design') {
      this.activeDesignCategory.set('digitalesDesign');
    }
  }
  changeDesignCategory(designCategory: 'digitalesDesign' | 'print' | 'logos' | 'books') {
    this.activeCategory.set('design');
    this.activeDesignCategory.set(designCategory);
  }
  submenuVisible = signal(false);

  showSubmenu() {
    this.submenuVisible.set(true);
  }

  hideSubmenu() {
    this.submenuVisible.set(false);
  }

  isActive(button: string, activeButton: string): boolean {
    return button === activeButton;
  }
}
