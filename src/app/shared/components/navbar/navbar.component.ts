import { Component, Input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  @Input({ required: true }) isUser: boolean = false;
  constructor(private router: Router) {}
  socialMediaIcons = [
    {
      icon: 'fa-brands fa-facebook-f',
      link: 'https://www.google.com/',
    },
    {
      icon: 'fa-brands fa-linkedin-in',
      link: 'https://www.google.com/',
    },
    {
      icon: 'fa-brands fa-tiktok',
      link: 'https://www.google.com/',
    },
  ];
  pages = [
    {
      text: 'Home',
      link: '/home',
    },
    {
      text: 'Products',
      link: '/products',
    },
    {
      text: 'Cart',
      link: '/cart',
    },
    {
      text: 'Categorie',
      link: '/categories',
    },
    {
      text: 'Brand',
      link: '/brand',
    },
  ];
  auth_pages = [
    {
      text: 'login',
      link: '/login',
    },
    {
      text: 'signup',
      link: '/signup',
    },
  ];

  signOut() {
    localStorage.removeItem('userToken');
    this.router.navigate(['/login']);
  }
}
