import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExonDirectivesComponent } from './exon-directives.component';

describe('ExonDirectivesComponent', () => {
  let component: ExonDirectivesComponent;
  let fixture: ComponentFixture<ExonDirectivesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExonDirectivesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExonDirectivesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
