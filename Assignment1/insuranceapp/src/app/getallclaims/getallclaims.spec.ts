import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Getallclaims } from './getallclaims';

describe('Getallclaims', () => {
  let component: Getallclaims;
  let fixture: ComponentFixture<Getallclaims>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Getallclaims],
    }).compileComponents();

    fixture = TestBed.createComponent(Getallclaims);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
