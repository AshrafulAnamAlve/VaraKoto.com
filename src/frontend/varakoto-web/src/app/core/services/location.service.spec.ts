import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LocationService } from './location.service';
import { LocationDto, DistanceResultDto } from '../models/location.model';
import { environment } from '../../../environments/environment';

describe('LocationService', () => {
  let service: LocationService;
  let httpTesting: HttpTestingController;
  const baseUrl = environment.apiUrl;

  beforeEach(() => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        LocationService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(LocationService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return empty list when searching with empty query', () => {
    service.search('').subscribe(results => {
      expect(results).toEqual([]);
    });

    httpTesting.expectNone(`${baseUrl}/locations/search`);
  });

  it('should query backend API when searching valid text', () => {
    const mockLocations: LocationDto[] = [
      {
        id: 1,
        nameEn: 'Mirpur 10',
        nameBn: 'মিরপুর ১০',
        displayName: 'মিরপুর ১০ (Mirpur 10), Dhaka',
        latitude: 23.8069,
        longitude: 90.3687,
        district: 'Dhaka',
        isHub: true,
        source: 'Database'
      }
    ];

    service.search('Mirpur', 5).subscribe(results => {
      expect(results.length).toBe(1);
      expect(results[0].nameEn).toBe('Mirpur 10');
    });

    const req = httpTesting.expectOne(`${baseUrl}/locations/search?q=Mirpur&limit=5`);
    expect(req.request.method).toBe('GET');
    req.flush(mockLocations);
  });

  it('should call reverse geocoding API with coordinates', () => {
    const mockLocation: LocationDto = {
      id: 2,
      nameEn: 'Farmgate',
      nameBn: 'ফার্মগেট',
      displayName: 'ফার্মগেট (Farmgate), Dhaka',
      latitude: 23.7571,
      longitude: 90.3895,
      district: 'Dhaka',
      isHub: true,
      source: 'Database'
    };

    service.reverse(23.7571, 90.3895).subscribe(result => {
      expect(result).toBeTruthy();
      expect(result?.nameEn).toBe('Farmgate');
    });

    const req = httpTesting.expectOne(`${baseUrl}/locations/reverse?lat=23.7571&lng=90.3895`);
    expect(req.request.method).toBe('GET');
    req.flush(mockLocation);
  });

  it('should fall back to nearest local hub when backend reverse geocoding fails inside Bangladesh', () => {
    let resolved: LocationDto | null = null;
    service.reverse(23.8069, 90.3687).subscribe(result => {
      resolved = result;
    });

    const req = httpTesting.expectOne(`${baseUrl}/locations/reverse?lat=23.8069&lng=90.3687`);
    req.error(new ProgressEvent('error'), { status: 0, statusText: 'Offline' });

    expect(resolved).toBeTruthy();
    expect((resolved as unknown as LocationDto).nameBn).toContain('মিরপুর');
    expect((resolved as unknown as LocationDto).district).toBeTruthy();
  });

  it('should skip Bangladesh backend reverse endpoint when coordinates are outside Bangladesh', () => {
    let resolved: LocationDto | null = null;
    service.reverse(51.5074, -0.1278).subscribe(result => {
      resolved = result;
    });

    httpTesting.expectNone(`${baseUrl}/locations/reverse?lat=51.5074&lng=-0.1278`);
    const photonReq = httpTesting.expectOne('https://photon.komoot.io/reverse?lat=51.5074&lon=-0.1278');
    photonReq.flush({ features: [] });

    expect(resolved).toBeNull();
  });

  it('should call route distance API with endpoints', () => {
    const mockDistance: DistanceResultDto = {
      distanceKm: 7.5,
      durationMinutes: 22,
      source: 'OSRM',
      isEstimatedRoute: false
    };

    service.getDistance(23.8069, 90.3687, 23.7571, 90.3895, 1, 2).subscribe(result => {
      expect(result.distanceKm).toBe(7.5);
      expect(result.source).toBe('OSRM');
    });

    const req = httpTesting.expectOne(`${baseUrl}/routes/distance?fromLat=23.8069&fromLng=90.3687&toLat=23.7571&toLng=90.3895&fromId=1&toId=2`);
    expect(req.request.method).toBe('GET');
    req.flush(mockDistance);
  });

  describe('searchLocalHubs', () => {
    it('should return empty array for empty or whitespace query', () => {
      expect(service.searchLocalHubs('')).toEqual([]);
      expect(service.searchLocalHubs('   ')).toEqual([]);
    });

    it('should find local hubs with English search', () => {
      const results = service.searchLocalHubs('Mirpur', 'dhaka', 5);
      expect(results.length).toBeGreaterThan(0);
      expect(results.some(r => r.nameEn.toLowerCase().includes('mirpur'))).toBe(true);
    });

    it('should find local hubs with Bengali search', () => {
      const results = service.searchLocalHubs('মিরপুর', 'dhaka', 5);
      expect(results.length).toBeGreaterThan(0);
      expect(results.some(r => r.nameBn.includes('মিরপুর'))).toBe(true);
    });

    it('should match phonetic aliases (e.g. airport -> বিমানবন্দর)', () => {
      const results = service.searchLocalHubs('airport', 'dhaka', 5);
      expect(results.length).toBeGreaterThan(0);
      expect(results.some(r => r.nameEn.toLowerCase().includes('airport') || r.nameBn.includes('বিমানবন্দর'))).toBe(true);
    });

    it('should prioritize current district hubs', () => {
      const dhakaResults = service.searchLocalHubs('Agrabad', 'dhaka', 5);
      const chittagongResults = service.searchLocalHubs('Agrabad', 'chattogram', 5);
      expect(chittagongResults.length).toBeGreaterThan(0);
      expect(chittagongResults[0].nameEn).toContain('Agrabad');
    });

    it('should match local neighborhoods with English digits (e.g. mirpur 2 -> মিরপুর ২)', () => {
      const results = service.searchLocalHubs('mirpur 2', 'dhaka', 5);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].nameEn.toLowerCase()).toContain('mirpur 2');
    });

    it('should match newly curated local neighborhoods (bosila, bonosree, aftabnagar, shankar)', () => {
      const bosila = service.searchLocalHubs('bosila', 'dhaka', 5);
      expect(bosila.length).toBeGreaterThan(0);
      expect(bosila.some(r => r.nameEn.toLowerCase().includes('bosila') || r.nameBn.includes('বসিলা'))).toBe(true);

      const banasree = service.searchLocalHubs('bonosree', 'dhaka', 5);
      expect(banasree.length).toBeGreaterThan(0);
      expect(banasree.some(r => r.nameEn.toLowerCase().includes('banasree') || r.nameBn.includes('বনশ্রী'))).toBe(true);

      const aftabnagar = service.searchLocalHubs('aftabnagar', 'dhaka', 5);
      expect(aftabnagar.length).toBeGreaterThan(0);
      expect(aftabnagar.some(r => r.nameEn.toLowerCase().includes('aftabnagar') || r.nameBn.includes('আফতাবনগর'))).toBe(true);

      const shankar = service.searchLocalHubs('shankar', 'dhaka', 5);
      expect(shankar.length).toBeGreaterThan(0);
      expect(shankar.some(r => r.nameEn.toLowerCase().includes('shankar') || r.nameBn.includes('শংকর'))).toBe(true);
    });

    it('should match locations across multiple districts in Bangladesh', () => {
      const sylhet = service.searchLocalHubs('Zindabazar', 'sylhet', 5);
      expect(sylhet.length).toBeGreaterThan(0);
      expect(sylhet.some(r => r.nameEn.includes('Zindabazar'))).toBe(true);

      const rajshahi = service.searchLocalHubs('Shaheb Bazar', 'rajshahi', 5);
      expect(rajshahi.length).toBeGreaterThan(0);
      expect(rajshahi.some(r => r.nameEn.includes('Saheb Bazar') || r.nameBn.includes('সাহেব বাজার'))).toBe(true);

      const tilagarh = service.searchLocalHubs('টিলাগড়', 'sylhet', 5);
      expect(tilagarh.length).toBeGreaterThan(0);
      expect(tilagarh.some(r => r.nameEn.includes('Tilagarh'))).toBe(true);
    });
  });
});
