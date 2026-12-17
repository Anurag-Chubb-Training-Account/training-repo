import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FileSize } from './file-size';

describe('FileSize', () => {
  let component: FileSize;
  let fixture: ComponentFixture<FileSize>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileSize],
    }).compileComponents();

    fixture = TestBed.createComponent(FileSize);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
