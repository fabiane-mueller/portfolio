import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {

frontendSkills = [
  {
    skills: [
      { skillName: 'Angular', icon: 'frontend-skills/angular.svg' },
      { skillName: 'TypeScript', icon: 'frontend-skills/typescript.svg' },
      { skillName: 'JavaScript', icon: 'frontend-skills/javascript.svg' }
    ]
  },
  {
    skills: [
      { skillName: 'HTML', icon: 'frontend-skills/html.svg' },
      { skillName: 'CSS', icon: 'frontend-skills/css.svg' },
      { skillName: 'Git', icon: 'frontend-skills/git.svg' }
    ]
  },
  {
    skills: [
      { skillName: 'Scrum', icon: 'frontend-skills/scrum.svg' },
      { skillName: 'REST API', icon: 'frontend-skills/api.svg' },
      { skillName: 'Material Design', icon: 'frontend-skills/material.svg' }
    ]
  }
];

designSkills = [
  {
    skills: [
      { skillName: 'Photoshop', icon: 'designer-skills/photoshop.svg' },
      { skillName: 'InDesign', icon: 'designer-skills/indesign.svg' },
      { skillName: 'Illustrator', icon: 'designer-skills/illustrator.svg' }
    ]
  },
  {
    skills: [
      { skillName: 'Figma', icon: 'designer-skills/figma.svg' },
      { skillName: 'Premiere Pro', icon: 'designer-skills/premiere.svg' },
      { skillName: 'Lightroom', icon: 'designer-skills/lightroom.svg' }
    ]
  }
];

  activeCategory = signal('frontend');


changeCategory(category: string) {
  this.activeCategory.set(category);
}

get currentSkills() {
  if(this.activeCategory() === "frontend"){
    return this.frontendSkills;
  }
  else{
    return this.designSkills;
  }
}

learningImageVisible = false;

showLearningImage() {
  this.learningImageVisible = true;
}

hideLearningImage() {
  this.learningImageVisible = false;
}

}