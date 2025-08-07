import { Component } from '@angular/core';

@Component({
  selector: 'app-meme-generator',
  templateUrl: './meme-generator.component.html',
  styleUrl: './meme-generator.component.css'
})
export class MemeGeneratorComponent {
imageUrl: string = 'https://imgflip.com/s/meme/Two-Buttons.jpg';
  topText: string = 'Interpolation ou liaison de propriete';
  bottomText: string = 'Que Faire'
}
