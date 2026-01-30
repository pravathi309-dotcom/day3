import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GIS } from './gis';

describe('GIS', () => {
  let component: GIS;
  let fixture: ComponentFixture<GIS>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GIS]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GIS);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
