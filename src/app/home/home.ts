import { RouterOutlet } from '@angular/router';
import { Header } from './../header/header';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet ,Header],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
