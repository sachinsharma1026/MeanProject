import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule, MatAnchor } from '@angular/material/button';
import { Category } from './services/category';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatAnchor,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [Category],
})
export class App {
  protected readonly title = signal('webapp');
}
