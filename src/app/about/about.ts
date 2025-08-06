import { Header } from './../header/header';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterOutlet,Header],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

}
