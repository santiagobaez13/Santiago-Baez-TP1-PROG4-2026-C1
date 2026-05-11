import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrainrotShop } from './brainrot-shop';

describe('BrainrotShop', () => {
  let component: BrainrotShop;
  let fixture: ComponentFixture<BrainrotShop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrainrotShop],
    }).compileComponents();

    fixture = TestBed.createComponent(BrainrotShop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
