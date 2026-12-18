import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipesIntroductionComponent } from './pipes-introduction.component';

describe('PipesIntroductionComponent', () => {
  let component: PipesIntroductionComponent;
  let fixture: ComponentFixture<PipesIntroductionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PipesIntroductionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PipesIntroductionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
