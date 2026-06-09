import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-card-idees',
  standalone: true,
  imports: [],
  templateUrl: './card-idees.html',
  styleUrl: './card-idees.css',
})
export class CardIdees {
  
  @Input() idee!: any;
  @Output() vote = new EventEmitter<number>
  onVote(){
    this.vote.emit(this.idee.id)
  }
  // liker(){
  //   this.idee.likes++;
  // }
  
}
