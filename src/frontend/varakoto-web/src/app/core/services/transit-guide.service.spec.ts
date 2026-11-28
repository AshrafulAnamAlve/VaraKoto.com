import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { TransitGuideService } from './transit-guide.service';
import { LocationDto } from '../models/location.model';

describe('TransitGuideService', () => {
  let service: TransitGuideService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TransitGuideService]
    });
    service = TestBed.inject(TransitGuideService);
  });

  it('should be created successfully', () => {
    expect(service).toBeTruthy();
  });

  it('should recommend direct rickshaw for short distances (<= 2.2 km)', () => {
    const fromLoc: LocationDto = {
      nameBn: 'মিরপুর ১০',
      nameEn: 'Mirpur 10',
      displayName: 'মিরপুর ১০, ঢাকা',
      latitude: 23.8069,
      longitude: 90.3687,
      district: 'Dhaka',
      isHub: true,
      source: 'Database'
    };

    const toLoc: LocationDto = {
      nameBn: 'মিরপুর ২',
      nameEn: 'Mirpur 2',
      displayName: 'মিরপুর ২, ঢাকা',
      latitude: 23.8040,
      longitude: 90.3600,
      district: 'Dhaka',
      isHub: false,
      source: 'Database'
    };

    const guide = service.generateGuide(fromLoc, toLoc, 1.5, 'dhaka');
    expect(guide.isShortDistance).toBe(true);
    expect(guide.hasMetroOption).toBe(false);
    expect(guide.bestChoice).toBe('rickshaw');
    expect(guide.shortDistanceAdvice).toContain('রিকশায়');
  });

  it('should recommend Metro Rail (MRT Line-6) when traveling along the genuine metro corridor', () => {
    const fromLoc: LocationDto = {
      nameBn: 'মিরপুর ১০ গোলচত্বর',
      nameEn: 'Mirpur 10',
      displayName: 'মিরপুর ১০, ঢাকা',
      latitude: 23.8069,
      longitude: 90.3687,
      district: 'Dhaka',
      isHub: true,
      source: 'Database'
    };

    const toLoc: LocationDto = {
      nameBn: 'ফার্মগেট আনন্দ সিনেমা',
      nameEn: 'Farmgate',
      displayName: 'ফার্মগেট, ঢাকা',
      latitude: 23.7571,
      longitude: 90.3895,
      district: 'Dhaka',
      isHub: true,
      source: 'Database'
    };

    const guide = service.generateGuide(fromLoc, toLoc, 5.8, 'dhaka');
    expect(guide.hasMetroOption).toBe(true);
    expect(guide.bestChoice).toBe('metro');
    expect(guide.metroBoardingStation).toContain('মিরপুর ১০');
    expect(guide.metroAlightingStation).toContain('ফার্মগেট');
    expect(guide.metroDurationMinutes).toBeGreaterThan(5);
    expect(guide.summaryRecommendation).toContain('মেট্রোরেল');
    expect(guide.summaryRecommendation).toContain('৳৫০');
  });

  it('should NOT falsely recommend Metro Rail where MRT-6 does not exist', () => {
    // 1. Uttara Sector 10 -> Abdullahpur (previously trapped by "sector 10" and "du" inside Abdullahpur!)
    const sector10: LocationDto = {
      nameBn: 'উত্তরা সেক্টর ১০',
      nameEn: 'Uttara Sector 10',
      displayName: 'উত্তরা সেক্টর ১০, ঢাকা',
      latitude: 23.8862,
      longitude: 90.3912,
      district: 'Dhaka',
      isHub: true,
      source: 'Hub'
    };
    const abdullahpur: LocationDto = {
      nameBn: 'আবদুল্লাহপুর',
      nameEn: 'Abdullahpur',
      displayName: 'আবদুল্লাহপুর, ঢাকা',
      latitude: 23.8835,
      longitude: 90.3978,
      district: 'Dhaka',
      isHub: true,
      source: 'Hub'
    };
    const g1 = service.generateGuide(sector10, abdullahpur, 2.6, 'dhaka');
    expect(g1.hasMetroOption).toBe(false);

    // 2. Uttara House Building -> Motijheel (House Building has no Metro station; direct bus exists)
    const houseBuilding: LocationDto = {
      nameBn: 'উত্তরা হাউস বিল্ডিং',
      nameEn: 'Uttara House Building',
      displayName: 'উত্তরা হাউস বিল্ডিং মোড়, ঢাকা',
      latitude: 23.8759,
      longitude: 90.3984,
      district: 'Dhaka',
      isHub: true,
      source: 'Hub'
    };
    const motijheel: LocationDto = {
      nameBn: 'মতিঝিল',
      nameEn: 'Motijheel',
      displayName: 'মতিঝিল, ঢাকা',
      latitude: 23.7289,
      longitude: 90.4182,
      district: 'Dhaka',
      isHub: true,
      source: 'Hub'
    };
    const g2 = service.generateGuide(houseBuilding, motijheel, 21.5, 'dhaka');
    expect(g2.hasMetroOption).toBe(false);
    expect(g2.hasDirectBus).toBe(true);
    expect(g2.bestChoice).toBe('bus');
    expect(g2.directBuses.some(b => b.includes('বলাকা') || b.includes('গাজীপুর'))).toBe(true);
    expect(g2.directBuses).not.toContain('তুরাগ পরিবহন');

    // 3. Chattogram city landmarks ("প্রেস ক্লাব", "শহীদ মিনার") must NEVER trigger Dhaka Metro
    const ctgJamalkhan: LocationDto = {
      nameBn: 'জামালখান',
      nameEn: 'Jamalkhan',
      displayName: 'জামালখান চেরাগী পাহাড় মোড় ও প্রেস ক্লাব, চট্টগ্রাম',
      latitude: 22.3475,
      longitude: 91.8345,
      district: 'Chattogram',
      isHub: true,
      source: 'Hub'
    };
    const ctgAgrabad: LocationDto = {
      nameBn: 'আগ্রাবাদ',
      nameEn: 'Agrabad',
      displayName: 'আগ্রাবাদ, চট্টগ্রাম',
      latitude: 22.3276,
      longitude: 91.8123,
      district: 'Chattogram',
      isHub: true,
      source: 'Hub'
    };
    const g3 = service.generateGuide(ctgJamalkhan, ctgAgrabad, 4.5, 'chattogram');
    expect(g3.hasMetroOption).toBe(false);
    expect(g3.summaryRecommendation).not.toContain('মেট্রো');

    // 4. Narayanganj ("শহীদ মিনার") must NEVER trigger Dhaka University Metro
    const chashara: LocationDto = {
      nameBn: 'চাষাড়া',
      nameEn: 'Chashara',
      displayName: 'চাষাড়া গোলচত্বর ও কেন্দ্রীয় শহীদ মিনার, নারায়ণগঞ্জ',
      latitude: 23.6238,
      longitude: 90.4998,
      district: 'Narayanganj',
      isHub: true,
      source: 'Hub'
    };
    const shimrail: LocationDto = {
      nameBn: 'শিমরাইল কাঁচপুর',
      nameEn: 'Shimrail Kanchpur',
      displayName: 'শিমরাইল মোড়, নারায়ণগঞ্জ',
      latitude: 23.6998,
      longitude: 90.5187,
      district: 'Narayanganj',
      isHub: true,
      source: 'Hub'
    };
    const g4 = service.generateGuide(chashara, shimrail, 9.2, 'narayanganj');
    expect(g4.hasMetroOption).toBe(false);
  });

  it('should prevent boundary bugs (mirpur 12 must not match mirpur 1 buses) and recommend direct buses', () => {
    const mirpur12: LocationDto = {
      nameBn: 'মিরপুর ১২',
      nameEn: 'Mirpur 12',
      displayName: 'মিরপুর ১২, ঢাকা',
      latitude: 23.8272,
      longitude: 90.3653,
      district: 'Dhaka',
      isHub: true,
      source: 'Hub'
    };
    const scienceLab: LocationDto = {
      nameBn: 'সায়েন্স ল্যাব',
      nameEn: 'Science Lab',
      displayName: 'সায়েন্স ল্যাব, ঢাকা',
      latitude: 23.7397,
      longitude: 90.3831,
      district: 'Dhaka',
      isHub: true,
      source: 'Hub'
    };

    const guide = service.generateGuide(mirpur12, scienceLab, 10.5, 'dhaka');
    // Transilva only serves Mirpur 1, NOT Mirpur 12!
    expect(guide.directBuses).not.toContain('ট্রান্সসিলভা পরিবহন');
    // Should give an authentic 1-transfer bus route without fake Metro
    expect(guide.hasMetroOption).toBe(false);
    if (guide.hasTransferOption) {
      expect(guide.firstLegBus).toBeTruthy();
      expect(guide.secondLegBus).toBeTruthy();
      expect(guide.transferInstructionLeg1Bn).not.toContain('মেট্রো');
    }
  });

  it('should recommend direct buses between Mirpur 10 and Motijheel', () => {
    const fromLoc: LocationDto = {
      nameBn: 'মিরপুর ১০',
      nameEn: 'Mirpur 10',
      displayName: 'মিরপুর ১০, ঢাকা',
      latitude: 23.8069,
      longitude: 90.3687,
      district: 'Dhaka',
      isHub: true,
      source: 'Database'
    };

    const toLoc: LocationDto = {
      nameBn: 'মতিঝিল শাপলা চত্বর',
      nameEn: 'Motijheel',
      displayName: 'মতিঝিল, ঢাকা',
      latitude: 23.7330,
      longitude: 90.4172,
      district: 'Dhaka',
      isHub: true,
      source: 'Database'
    };

    const guide = service.generateGuide(fromLoc, toLoc, 11.2, 'dhaka');
    expect(guide.hasDirectBus).toBe(true);
    expect(guide.directBuses.length).toBeGreaterThan(0);
    expect(guide.directBuses.some(b => b.includes('বিহঙ্গ') || b.includes('শিখর') || b.includes('বিকল্প'))).toBe(true);
  });

  it('should recommend highway coaches and accurate origin terminal for inter-district travel in both directions', () => {
    const dhakaLoc: LocationDto = {
      nameBn: 'ঢাকা সদর',
      nameEn: 'Dhaka',
      displayName: 'ঢাকা',
      latitude: 23.8103,
      longitude: 90.4125,
      district: 'Dhaka',
      isHub: true,
      source: 'Database'
    };

    const rangamatiLoc: LocationDto = {
      nameBn: 'রাঙ্গামাটি সদর',
      nameEn: 'Rangamati',
      displayName: 'রাঙ্গামাটি',
      latitude: 22.6533,
      longitude: 92.1753,
      district: 'Rangamati',
      isHub: true,
      source: 'Database'
    };

    const dhakaToRangamati = service.generateGuide(dhakaLoc, rangamatiLoc, 310, 'dhaka');
    expect(dhakaToRangamati.isInterDistrict).toBe(true);
    expect(dhakaToRangamati.bestChoice).toBe('coach');
    expect(dhakaToRangamati.departureTerminal).toContain('সায়েদাবাদ');
    expect(dhakaToRangamati.interDistrictCoaches.some(c => c.includes('শ্যামলী') || c.includes('সেন্টমার্টিন'))).toBe(true);

    // Reverse direction: Rangamati -> Dhaka must recommend Rangamati's terminal, NOT Dhaka's Sayedabad!
    const rangamatiToDhaka = service.generateGuide(rangamatiLoc, dhakaLoc, 310, 'rangamati');
    expect(rangamatiToDhaka.isInterDistrict).toBe(true);
    expect(rangamatiToDhaka.departureTerminal).toContain('ভেদভেদী');
    expect(rangamatiToDhaka.departureTerminal).not.toContain('সায়েদাবাদ');
  });

  it('should NOT use Dhaka buses in Sylhet and should recommend accurate transfer hubs', () => {
    // 1. Uttara Sector 10 to Mirpur 2 transfer hub check & direct Kalshi bus check
    const uttaraLoc: LocationDto = {
      nameBn: 'উত্তরা সেক্টর ১০',
      nameEn: 'Uttara Sector 10',
      displayName: 'উত্তরা ১০, ঢাকা',
      latitude: 23.8720,
      longitude: 90.3850,
      district: 'Dhaka',
      isHub: false,
      source: 'Database'
    };
    const mirpurLoc: LocationDto = {
      nameBn: 'মিরপুর ২',
      nameEn: 'Mirpur 2',
      displayName: 'মিরপুর ২, ঢাকা',
      latitude: 23.8040,
      longitude: 90.3600,
      district: 'Dhaka',
      isHub: false,
      source: 'Database'
    };

    const transferHub = service.determineTransferHub(uttaraLoc, mirpurLoc, 'dhaka');
    expect(transferHub).toContain('কালশী');
    expect(transferHub).not.toContain('ফার্মগেট');

    const guide1 = service.generateGuide(uttaraLoc, mirpurLoc, 8.5, 'dhaka');
    expect(guide1.hasMetroOption).toBe(false);
    expect(guide1.hasDirectBus).toBe(true);
    expect(guide1.directBuses.some(b => b.includes('প্রজাপতি') || b.includes('বসুমতী'))).toBe(true);

    // 2. Sylhet local route (Kadamtali Sylhet -> Tilagarh must NEVER match Dhaka's Kadamtali Akash bus!)
    const sylhet1: LocationDto = {
      nameBn: 'কদমতলী বাস টার্মিনাল',
      nameEn: 'Kadamtali Bus Terminal',
      displayName: 'কদমতলী, সিলেট',
      latitude: 24.8821,
      longitude: 91.8741,
      district: 'Sylhet',
      isHub: true,
      source: 'Database'
    };
    const sylhet2: LocationDto = {
      nameBn: 'টিলাগড়',
      nameEn: 'Tilagarh',
      displayName: 'টিলাগড়, সিলেট',
      latitude: 24.8967,
      longitude: 91.9028,
      district: 'Sylhet',
      isHub: false,
      source: 'Database'
    };

    const guide2 = service.generateGuide(sylhet1, sylhet2, 4.2, 'sylhet');
    expect(guide2.hasMetroOption).toBe(false);
    expect(guide2.hasDirectBus).toBe(false);
    expect(guide2.transferHub).toContain('কোর্ট পয়েন্ট');
    expect(guide2.transferHub).not.toContain('ফার্মগেট');
    expect(guide2.transferInstructionLeg1Bn).not.toContain('মেট্রো');
  });
});
