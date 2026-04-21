import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { Github } from '../../services/github';

@Component({
  selector: 'app-about-me',
  imports: [],
  templateUrl: './about-me.html',
  styleUrl: './about-me.css',
})
export class AboutMe {
  githubService = inject(Github);
  ngOnInit() {
    this.githubService.obtenerUsuarioGithub();
    console.log(this.githubService.usuarioGithub());
  }
}
