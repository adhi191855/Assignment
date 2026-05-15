import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Deleteclaim } from './deleteclaim';

describe('Deleteclaim', () => {
  let component: Deleteclaim;
  let fixture: ComponentFixture<Deleteclaim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Deleteclaim],
    }).compileComponents();

    fixture = TestBed.createComponent(Deleteclaim);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
