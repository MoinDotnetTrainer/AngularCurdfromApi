import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservaleExComponent } from './observale-ex.component';

describe('ObservaleExComponent', () => {
  let component: ObservaleExComponent;
  let fixture: ComponentFixture<ObservaleExComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ObservaleExComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObservaleExComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
