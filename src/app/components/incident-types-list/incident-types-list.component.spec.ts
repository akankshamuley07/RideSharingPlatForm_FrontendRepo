import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IncidentTypesListComponent } from './incident-types-list.component';

describe('IncidentTypesListComponent', () => {
  let component: IncidentTypesListComponent;
  let fixture: ComponentFixture<IncidentTypesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncidentTypesListComponent] // ✅ Use imports for standalone components
    }).compileComponents();

    fixture = TestBed.createComponent(IncidentTypesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
