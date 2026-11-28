import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { MapPickerModalComponent } from './map-picker-modal.component';
import { LocationService } from '../../../core/services/location.service';

describe('MapPickerModalComponent', () => {
  let component: MapPickerModalComponent;
  let fixture: ComponentFixture<MapPickerModalComponent>;
  let locationService: LocationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapPickerModalComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MapPickerModalComponent);
    component = fixture.componentInstance;
    locationService = TestBed.inject(LocationService);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should emit closed when close is called', () => {
    let closedEmitted = false;
    component.closed.subscribe(() => {
      closedEmitted = true;
    });

    component.close();
    expect(closedEmitted).toBe(true);
  });

  it('should emit locationSelected on confirmSelection', () => {
    let selectedLocation: any = null;
    component.locationSelected.subscribe((loc) => {
      selectedLocation = loc;
    });

    component.placeName.set('কালিয়াকৈর বাজার');
    component.currentLat.set(24.07);
    component.currentLng.set(90.22);

    component.confirmSelection();
    expect(selectedLocation).toBeTruthy();
    expect(selectedLocation.name).toBe('কালিয়াকৈর বাজার');
    expect(selectedLocation.latitude).toBe(24.07);
    expect(selectedLocation.longitude).toBe(90.22);
  });

  it('should surface gpsError when detectUserLocation fails instead of swallowing error', () => {
    vi.spyOn(locationService, 'detectBrowserLocation').mockReturnValue(
      throwError(() => new Error('লোকেশন পারমিশন দেওয়া হয়নি।'))
    );

    component.detectUserLocation();

    expect(component.isDetectingGps()).toBe(false);
    expect(component.gpsError()).toContain('লোকেশন পারমিশন');
  });

  it('should clear stale placeName and update coords on detectUserLocation success', () => {
    component.placeName.set('পুরানো ঠিকানা');
    vi.spyOn(locationService, 'detectBrowserLocation').mockReturnValue(
      of({ latitude: 23.7561, longitude: 90.3872 })
    );
    vi.spyOn(locationService, 'reverse').mockReturnValue(of(null));

    component.detectUserLocation();

    expect(component.currentLat()).toBe(23.7561);
    expect(component.currentLng()).toBe(90.3872);
    expect(component.placeName()).toContain('চিহ্নিত স্থান');
  });
});
