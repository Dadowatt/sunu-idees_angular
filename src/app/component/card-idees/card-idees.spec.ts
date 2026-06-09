import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardIdees } from './card-idees';

describe('CardIdees', () => {
  let component: CardIdees;
  let fixture: ComponentFixture<CardIdees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardIdees],
    }).compileComponents();

    fixture = TestBed.createComponent(CardIdees);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
