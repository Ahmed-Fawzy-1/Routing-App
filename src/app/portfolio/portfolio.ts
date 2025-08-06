import { Header } from './../header/header';
import { Component } from '@angular/core';
import { Home } from "../home/home";

@Component({
  selector: 'app-portfolio',
  imports: [Header, Home],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
isLightboxOpen = false;
  selectedImage: string = '';

 openLightbox(item: { image: string }): void {
    this.selectedImage = item.image;
    this.isLightboxOpen = true;
    document.body.style.overflow = 'hidden';
}
closeLightbox(): void {
    this.isLightboxOpen = false;
    document.body.style.overflow = ''; // Restore scrolling
  }
}

