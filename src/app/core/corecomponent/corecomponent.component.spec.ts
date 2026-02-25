import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorecomponentComponent } from './corecomponent.component';

describe('CorecomponentComponent', () => {
  let component: CorecomponentComponent;
  let fixture: ComponentFixture<CorecomponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CorecomponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CorecomponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
