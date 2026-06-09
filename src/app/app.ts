import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./component/header/header";
import { CardIdees } from "./component/card-idees/card-idees";
import { NgClass } from "../../node_modules/@angular/common/types/_common_module-chunk";
import { CardListe } from "./idees/card-liste/card-liste";

@Component({
  selector: 'app-root',
  imports: [Header,CardListe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sunuIdee');
}

