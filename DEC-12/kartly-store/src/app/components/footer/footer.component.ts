import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer>
      <div class="in">
        <p><b>kartly</b> &copy; 2026. A demo storefront built with Angular.</p>
        <p class="links"><a routerLink="/about">About us</a><a routerLink="/contact">Contact us</a><a routerLink="/products">All products</a></p>
      </div>
    </footer>
  `,
  styles: [`
    footer { background: var(--ink); color: #b8c9ce; }
    .in { max-width: 1240px; margin: 0 auto; padding: 22px 20px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; font-size: .9rem; }
    p { margin: 0; } b { color: #fff; }
    .links { display: flex; gap: 18px; } a { text-decoration: none; } a:hover { color: #fff; }
  `]
})
export class FooterComponent {}
