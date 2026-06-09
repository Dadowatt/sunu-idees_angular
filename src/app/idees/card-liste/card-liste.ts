import { Component } from '@angular/core';
import { CardIdees } from "../../component/card-idees/card-idees";

@Component({
  selector: 'app-card-liste',
  imports: [CardIdees],
  templateUrl: './card-liste.html',
  styleUrl: './card-liste.css',
})

export class CardListe {
    idees = [
    {
      id: 1,
      titre: 'Idée 1',
      description: 'Texte 1',
      likes: 0
    },
    {
      id: 2,
      titre: 'Idée 2',
      description: 'Texte 2',
      likes: 0
    },
    {
      id: 3,
      titre: 'Idée 3',
      description: 'Texte 3',
      likes: 0
    }
  ];
    likeIdee(id: number) {
    const idee = this.idees.find(i => i.id === id);
    if (idee) idee.likes++;
}
}

