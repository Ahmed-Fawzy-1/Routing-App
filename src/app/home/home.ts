import { RouterOutlet } from '@angular/router';
import { Header } from './../header/header';
import { Component } from '@angular/core';
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-home',
  imports: [ Header ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
