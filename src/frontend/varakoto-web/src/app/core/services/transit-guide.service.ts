import { Injectable } from '@angular/core';
import { LocationDto } from '../models/location.model';
import { TransitGuide, MetroStation, BusRouteInfo, StopCoordinate } from '../models/transit-guide.model';
import {
  METRO_LINE_6_STATIONS,
  DHAKA_BUS_ROUTES,
  CHITTAGONG_BUS_ROUTES,
  DHAKA_STOP_COORDINATES,
  CHATTOGRAM_STOP_COORDINATES,
  INTER_DISTRICT_TERMINALS,
  DISTRICT_OUTBOUND_TERMINALS
} from '../data/transit-routes.data';
import { BANGLADESH_DISTRICTS, DISTRICT_HUBS } from '../data/districts.data';

interface StopCandidate {
  stop: string;
  isDirect: boolean;
  distKm: number;
}

interface RankedBusMatch {
  bus: BusRouteInfo;
  fromIndex: number;
  toIndex: number;
  hops: number;
  directMatches: number;
  totalDistKm: number;
}

const MAJOR_TRANSFER_HUBS = new Set([
  'farmgate', 'mohakhali', 'malibagh', 'mouchak', 'science lab', 'shahbagh',
  'mirpur 10', 'kuril', 'gulistan', 'motijheel', 'gabtoli', 'jatrabari',
  'sayedabad', 'asad gate', 'badda', 'natun bazar', 'banani', 'airport',
  'gec', 'bahaddarhat', 'agrabad', 'new market', 'muradpur'
]);

const NEIGHBORHOOD_STOP_MAP: { keywords: string[]; stops: string[] }[] = [
  { keywords: ['bosila', 'বসিলা', 'basila'], stops: ['bosila', 'mohammadpur', 'ghatarchar'] },
  { keywords: ['shankar', 'শংকর', 'rayerbazar', 'রায়েরবাজার', 'jhigatola', 'ঝিগাতলা'], stops: ['shankar', 'dhanmondi', 'dhanmondi 27', 'kalabagan', 'science lab', 'mohammadpur'] },
  { keywords: ['mohammadpur', 'মোহাম্মদপুর', 'town hall', 'টাউন হল', 'shia mosque', 'শিয়া মসজিদ', 'tajmahal road', 'তাজমহল রোড', 'noorjahan road', 'নূরজাহান রোড', 'babar road', 'বাবর রোড', 'humayun road', 'হুমায়ুন রোড', 'ring road', 'রিং রোড', 'adabor', 'আদাবর', 'shekhertek', 'শেখেরটেক', 'dhaka uddyan', 'ঢাকা উদ্যান', 'chandrima model town', 'চন্দ্রিমা মডেল টাউন', 'naboday', 'নবোদয়'], stops: ['mohammadpur', 'asad gate', 'shyamoli', 'shankar'] },
  { keywords: ['asad gate', 'আসাদ গেট', 'আসাদগেট'], stops: ['asad gate', 'mohammadpur', 'dhanmondi 27'] },
  { keywords: ['bonosree', 'banasree', 'বনশ্রী', 'aftabnagar', 'আফতাবনগর', 'rampura', 'রামপুরা', 'ulon', 'উলন', 'merul', 'মেরুল'], stops: ['rampura', 'badda', 'banasree', 'malibagh'] },
  { keywords: ['badda', 'বাড্ডা', 'shahjadpur', 'শাহজাদপুর', 'norda', 'নদ্দা', 'kalachandpur', 'কালাচাঁদপুর', 'gudaraghat', 'গুদারাঘাট', 'madani avenue', 'মাদানী এভিনিউ'], stops: ['badda', 'natun bazar', 'rampura'] },
  { keywords: ['natun bazar', 'notun bazar', 'নতুন বাজার'], stops: ['natun bazar', 'badda', 'kuril'] },
  { keywords: ['gulshan 1', 'গুলশান ১', 'niketan', 'নিকেতন', 'police plaza', 'পুলিশ প্লাজা'], stops: ['gulshan 1', 'police plaza', 'mohakhali', 'badda'] },
  { keywords: ['gulshan 2', 'গুলশান ২', 'gulshan', 'গুলশান', 'baridhara', 'বারিধারা'], stops: ['gulshan 2', 'gulshan 1', 'natun bazar', 'banani'] },
  { keywords: ['banani', 'বনানী', 'kakoli', 'কাকলী'], stops: ['banani', 'kakoli', 'mohakhali'] },
  { keywords: ['mohakhali', 'মহাখালী', 'jahangir gate', 'জাহাঙ্গীর গেট', 'shaheenbagh', 'শাহীনবাগ', 'nakhalpara', 'নাখালপাড়া'], stops: ['mohakhali', 'jahangir gate', 'banani', 'nabisco'] },
  { keywords: ['tejgaon', 'তেজগাঁও', 'satrasta', 'সাতরাস্তা', 'nabisco', 'নাবিস্কো', 'tibet', 'তিব্বত'], stops: ['satrasta', 'nabisco', 'mohakhali', 'mogbazar'] },
  { keywords: ['kuril', 'কুড়িল', 'bashundhara', 'বসুন্ধরা', 'kuratoli', 'কুড়াতলী', 'evercare', 'এভারকেয়ার', 'iccb', 'আইসিসিবি', '300 feet', '৩০০ ফিট'], stops: ['kuril', 'natun bazar', 'khilkhet'] },
  { keywords: ['khilkhet', 'খিলক্ষেত', 'nikunja', 'নিকুঞ্জ', 'kawla', 'কাওলা'], stops: ['khilkhet', 'kuril', 'airport'] },
  { keywords: ['airport', 'বিমানবন্দর', 'ashkona', 'আশকোনা', 'dakshinkhan', 'দক্ষিণখান'], stops: ['airport', 'uttara', 'khilkhet'] },
  { keywords: ['uttara', 'উত্তরা', 'rajlakshmi', 'রাজলক্ষ্মী', 'house building', 'হাউস বিল্ডিং', 'jashimuddin', 'জসীমউদ্দীন', 'azampur', 'আজমপুর', 'kamarpara', 'কামারপাড়া', 'uttarkhan', 'উত্তরখান'], stops: ['uttara', 'abdullahpur', 'airport'] },
  { keywords: ['diabari', 'দিয়াবাড়ী', 'uttara sector 15', 'উত্তরা সেক্টর ১৫', 'uttara sector 18', 'উত্তরা সেক্টর ১৮'], stops: ['diabari', 'uttara'] },
  { keywords: ['abdullahpur', 'আবদুল্লাহপুর', 'আব্দুল্লাহপুর'], stops: ['abdullahpur', 'uttara', 'tongi'] },
  { keywords: ['tongi', 'টঙ্গী', 'cherag ali', 'চেরাগআলী', 'gazipura', 'গাজীপুরা', 'board bazar', 'বোর্ড বাজার', 'barobari', 'বড়বাড়ি'], stops: ['tongi', 'gazipur chowrasta', 'abdullahpur'] },
  { keywords: ['gazipur', 'গাজীপুর', 'chandana chowrasta', 'চান্দনা চৌরাস্তা', 'joydebpur', 'জয়দেবপুর'], stops: ['gazipur chowrasta', 'tongi'] },
  { keywords: ['kalshi', 'কালশী', 'ecb', 'ইসিবি', 'matikata', 'মাটিকাটা', 'bhasantek', 'ভাসানটেক', 'mirpur dohs', 'মিরপুর ডিওএইচএস'], stops: ['kalshi', 'ecb', 'mirpur 10', 'mirpur 11', 'mirpur 12'] },
  { keywords: ['kochukhet', 'কচুক্ষেত', 'ibrahimpur', 'ইব্রাহিমপুর', 'kafrul', 'কাফরুল', 'mirpur 14', 'মিরপুর ১৪', 'mirpur 13', 'মিরপুর ১৩'], stops: ['mirpur 14', 'kochukhet', 'mirpur 10'] },
  { keywords: ['mirpur 12', 'মিরপুর ১২', 'pallabi', 'পল্লবী', 'bauniabandh', 'বাউনিয়াবাঁধ', 'mirpur 11.5', 'মিরপুর ১১.৫'], stops: ['mirpur 12', 'mirpur 11'] },
  { keywords: ['mirpur 11', 'মিরপুর ১১'], stops: ['mirpur 11', 'mirpur 10', 'mirpur 12'] },
  { keywords: ['mirpur 10', 'মিরপুর ১০'], stops: ['mirpur 10', 'kazipara', 'mirpur 11'] },
  { keywords: ['mirpur 2', 'মিরপুর ২', 'mirpur 6', 'মিরপুর ৬', 'mirpur 7', 'মিরপুর ৭', 'rupnagar', 'রূপনগর', 'commerce college', 'কমার্স কলেজ', 'national zoo', 'জাতীয় চিড়িয়াখানা', 'botanical garden', 'বোটানিক্যাল গার্ডেন'], stops: ['mirpur 2', 'mirpur 1', 'mirpur 10'] },
  { keywords: ['mirpur 1', 'মিরপুর ১', 'mazar road', 'মাজার রোড', 'paikpara', 'পাইকপাড়া', 'ansar camp', 'আনসার ক্যাম্প'], stops: ['mirpur 1', 'technical', 'mirpur 2'] },
  { keywords: ['gabtoli', 'গাবতলী', 'aminbazar', 'আমিনবাজার'], stops: ['gabtoli', 'technical', 'aminbazar'] },
  { keywords: ['technical', 'টেকনিক্যাল', 'kallyanpur', 'kalyanpur', 'কল্যাণপুর', 'shyamoli', 'শ্যামলী'], stops: ['technical', 'kallyanpur', 'shyamoli', 'asad gate'] },
  { keywords: ['savar', 'সাভার', 'hemayetpur', 'হেমায়েতপুর', 'jahangirnagar', 'জাহাঙ্গীরনগর', 'nabinagar', 'নবীনগর', 'baipail', 'বাইপাইল', 'ashulia', 'আশুলিয়া'], stops: ['savar', 'hemayetpur', 'gabtoli'] },
  { keywords: ['sukrabad', 'শুক্রাবাদ', 'sobhanbag', 'সোবহানবাগ', 'dhanmondi 27', 'ধানমন্ডি ২৭', 'dhanmondi 32', 'ধানমন্ডি ৩২', 'dhanmondi 15', 'ধানমন্ডি ১৫', 'dhanmondi 8', 'ধানমন্ডি ৮'], stops: ['dhanmondi 27', 'dhanmondi', 'kalabagan', 'sukrabad', 'asad gate'] },
  { keywords: ['kalabagan', 'কলাবাগান', 'dhanmondi 2', 'ধানমন্ডি ২', 'dhanmondi 4', 'ধানমন্ডি ৪', 'green road', 'গ্রিন রোড'], stops: ['kalabagan', 'science lab', 'dhanmondi'] },
  { keywords: ['panthapath', 'পান্থপথ', 'tejkunipara', 'তেজকুনিপাড়া', 'khamarbari', 'খামারবাড়ি'], stops: ['panthapath', 'farmgate', 'karwan bazar', 'kalabagan'] },
  { keywords: ['farmgate', 'ফার্মগেট', 'bijoy sarani', 'বিজয় সরণি'], stops: ['farmgate', 'bijoy sarani', 'karwan bazar'] },
  { keywords: ['karwan bazar', 'কারওয়ান বাজার', 'sonargaon', 'সোনারগাঁও', 'banglamotor', 'বাংলামটর', 'বাংলামোটর', 'hatirpool', 'হাতিরপুল'], stops: ['karwan bazar', 'banglamotor', 'farmgate', 'shahbagh'] },
  { keywords: ['elephant road', 'এলিফ্যান্ট রোড', 'nilkhet', 'নীলক্ষেত', 'new market', 'নিউ মার্কেট', 'science lab', 'সায়েন্স ল্যাব', 'katabon', 'কাঁটাবন'], stops: ['science lab', 'new market', 'nilkhet', 'azimpur', 'shahbagh'] },
  { keywords: ['azimpur', 'আজিমপুর', 'palashi', 'পলাশী', 'buet', 'বুয়েট', 'lalbagh', 'লালবাগ', 'bakshibazar', 'বকশীবাজার', 'chankharpul', 'চাঁনখারপুল', 'dhaka medical', 'ঢাকা মেডিকেল'], stops: ['azimpur', 'nilkhet', 'new market', 'shahbagh'] },
  { keywords: ['shahbagh', 'শাহবাগ', 'tsc', 'টিএসসি', 'curzon hall', 'কার্জন হল', 'shaheed minar', 'শহীদ মিনার', 'ramna park', 'রমনা পার্ক'], stops: ['shahbagh', 'press club', 'banglamotor'] },
  { keywords: ['paltan', 'পল্টন', 'press club', 'প্রেস ক্লাব', 'bijoynagar', 'বিজয়নগর', 'segunbagicha', 'সেগুনবাগিচা', 'kakrail', 'কাকরাইল', 'shantinagar', 'শান্তিনগর', 'bailey road', 'বেইলি রোড'], stops: ['paltan', 'press club', 'kakrail', 'shantinagar', 'motijheel', 'gulistan'] },
  { keywords: ['motijheel', 'মতিঝিল', 'dilkusha', 'দিলকুশা', 'dainik bangla', 'দৈনিক বাংলা', 'fakirapool', 'ফকিরাপুল', 'arambagh', 'আরামবাগ'], stops: ['motijheel', 'paltan'] },
  { keywords: ['kamalapur', 'কমলাপুর', 'tt para', 'টিটিপাড়া', 'gopibagh', 'গোপীবাগ'], stops: ['kamalapur', 'motijheel', 'sayedabad'] },
  { keywords: ['malibagh', 'মালিবাগ', 'mouchak', 'মৌচাক', 'mogbazar', 'মগবাজার', 'moghbazar', 'dilu road', 'দিলু রোড'], stops: ['malibagh', 'mouchak', 'mogbazar', 'shantinagar'] },
  { keywords: ['khilgaon', 'খিলগাঁও', 'goran', 'গোড়ান', 'basabo', 'বাসাবো', 'madartek', 'মাদারটেক', 'sipahibagh', 'সিপাহীবাগ', 'mugda', 'মুগদা', 'maniknagar', 'মানিকনগর'], stops: ['khilgaon', 'basabo', 'mugda', 'malibagh', 'sayedabad'] },
  { keywords: ['sadarghat', 'সদরঘাট', 'jagannath', 'জগন্নাথ', 'victoria park', 'ভিক্টোরিয়া পার্ক', 'babubazar', 'বাবুবাজার', 'nayabazar', 'নয়াবাজার', 'tantibazar', 'তাঁতীবাজার', 'shakhari', 'শাঁখারী', 'islampur', 'ইসলামপুর', 'bangshal', 'বংশাল', 'armanitola', 'আরমানিটোলা', 'chawkbazar', 'চকবাজার', 'mitford', 'মিটফোর্ড', 'dholaikhal', 'ধোলাইখাল', 'shyambazar', 'শ্যামবাজার', 'kamrangirchar', 'কামরাঙ্গীরচর'], stops: ['sadarghat', 'gulistan', 'azimpur'] },
  { keywords: ['wari', 'ওয়ারী', 'tikatuli', 'টিকাটুলি', 'ittefaq', 'ইত্তেফাক', 'dayaganj', 'দয়াগঞ্জ', 'gendaria', 'গেণ্ডারিয়া', 'narinda', 'নারিন্দা', 'sutrapur', 'সূত্রাপুর'], stops: ['gulistan', 'sayedabad', 'motijheel', 'sadarghat'] },
  { keywords: ['sayedabad', 'সায়েদাবাদ', 'jatrabari', 'যাত্রাবাড়ী', 'kajla', 'কাজলা', 'shonir akhra', 'শনির আখড়া', 'rayerbagh', 'রায়েরবাগ', 'matuail', 'মাতুয়াইল'], stops: ['sayedabad', 'jatrabari', 'shonir akhra', 'signboard'] },
  { keywords: ['postogola', 'পোস্তগোলা', 'jurain', 'জুরাইন', 'dholairpar', 'ধোলাইপাড়'], stops: ['postogola', 'jatrabari', 'sayedabad'] },
  { keywords: ['demra', 'ডেমরা', 'konapara', 'কোনাপাড়া'], stops: ['demra', 'jatrabari', 'sayedabad'] },
  { keywords: ['signboard', 'সাইনবোর্ড', 'chittagong road', 'চিটাগাং রোড', 'shimrail', 'শিমরাইল', 'chashara', 'চাষাড়া', 'fatullah', 'ফতুল্লা', 'pagla', 'পাগলা'], stops: ['signboard', 'chittagong road', 'chashara'] }
];

@Injectable({
  providedIn: 'root'
})
export class TransitGuideService {

  generateGuide(
    fromLoc: LocationDto | null,
    toLoc: LocationDto | null,
    distanceKm: number,
    currentDistrictId?: string
  ): TransitGuide {
    const guide: TransitGuide = {
      isShortDistance: false,
      hasMetroOption: false,
      hasDirectBus: false,
      directBuses: [],
      isInterDistrict: false,
      interDistrictCoaches: [],
      hasTransferOption: false,
      summaryRecommendation: ''
    };

    if (!fromLoc || !toLoc) {
      return guide;
    }

    const fromDist = this.resolveEffectiveDistrictId(fromLoc, currentDistrictId);
    const toDist = this.resolveEffectiveDistrictId(toLoc, currentDistrictId);

    const shortFrom = this.getShortLabel(fromLoc);
    const shortTo = this.getShortLabel(toLoc);

    // 1. Check Inter-District Travel
    const isGreaterDhakaSuburban = this.isGreaterDhakaPair(fromDist, toDist) && distanceKm <= 38;
    if (fromDist && toDist && fromDist !== toDist && !isGreaterDhakaSuburban && distanceKm > 25) {
      return this.buildInterDistrictGuide(guide, fromLoc, toLoc, fromDist, toDist, shortFrom, shortTo);
    }

    // 2. Check Short Distance (<= 2.2 km)
    if (distanceKm > 0 && distanceKm <= 2.2) {
      guide.isShortDistance = true;
      guide.bestChoice = 'rickshaw';
      guide.shortDistanceAdvice = 'স্বল্প দূরত্ব: সরাসরি রিকশায় যাওয়া সবচেয়ে দ্রুত ও সুবিধাজনক। বাস বা মেট্রোর প্রয়োজন নেই।';
      guide.summaryRecommendation = `${shortFrom} থেকে ${shortTo} স্বল্প দূরত্ব — সরাসরি রিকশায় যাওয়া সবচেয়ে সুবিধাজনক।`;
      return guide;
    }

    // 3. Check Metro Rail (MRT Line-6) — STRICTLY Dhaka City corridor only!
    const isBothDhakaCity = this.isDhakaCityLocation(fromLoc, fromDist) && this.isDhakaCityLocation(toLoc, toDist);
    const fromStation = isBothDhakaCity ? this.findMatchingMetroStation(fromLoc) : null;
    const toStation = isBothDhakaCity ? this.findMatchingMetroStation(toLoc) : null;

    if (fromStation && toStation && fromStation.id !== toStation.id) {
      const stationDelta = Math.abs(fromStation.order - toStation.order);
      guide.hasMetroOption = true;
      guide.metroBoardingStation = fromStation.nameBn;
      guide.metroAlightingStation = toStation.nameBn;
      guide.metroDurationMinutes = Math.round(stationDelta * 2.2 + 3);
      guide.metroFare = stationDelta <= 2 ? 20 : Math.min(100, 20 + (stationDelta - 2) * 10);
    }

    // 4. Determine Accurate City Bus Pool (Dhaka Metro / Chattogram / Other Districts)
    const busPool = this.selectCityBusPool(fromDist, toDist, fromLoc, toLoc);

    if (busPool.length > 0) {
      const isCtg = busPool === CHITTAGONG_BUS_ROUTES;
      const stopCoords = isCtg ? CHATTOGRAM_STOP_COORDINATES : DHAKA_STOP_COORDINATES;

      const fromCandidates = this.resolveStopCandidates(fromLoc, stopCoords, isCtg);
      const toCandidates = this.resolveStopCandidates(toLoc, stopCoords, isCtg);

      const rankedBuses = this.findRankedDirectBuses(fromCandidates, toCandidates, busPool);
      if (rankedBuses.length > 0) {
        guide.hasDirectBus = true;
        guide.directBuses = rankedBuses.slice(0, 6).map(r => r.bus.nameBn);
        const bestMatch = rankedBuses[0];
        guide.nearestBoardingStop = bestMatch.bus.stopsBn[bestMatch.fromIndex] || shortFrom;
        guide.nearestAlightingStop = bestMatch.bus.stopsBn[bestMatch.toIndex] || shortTo;
      }

      // 5. Real 1-Transfer Route Finder (only if no direct bus and no direct metro)
      if (!guide.hasDirectBus && !guide.hasMetroOption) {
        this.populateTransferOption(guide, fromLoc, toLoc, fromCandidates, toCandidates, busPool, stopCoords, isBothDhakaCity, shortFrom, shortTo);
      }
    } else {
      // Non-Dhaka, Non-Chattogram Districts (Sylhet, Rajshahi, Khulna, Barishal, Rangpur, Cumilla, etc.)
      if (!guide.hasMetroOption) {
        let hub = this.determineTransferHub(fromLoc, toLoc, fromDist);
        if (shortFrom && this.normalizeText(hub).includes(this.normalizeText(shortFrom))) {
          const altDistrictHubs = DISTRICT_HUBS[fromDist] || [];
          const otherHub = altDistrictHubs.find(h =>
            this.normalizeText(h.nameBn) !== this.normalizeText(shortFrom) &&
            this.normalizeText(h.nameBn) !== this.normalizeText(shortTo)
          );
          if (otherHub) {
            hub = otherHub.nameBn;
          }
        }
        guide.hasTransferOption = true;
        guide.transferHub = hub;
        guide.nearestBoardingStop = shortFrom;
        guide.nearestAlightingStop = shortTo;
        guide.transferInstructionLeg1Bn = `${shortFrom} থেকে লোকাল টাউন বাস, সিএনজি অথবা অটো/ইজিবাইকে ${hub} যান।`;
        guide.transferInstructionLeg2Bn = `সেখান থেকে গন্তব্যমুখী রিকশা, অটো বা লোকাল পরিবহনে ${shortTo} পৌঁছান।`;
      }
    }

    // 6. Pick Best Choice & Clear Summary Recommendation
    if (guide.hasMetroOption) {
      guide.bestChoice = 'metro';
      const durBn = this.toBengaliDigits(guide.metroDurationMinutes || 0);
      const fareBn = this.toBengaliDigits(guide.metroFare || 0);
      const metroText = `সেরা ও দ্রুততম রুট: ${guide.metroBoardingStation} থেকে মেট্রোরেল (MRT-6)-এ সরাসরি ${guide.metroAlightingStation} যান (~${durBn} মি., ভাড়া ৳${fareBn})।`;
      if (guide.hasDirectBus && guide.directBuses.length > 0) {
        guide.summaryRecommendation = `${metroText} বিকল্পে ${guide.directBuses.slice(0, 2).join(', ')} বাসেও সরাসরি যাওয়া যায়।`;
      } else {
        guide.summaryRecommendation = metroText;
      }
    } else if (guide.hasDirectBus) {
      guide.bestChoice = 'bus';
      guide.summaryRecommendation = `সেরা রুট: ${guide.nearestBoardingStop || shortFrom} থেকে ${guide.directBuses.slice(0, 3).join(', ')} বাসে সরাসরি ${guide.nearestAlightingStop || shortTo} যেতে পারবেন।`;
    } else if (guide.hasTransferOption) {
      guide.bestChoice = 'transfer';
      if (guide.firstLegBus && guide.secondLegBus) {
        guide.summaryRecommendation = `সেরা রুট (১-ট্রান্সফার): ${guide.firstLegBus} বাসে ${guide.transferHub} হয়ে ${guide.secondLegBus} বাসে গন্তব্যে পৌঁছান।`;
      } else {
        guide.summaryRecommendation = `${guide.transferHub} হয়ে লোকাল বাস বা সিএনজি/অটোতে সহজে পৌঁছানো যাবে।`;
      }
    }

    return guide;
  }

  getCorridorDescription(
    fromLoc: LocationDto | null | undefined,
    toLoc: LocationDto | null | undefined,
    distanceKm: number,
    guide: TransitGuide | null,
    currentDistrictId?: string
  ): { r1Via: string; r2Via: string } {
    if (!fromLoc || !toLoc) {
      return {
        r1Via: 'সরাসরি প্রধান সংযোগ সড়ক হয়ে',
        r2Via: 'বিকল্প বাইপাস সড়ক হয়ে'
      };
    }

    const fromDist = this.resolveEffectiveDistrictId(fromLoc, currentDistrictId);
    const toDist = this.resolveEffectiveDistrictId(toLoc, currentDistrictId);
    const shortFrom = this.getShortLabel(fromLoc);
    const shortTo = this.getShortLabel(toLoc);

    if (guide?.isInterDistrict) {
      return {
        r1Via: `${guide.departureTerminal || 'কেন্দ্রীয় বাস টার্মিনাল'} ও জাতীয় মহাসড়ক হয়ে`,
        r2Via: 'বিকল্প আঞ্চলিক মহাসড়ক ও বাইপাস করিডোর হয়ে'
      };
    }

    if (distanceKm > 0 && distanceKm <= 2.5) {
      return {
        r1Via: `${shortFrom} সরাসরি সংযোগ সড়ক ও প্রধান লেন হয়ে`,
        r2Via: `${shortFrom} আবাসিক এভিনিউ ও বিকল্প গলি হয়ে`
      };
    }

    // Non-Dhaka Metro regions
    const isGreaterDhaka = this.isGreaterDhakaPair(fromDist, toDist) ||
      (fromDist === 'dhaka' && toDist === 'dhaka');

    if (!isGreaterDhaka) {
      if (fromDist === 'chattogram') {
        return {
          r1Via: 'জিইসি মোড়, মুরাদপুর ও আগ্রাবাদ প্রধান করিডোর হয়ে',
          r2Via: 'সিডিএ এভিনিউ, বহদ্দারহাট ও পোর্ট কানেক্টিং রোড হয়ে'
        };
      }
      if (fromDist === 'sylhet') {
        return {
          r1Via: 'আম্বরখানা, চৌহাট্টা ও জিন্দাবাজার প্রধান সড়ক হয়ে',
          r2Via: 'মীরবক্সটুলা ও বন্দরবাজার বিকল্প সড়ক হয়ে'
        };
      }
      if (fromDist === 'rajshahi') {
        return {
          r1Via: 'শিরোইল ও সাহেব বাজার প্রধান সড়ক হয়ে',
          r2Via: 'ভদ্রা মোড়, বর্ণালী মোড় ও গ্রেটার রোড হয়ে'
        };
      }
      if (fromDist === 'khulna') {
        return {
          r1Via: 'শিববাড়ি মোড় ও কেডিএ এভিনিউ হয়ে',
          r2Via: 'সোনাডাঙ্গা বাস টার্মিনাল বাইপাস রোড হয়ে'
        };
      }
      if (fromDist === 'barishal') {
        return {
          r1Via: 'সদর রোড ও নথুল্লাবাদ কেন্দ্রীয় করিডোর হয়ে',
          r2Via: 'বান্দ রোড ও রূপাতলী বাইপাস হয়ে'
        };
      }
      if (fromDist === 'rangpur') {
        return {
          r1Via: 'পায়রা চত্বর ও জাহাজ কোম্পানি মোড় হয়ে',
          r2Via: 'মডার্ন মোড় ও মেডিকেল মোড় বাইপাস হয়ে'
        };
      }
      if (fromDist === 'cumilla') {
        return {
          r1Via: 'কান্দিরপাড় ও শাসনগাছা প্রধান সড়ক হয়ে',
          r2Via: 'জাঙ্গালিয়া ও পদুয়ার বাজার বাইপাস হয়ে'
        };
      }
      if (fromDist === 'mymensingh') {
        return {
          r1Via: 'গাঙ্গিনারপাড় ও টাউন হল মোড় হয়ে',
          r2Via: 'মাসকান্দা বাস টার্মিনাল ও চরপাড়া বাইপাস হয়ে'
        };
      }
      if (fromDist === 'bogura') {
        return {
          r1Via: 'সাতমাথা জিরো পয়েন্ট ও শেরপুর রোড হয়ে',
          r2Via: 'বনানী মোড় ও মাটিডালি বাইপাস হয়ে'
        };
      }
      const distInfo = BANGLADESH_DISTRICTS.find(d => d.id === fromDist);
      const distBn = distInfo?.nameBn || fromLoc.district || 'জেলা';
      return {
        r1Via: `${shortFrom} থেকে ${distBn} প্রধান সড়ক হয়ে`,
        r2Via: `${shortTo} সংযোগকারী বিকল্প বাইপাস সড়ক হয়ে`
      };
    }

    // Dhaka Metro Corridors (strictly verified against real metro / road zones)
    const fromText = this.normalizeText(`${fromLoc.nameBn} ${fromLoc.nameEn} ${fromLoc.displayName}`);
    const toText = this.normalizeText(`${toLoc.nameBn} ${toLoc.nameEn} ${toLoc.displayName}`);
    const fZone = this.classifyDhakaZone(fromLoc);
    const tZone = this.classifyDhakaZone(toLoc);

    if (guide?.hasMetroOption) {
      if ((this.hasWholePhrase(fromText, 'mirpur') || this.hasWholePhrase(fromText, 'মিরপুর')) &&
          (this.hasWholePhrase(toText, 'farmgate') || this.hasWholePhrase(toText, 'ফার্মগেট'))) {
        return {
          r1Via: 'রোকেয়া সরণি ও প্রধান সড়ক (মেট্রোরেল করিডোর) হয়ে',
          r2Via: 'কালশী লিংক রোড / টেকনিক্যাল হয়ে'
        };
      }
      return {
        r1Via: `মেট্রোরেল করিডোর (${guide.metroBoardingStation} ➔ ${guide.metroAlightingStation}) ও প্রধান সড়ক হয়ে`,
        r2Via: this.getDhakaAlternateCorridor(fZone, tZone)
      };
    }

    if ((this.hasWholePhrase(fromText, 'মিরপুর') && this.hasWholePhrase(toText, 'ফার্মগেট')) ||
        (this.hasWholePhrase(toText, 'মিরপুর') && this.hasWholePhrase(fromText, 'ফার্মগেট'))) {
      return {
        r1Via: 'রোকেয়া সরণি ও প্রধান সড়ক হয়ে',
        r2Via: 'কালশী লিংক রোড / টেকনিক্যাল হয়ে'
      };
    }

    return {
      r1Via: this.getDhakaPrimaryCorridor(fZone, tZone, guide),
      r2Via: this.getDhakaAlternateCorridor(fZone, tZone)
    };
  }

  private getDhakaPrimaryCorridor(fZone: string, tZone: string, guide: TransitGuide | null): string {
    const pair = [fZone, tZone].sort().join('__');
    const primaryMap: Record<string, string> = {
      'north__south_east': 'বিমানবন্দর মহাসড়ক, মহাখালী ও মগবাজার হয়ে',
      'north__south_central': 'বিমানবন্দর সড়ক, ফার্মগেট ও শাহবাগ হয়ে',
      'north__south': 'বিমানবন্দর মহাসড়ক, রামপুরা ও সায়েদাবাদ হয়ে',
      'north__north_west': 'কালশী ফ্লাইওভার ও মিরপুর-উত্তরা লিংক রোড হয়ে',
      'north__east': 'কুড়িল বিশ্বরোড ও প্রগতি সরণি হয়ে',
      'north__south_west': 'বিমানবন্দর সড়ক, ফার্মগেট ও আসাদ গেট হয়ে',
      'north__west': 'আশুলিয়া / কালশী ও গাবতলী সড়ক হয়ে',
      'north__central_north': 'বিমানবন্দর মহাসড়ক ও বনানী হয়ে',
      'north__central': 'বিমানবন্দর সড়ক, মহাখালী ও ফার্মগেট হয়ে',
      'north_east__south_east': 'প্রগতি সরণি, রামপুরা ও মালিবাগ হয়ে',
      'north_east__south_west': 'বনানী, মহাখালী, ফার্মগেট ও আসাদ গেট হয়ে',
      'north_west__south_east': 'রোকেয়া সরণি, বিজয় সরণি ও শাহবাগ হয়ে',
      'north_west__south_central': 'রোকেয়া সরণি, ফার্মগেট ও শাহবাগ হয়ে',
      'north_west__south': 'নবাবপুর, গুলিস্তান, শাহবাগ ও রোকেয়া সরণি হয়ে',
      'central_north__north_west': 'মিরপুর ১৪, কচুক্ষেত ও বনানী রোড হয়ে',
      'east__north_west': 'মিরপুর ১৪, বনানী ও গুলশান লিংক রোড হয়ে',
      'east__south_west': 'হাতিরঝিল এক্সপ্রেসওয়ে, তেজগাঁও ও পান্থপথ হয়ে',
      'east__south_east': 'মালিবাগ রেলগেট ও কাকরাইল মোড় হয়ে',
      'east__south': 'রামপুরা, মালিবাগ ও সায়েদাবাদ হয়ে',
      'central__east': 'রামপুরা ব্রিজ, হাতিরঝিল ও তেজগাঁও হয়ে',
      'south_east__south_west': 'মিরপুর রোড, সায়েন্স ল্যাব ও শাহবাগ হয়ে',
      'south__south_west': 'মিরপুর রোড, নিউ মার্কেট ও আজিমপুর হয়ে',
      'central_north__south_west': 'আসাদ গেট, বিজয় সরণি ও মহাখালী হয়ে',
      'south_east__west': 'গাবতলী, আসাদ গেট, সায়েন্স ল্যাব ও গুলিস্তান হয়ে',
      'south__west': 'গাবতলী, শ্যামলী, নিউ মার্কেট ও গুলিস্তান হয়ে',
      'central__south_east': 'কারওয়ান বাজার, শাহবাগ ও পল্টন হয়ে',
      'central__south_central': 'ফার্মগেট, কারওয়ান বাজার ও শাহবাগ হয়ে',
      'central_north__south_east': 'মহাখালী, মগবাজার ও কাকরাইল হয়ে'
    };

    if (primaryMap[pair]) return primaryMap[pair];
    if (guide?.transferHub) {
      return `${guide.transferHub} প্রধান সংযোগ সড়ক হয়ে`;
    }
    return 'প্রধান সংযোগ সড়ক ও সরাসরি করিডোর হয়ে';
  }

  private getDhakaAlternateCorridor(fZone: string, tZone: string): string {
    const pair = [fZone, tZone].sort().join('__');
    const altMap: Record<string, string> = {
      'north__south_east': 'কুড়িল এক্সপ্রেসওয়ে, প্রগতি সরণি ও মালিবাগ হয়ে',
      'north__north_west': 'বিমানবন্দর সড়ক, ইসিবি চত্বর ও মিরপুর ১৪ হয়ে',
      'north__east': 'এয়ারপোর্ট রোড, বনানী ও গুলশান লিংক রোড হয়ে',
      'north_west__south_east': 'মিরপুর রোড, সায়েন্স ল্যাব ও পল্টন হয়ে',
      'north_west__south': 'আজিমপুর, সায়েন্স ল্যাব, আসাদ গেট ও মিরপুর রোড হয়ে',
      'central_north__north_west': 'কালশী, ইসিবি চত্বর ও কুড়িল এক্সপ্রেসওয়ে হয়ে',
      'east__north_west': 'কালশী, ইসিবি চত্বর ও কুড়িল এক্সপ্রেসওয়ে হয়ে',
      'east__south_west': 'মগবাজার-মৌচাক ফ্লাইওভার ও কাকরাইল হয়ে',
      'east__south_east': 'খিলগাঁও ফ্লাইওভার, শান্তিনগর ও ফকিরাপুল হয়ে',
      'central__east': 'মালিবাগ রেলগেট, মগবাজার মোড় ও বাংলামোটর হয়ে',
      'south_east__south_west': 'ধানমন্ডি ২৭, পান্থপথ ও মৎস্য ভবন হয়ে',
      'central_north__south_west': 'পান্থপথ, হাতিরঝিল সংযোগ ও পুলিশ প্লাজা হয়ে',
      'south_east__west': 'টেকনিক্যাল, শ্যামলী, পান্থপথ ও মালিবাগ হয়ে'
    };

    return altMap[pair] || 'বিকল্প সংযোগ সড়ক ও বাইপাস রুট হয়ে';
  }

  private buildInterDistrictGuide(
    guide: TransitGuide,
    fromLoc: LocationDto,
    toLoc: LocationDto,
    fromDist: string,
    toDist: string,
    shortFrom: string,
    shortTo: string
  ): TransitGuide {
    guide.isInterDistrict = true;
    guide.bestChoice = 'coach';
    guide.destinationDistrict = this.getDistrictDisplayBn(toDist, toLoc.district || shortTo);

    if (fromDist === 'dhaka' && INTER_DISTRICT_TERMINALS[toDist]) {
      const info = INTER_DISTRICT_TERMINALS[toDist];
      guide.departureTerminal = info.terminalBn;
      guide.interDistrictCoaches = info.coachesBn;
      guide.summaryRecommendation = `${info.terminalBn} থেকে দূরপাল্লার বাসে সরাসরি ${guide.destinationDistrict} যেতে পারবেন।`;
      return guide;
    }

    const outbound = DISTRICT_OUTBOUND_TERMINALS[fromDist];
    if (outbound) {
      guide.departureTerminal = outbound.terminalBn;
      guide.interDistrictCoaches = outbound.coachesBn;
    } else {
      const originHubs = DISTRICT_HUBS[fromDist];
      const originTerm = originHubs?.[0]?.nameBn || `${this.getDistrictDisplayBn(fromDist, fromLoc.district || '')} কেন্দ্রীয় বাস টার্মিনাল`;
      guide.departureTerminal = originTerm;
      guide.interDistrictCoaches = ['হানিফ এন্টারপ্রাইজ', 'শ্যামলী পরিবহন', 'গ্রীন লাইন', 'বিআরটিসি'];
    }

    guide.summaryRecommendation = `${shortFrom} থেকে ${guide.departureTerminal} হয়ে দূরপাল্লার কোচে ${guide.destinationDistrict} যেতে পারবেন।`;
    return guide;
  }

  private findMatchingMetroStation(loc: LocationDto): MetroStation | null {
    const primaryText = this.normalizeText(`${loc.nameBn || ''} ${loc.nameEn || ''} ${loc.thana || ''}`);
    const hasCoords = this.hasValidCoords(loc);

    let bestTextMatch: { station: MetroStation; distKm: number } | null = null;
    for (const st of METRO_LINE_6_STATIONS) {
      const matchedAlias = st.aliases.some(alias => this.hasWholePhrase(primaryText, this.normalizeText(alias)));
      if (!matchedAlias) continue;

      const distKm = hasCoords
        ? this.haversineKm(Number(loc.latitude), Number(loc.longitude), st.latitude, st.longitude)
        : 0;

      const maxAliasRadiusKm = st.id.startsWith('uttara-') ? 3.2 : 1.6;
      if (hasCoords && distKm > maxAliasRadiusKm) {
        continue;
      }

      if (!bestTextMatch || distKm < bestTextMatch.distKm) {
        bestTextMatch = { station: st, distKm };
      }
    }

    if (bestTextMatch) {
      return bestTextMatch.station;
    }

    // Coordinate-only fallback strictly within walking distance (<= 0.65 km) of an MRT-6 station
    if (hasCoords) {
      let nearest: MetroStation | null = null;
      let nearestDist = 0.65;
      for (const st of METRO_LINE_6_STATIONS) {
        const d = this.haversineKm(Number(loc.latitude), Number(loc.longitude), st.latitude, st.longitude);
        if (d <= nearestDist) {
          nearestDist = d;
          nearest = st;
        }
      }
      return nearest;
    }

    return null;
  }

  private resolveStopCandidates(
    loc: LocationDto,
    stopCoords: Record<string, StopCoordinate>,
    isChattogram: boolean
  ): StopCandidate[] {
    const candidates = new Map<string, StopCandidate>();
    const primaryText = this.normalizeText(`${loc.nameBn || ''} ${loc.nameEn || ''} ${loc.thana || ''}`);
    const fullText = this.normalizeText(`${loc.nameBn || ''} ${loc.nameEn || ''} ${loc.displayName || ''} ${loc.thana || ''}`);

    const upsert = (stop: string, isDirect: boolean, distKm: number) => {
      const existing = candidates.get(stop);
      if (!existing || (isDirect && !existing.isDirect) || (isDirect === existing.isDirect && distKm < existing.distKm)) {
        candidates.set(stop, { stop, isDirect, distKm });
      }
    };

    // 1. Direct canonical stop matches in text (boundary-safe)
    for (const stopKey of Object.keys(stopCoords)) {
      const normKey = this.normalizeText(stopKey);
      const labelBn = this.normalizeText(stopCoords[stopKey].labelBn);
      if (this.hasWholePhrase(primaryText, normKey) || (labelBn && this.hasWholePhrase(primaryText, labelBn))) {
        upsert(stopKey, true, 0);
      } else if (this.hasWholePhrase(fullText, normKey) || (labelBn && this.hasWholePhrase(fullText, labelBn))) {
        upsert(stopKey, false, 0.4);
      }
    }

    // 2. Dhaka neighborhood -> corridor expansion
    if (!isChattogram) {
      for (const mapping of NEIGHBORHOOD_STOP_MAP) {
        if (mapping.keywords.some(kw => this.hasWholePhrase(primaryText, this.normalizeText(kw)))) {
          mapping.stops.forEach((st, idx) => upsert(st, idx === 0, idx * 0.35));
        }
      }
    }

    // 3. Coordinate proximity matching: tight radius (0.55 km) when named stop already matched;
    //    wider radius (1.25 km) only for unlisted / Map Picker / GPS points
    if (this.hasValidCoords(loc)) {
      const hasNamedDirect = Array.from(candidates.values()).some(c => c.isDirect);
      const maxRadiusKm = hasNamedDirect ? 0.55 : 1.25;
      const lat = Number(loc.latitude);
      const lng = Number(loc.longitude);
      for (const [stopKey, coord] of Object.entries(stopCoords)) {
        const d = this.haversineKm(lat, lng, coord.lat, coord.lng);
        if (d <= maxRadiusKm) {
          upsert(stopKey, d <= 0.45, d);
        }
      }
    }

    return Array.from(candidates.values()).sort((a, b) => {
      if (a.isDirect !== b.isDirect) return a.isDirect ? -1 : 1;
      return a.distKm - b.distKm;
    });
  }

  private findRankedDirectBuses(
    fromCandidates: StopCandidate[],
    toCandidates: StopCandidate[],
    busList: BusRouteInfo[]
  ): RankedBusMatch[] {
    if (fromCandidates.length === 0 || toCandidates.length === 0) return [];

    const fromMap = new Map(fromCandidates.map(c => [c.stop, c]));
    const toMap = new Map(toCandidates.map(c => [c.stop, c]));
    const matches: RankedBusMatch[] = [];

    for (const bus of busList) {
      let bestFromIdx = -1;
      let bestToIdx = -1;
      let bestScore = Infinity;
      let bestDirectCount = 0;
      let bestDistKm = Infinity;

      for (let i = 0; i < bus.stops.length; i++) {
        const fCand = fromMap.get(bus.stops[i]);
        if (!fCand) continue;

        for (let j = 0; j < bus.stops.length; j++) {
          if (i === j) continue;
          const tCand = toMap.get(bus.stops[j]);
          if (!tCand) continue;

          const directMatches = (fCand.isDirect ? 1 : 0) + (tCand.isDirect ? 1 : 0);
          const totalDistKm = fCand.distKm + tCand.distKm;
          const hops = Math.abs(j - i);

          // Lower score = better fit (direct matches prioritized, then proximity, then shortest hops)
          const score = (2 - directMatches) * 100 + totalDistKm * 12 + hops * 1.5;
          if (score < bestScore) {
            bestScore = score;
            bestFromIdx = i;
            bestToIdx = j;
            bestDirectCount = directMatches;
            bestDistKm = totalDistKm;
          }
        }
      }

      if (bestFromIdx !== -1 && bestToIdx !== -1) {
        matches.push({
          bus,
          fromIndex: bestFromIdx,
          toIndex: bestToIdx,
          hops: Math.abs(bestToIdx - bestFromIdx),
          directMatches: bestDirectCount,
          totalDistKm: bestDistKm
        });
      }
    }

    matches.sort((a, b) => {
      if (a.directMatches !== b.directMatches) return b.directMatches - a.directMatches;
      if (Math.abs(a.totalDistKm - b.totalDistKm) > 0.35) return a.totalDistKm - b.totalDistKm;
      return a.hops - b.hops;
    });

    return matches;
  }

  private populateTransferOption(
    guide: TransitGuide,
    fromLoc: LocationDto,
    toLoc: LocationDto,
    fromCandidates: StopCandidate[],
    toCandidates: StopCandidate[],
    busPool: BusRouteInfo[],
    stopCoords: Record<string, StopCoordinate>,
    isBothDhakaCity: boolean,
    shortFrom: string,
    shortTo: string
  ): void {
    guide.hasTransferOption = true;
    guide.nearestBoardingStop = shortFrom;
    guide.nearestAlightingStop = shortTo;

    const fromSet = new Map(fromCandidates.map(c => [c.stop, c]));
    const toSet = new Map(toCandidates.map(c => [c.stop, c]));

    let bestTransfer: {
      bus1: BusRouteInfo;
      bus2: BusRouteInfo;
      hubStop: string;
      hubLabelBn: string;
      boardBn: string;
      score: number;
    } | null = null;

    for (const bus1 of busPool) {
      const fIdx = bus1.stops.findIndex(s => fromSet.has(s));
      if (fIdx === -1) continue;
      const fCand = fromSet.get(bus1.stops[fIdx])!;

      for (const bus2 of busPool) {
        if (bus1.nameBn === bus2.nameBn) continue;
        const tIdx = bus2.stops.findIndex(s => toSet.has(s));
        if (tIdx === -1) continue;
        const tCand = toSet.get(bus2.stops[tIdx])!;

        for (let k1 = 0; k1 < bus1.stops.length; k1++) {
          if (k1 === fIdx) continue;
          const hubStop = bus1.stops[k1];
          const k2 = bus2.stops.indexOf(hubStop);
          if (k2 === -1 || k2 === tIdx) continue;

          const hops = Math.abs(k1 - fIdx) + Math.abs(tIdx - k2);
          const hubPenalty = MAJOR_TRANSFER_HUBS.has(hubStop) ? 0 : 8;
          const distPenalty = (fCand.distKm + tCand.distKm) * 10;
          const directPenalty = (2 - ((fCand.isDirect ? 1 : 0) + (tCand.isDirect ? 1 : 0))) * 40;
          const score = directPenalty + distPenalty + hops + hubPenalty;

          if (!bestTransfer || score < bestTransfer.score) {
            const hubLabelBn = stopCoords[hubStop]?.labelBn || bus1.stopsBn[k1] || hubStop;
            bestTransfer = {
              bus1,
              bus2,
              hubStop,
              hubLabelBn,
              boardBn: bus1.stopsBn[fIdx] || shortFrom,
              score
            };
          }
        }
      }
    }

    if (bestTransfer) {
      guide.transferHub = bestTransfer.hubLabelBn;
      guide.firstLegBus = bestTransfer.bus1.nameBn;
      guide.secondLegBus = bestTransfer.bus2.nameBn;
      guide.nearestBoardingStop = bestTransfer.boardBn;
      guide.transferInstructionLeg1Bn = `${bestTransfer.boardBn} থেকে ${bestTransfer.bus1.nameBn} বাসে ${bestTransfer.hubLabelBn} যান।`;
      guide.transferInstructionLeg2Bn = `${bestTransfer.hubLabelBn} থেকে ${bestTransfer.bus2.nameBn} বাসে বা রিকশা/সিএনজিতে ${shortTo} পৌঁছান।`;
      return;
    }

    // Fallback when bus graph didn't find a pair (still never mention fake Metro!)
    const fallbackHub = this.determineTransferHub(fromLoc, toLoc, isBothDhakaCity ? 'dhaka' : undefined);
    guide.transferHub = fallbackHub;
    guide.transferInstructionLeg1Bn = `${shortFrom} থেকে লোকাল বাস বা সিএনজি/অটোতে ${fallbackHub} যান।`;
    guide.transferInstructionLeg2Bn = `সেখান থেকে কানেক্টিং বাস অথবা সিএনজি/রিকশায় ${shortTo} পৌঁছান।`;
  }

  determineTransferHub(fromLoc: LocationDto, toLoc: LocationDto, currentDistrictId?: string): string {
    const fDist = this.resolveEffectiveDistrictId(fromLoc, currentDistrictId);
    const tDist = this.resolveEffectiveDistrictId(toLoc, currentDistrictId);

    // 1. Non-Dhaka Districts: return local central junction, NEVER Farmgate
    if (fDist && fDist !== 'dhaka') {
      if (fDist === 'chattogram') return 'জিইসি মোড় ও বহদ্দারহাট';
      if (fDist === 'sylhet') return 'কোর্ট পয়েন্ট ও জিন্দাবাজার';
      if (fDist === 'rajshahi') return 'সাহেব বাজার জিরো পয়েন্ট ও শিরোইল';
      if (fDist === 'khulna') return 'শিববাড়ি মোড় ও সোনাডাঙ্গা';
      if (fDist === 'barishal') return 'নথুল্লাবাদ কেন্দ্রীয় বাস টার্মিনাল';
      if (fDist === 'rangpur') return 'পায়রা চত্বর ও জাহাজ কোম্পানি মোড়';
      if (fDist === 'cumilla') return 'কান্দিরপাড় ও শাসনগাছা বাস টার্মিনাল';
      if (fDist === 'mymensingh') return 'গাঙ্গিনারপাড় ও মাসকান্দা টার্মিনাল';
      if (fDist === 'bogura') return 'সাতমাথা জিরো পয়েন্ট';
      if (fDist === 'gazipur') return 'চান্দনা চৌরাস্তা ও টঙ্গী স্টেশন রোড';
      if (fDist === 'narayanganj') return 'চাষাড়া গোলচত্বর ও চিটাগাং রোড';

      const hubList = DISTRICT_HUBS[fDist] || DISTRICT_HUBS[tDist];
      if (hubList && hubList.length > 0) {
        return hubList[0].nameBn;
      }
      return `${fromLoc.district || 'জেলা'} কেন্দ্রীয় বাস টার্মিনাল`;
    }

    // 2. Dhaka Metro Area - Dynamic Corridor Hub based on Origin & Destination
    const fZone = this.classifyDhakaZone(fromLoc);
    const tZone = this.classifyDhakaZone(toLoc);

    if (fZone === tZone) {
      return this.getZoneLocalHub(fZone);
    }

    const transferMap: Record<string, string> = {
      'south_west_east': 'হাতিরঝিল লিংক রোড ও মগবাজার মোড়',
      'south_west_north': 'আসাদ গেট ও মহাখালী ফ্লাইওভার',
      'south_west_north_east': 'মহাখালী আমতলী ও গুলশান ১',
      'south_west_south_east': 'সায়েন্স ল্যাব মোড় ও শাহবাগ',
      'south_west_south_central': 'সায়েন্স ল্যাব মোড় ও নিউ মার্কেট',
      'south_west_south': 'আজিমপুর মোড় ও নিউ মার্কেট',
      'south_west_north_west': 'শ্যামলী ও কল্যাণপুর বাস স্ট্যান্ড',
      'south_west_central': 'পান্থপথ মোড় ও রাসেল স্কয়ার',
      'north_west_east': 'কাকলী / বনানী ও নতুন বাজার',
      'north_west_north': 'কালশী ফ্লাইওভার ও ইসিবি চত্বর',
      'north_west_north_east': 'কুড়িল বিশ্বরোড ও কালশী',
      'north_west_south_east': 'আগারগাঁও ও বিজয় সরণি',
      'north_west_south_central': 'ফার্মগেট মোড় ও শাহবাগ',
      'north_west_south': 'ফার্মগেট মোড় ও শাহবাগ',
      'north_west_central': 'বিজয় সরণি ও খামারবাড়ি',
      'north_east': 'কুড়িল বিশ্বরোড ও নতুন বাজার',
      'north_south_east': 'বিমানবন্দর মহাসড়ক ও মহাখালী',
      'north_south_central': 'মহাখালী ও বিমানবন্দর সড়ক',
      'north_south': 'মহাখালী বাস টার্মিনাল ও কাকরাইল',
      'north_central': 'মহাখালী আমতলী ও তেজগাঁও',
      'east_south_east': 'মালিবাগ রেলগেট ও কাকরাইল মোড়',
      'east_south_central': 'মৌচাক মোড় ও মালিবাগ',
      'east_south': 'সায়েদাবাদ বাস টার্মিনাল ও খিলগাঁও',
      'east_central': 'হাতিরঝিল সংযোগ ও তেজগাঁও',
      'west_east': 'টেকনিক্যাল, শ্যামলী ও মহাখালী',
      'west_north': 'মিরপুর ১ ও কালশী ফ্লাইওভার',
      'west_south_east': 'আসাদ গেট, সায়েন্স ল্যাব ও গুলিস্তান',
      'west_south_central': 'আসাদ গেট ও সায়েন্স ল্যাব মোড়',
      'west_south': 'গাবতলী ও মিরপুর রোড',
      'west_central': 'আসাদ গেট ও ফার্মগেট মোড়',
      'south_central_east': 'মৌচাক মোড় ও মালিবাগ',
      'south_central_north': 'শাহবাগ ও ফার্মগেট মোড়',
      'south_east_central': 'বাংলামোটর ও মৎস্য ভবন',
      'south_central': 'গুলিস্তান জিরো পয়েন্ট ও পল্টন মোড়'
    };

    const key1 = `${fZone}_${tZone}`;
    const key2 = `${tZone}_${fZone}`;
    if (transferMap[key1]) return transferMap[key1];
    if (transferMap[key2]) return transferMap[key2];

    if (this.hasValidCoords(fromLoc) && this.hasValidCoords(toLoc)) {
      const midLat = (Number(fromLoc.latitude) + Number(toLoc.latitude)) / 2;
      const midLng = (Number(fromLoc.longitude) + Number(toLoc.longitude)) / 2;
      if (midLat > 23.82) return 'কুড়িল বিশ্বরোড / বিমানবন্দর মোড়';
      if (midLat > 23.78) return 'মহাখালী বাস টার্মিনাল / বনানী';
      if (midLng > 90.41) return 'মালিবাগ রেলগেট / রামপুরা ব্রিজ';
      if (midLng < 90.37) return 'আসাদ গেট / সায়েন্স ল্যাব মোড়';
      return 'বাংলামোটর ও শাহবাগ মোড়';
    }

    return 'মহাখালী বা শাহবাগ কেন্দ্রীয় সংযোগস্থল';
  }

  private selectCityBusPool(
    fromDist: string,
    toDist: string,
    fromLoc: LocationDto,
    toLoc: LocationDto
  ): BusRouteInfo[] {
    if (fromDist === 'chattogram' && toDist === 'chattogram') {
      return CHITTAGONG_BUS_ROUTES;
    }

    if (this.isGreaterDhakaPair(fromDist, toDist) || (fromDist === 'dhaka' && toDist === 'dhaka')) {
      return DHAKA_BUS_ROUTES;
    }

    // Intra-Gazipur or Intra-Narayanganj along main highway corridors
    if ((fromDist === 'gazipur' && toDist === 'gazipur') ||
        (fromDist === 'narayanganj' && toDist === 'narayanganj')) {
      // Only include Dhaka suburban buses if locations are on the highway corridor (Tongi/Gazipur Chowrasta/Signboard/Chashara)
      const f = this.normalizeText(`${fromLoc.nameBn} ${fromLoc.nameEn}`);
      const t = this.normalizeText(`${toLoc.nameBn} ${toLoc.nameEn}`);
      const isHighway = (txt: string) =>
        ['tongi', 'টঙ্গী', 'gazipur', 'গাজীপুর', 'চৌরাস্তা', 'chashara', 'চাষাড়া', 'signboard', 'সাইনবোর্ড', 'chittagong road', 'চিটাগাং রোড'].some(k => txt.includes(k));
      if (isHighway(f) && isHighway(t)) {
        return DHAKA_BUS_ROUTES;
      }
      return [];
    }

    return [];
  }

  private isGreaterDhakaPair(d1: string, d2: string): boolean {
    const metroSet = new Set(['dhaka', 'gazipur', 'narayanganj']);
    return metroSet.has(d1) && metroSet.has(d2) && (d1 === 'dhaka' || d2 === 'dhaka');
  }

  private isDhakaCityLocation(loc: LocationDto, resolvedDistrictId: string): boolean {
    if (resolvedDistrictId !== 'dhaka') return false;
    if (this.hasValidCoords(loc)) {
      const lat = Number(loc.latitude);
      const lng = Number(loc.longitude);
      // Exclude outer Savar/Dhamrai/Ashulia/Keraniganj remote rural areas from MRT-6
      return lat >= 23.69 && lat <= 23.91 && lng >= 90.33 && lng <= 90.47;
    }
    return true;
  }

  private resolveEffectiveDistrictId(loc: LocationDto, fallbackDistrictId?: string): string {
    const raw = this.normalizeText(loc.district || '');
    const ignored = new Set(['', 'bangladesh', 'বাংলাদেশ', 'নতুন এলাকা', 'unknown']);

    if (raw && !ignored.has(raw)) {
      const mapped = this.mapDistrictNameToId(raw);
      if (mapped) return mapped;
    }

    // Check displayName suffix after comma (e.g. "আগ্রাবাদ, চট্টগ্রাম")
    const disp = this.normalizeText(loc.displayName || '');
    if (disp) {
      for (const d of BANGLADESH_DISTRICTS) {
        if (this.hasWholePhrase(disp, this.normalizeText(d.nameEn)) ||
            this.hasWholePhrase(disp, this.normalizeText(d.nameBn))) {
          return d.id;
        }
      }
      if (this.hasWholePhrase(disp, 'chittagong')) return 'chattogram';
      if (this.hasWholePhrase(disp, 'comilla')) return 'cumilla';
      if (this.hasWholePhrase(disp, 'jessore')) return 'jashore';
      if (this.hasWholePhrase(disp, 'bogra')) return 'bogura';
      if (this.hasWholePhrase(disp, 'barisal')) return 'barishal';
    }

    // Infer accurately from coordinates against known hubs & district centers
    if (this.hasValidCoords(loc)) {
      const lat = Number(loc.latitude);
      const lng = Number(loc.longitude);

      let nearestHubDist = 6.0;
      let nearestHubDistrictId = '';
      for (const [distId, hubs] of Object.entries(DISTRICT_HUBS)) {
        for (const h of hubs) {
          const d = this.haversineKm(lat, lng, h.latitude, h.longitude);
          if (d < nearestHubDist) {
            nearestHubDist = d;
            nearestHubDistrictId = distId;
          }
        }
      }
      if (nearestHubDistrictId) return nearestHubDistrictId;

      let bestDistKm = Infinity;
      let bestDistId = '';
      for (const d of BANGLADESH_DISTRICTS) {
        const dist = this.haversineKm(lat, lng, d.center.lat, d.center.lng);
        if (dist < bestDistKm) {
          bestDistKm = dist;
          bestDistId = d.id;
        }
      }
      if (bestDistId && bestDistKm < 65) return bestDistId;
    }

    return this.mapDistrictNameToId(this.normalizeText(fallbackDistrictId || 'dhaka')) || 'dhaka';
  }

  private mapDistrictNameToId(normName: string): string {
    if (!normName) return '';
    const aliasMap: Record<string, string> = {
      'dhaka': 'dhaka', 'dhaka metro': 'dhaka', 'ঢাকা': 'dhaka',
      'chattogram': 'chattogram', 'chittagong': 'chattogram', 'চট্টগ্রাম': 'chattogram',
      'cumilla': 'cumilla', 'comilla': 'cumilla', 'কুমিল্লা': 'cumilla',
      'bogura': 'bogura', 'bogra': 'bogura', 'বগুড়া': 'bogura',
      'barishal': 'barishal', 'barisal': 'barishal', 'বরিশাল': 'barishal',
      'jashore': 'jashore', 'jessore': 'jashore', 'যশোর': 'jashore',
      'coxs bazar': 'coxsbazar', 'coxsbazar': 'coxsbazar', "cox's bazar": 'coxsbazar', 'কক্সবাজার': 'coxsbazar',
      'sylhet': 'sylhet', 'সিলেট': 'sylhet',
      'rajshahi': 'rajshahi', 'রাজশাহী': 'rajshahi',
      'khulna': 'khulna', 'খুলনা': 'khulna',
      'rangpur': 'rangpur', 'রংপুর': 'rangpur',
      'mymensingh': 'mymensingh', 'ময়মনসিংহ': 'mymensingh',
      'gazipur': 'gazipur', 'গাজীপুর': 'gazipur',
      'narayanganj': 'narayanganj', 'নারায়ণগঞ্জ': 'narayanganj',
      'rangamati': 'rangamati', 'রাঙ্গামাটি': 'rangamati'
    };
    if (aliasMap[normName]) return aliasMap[normName];

    for (const d of BANGLADESH_DISTRICTS) {
      if (d.id === normName ||
          this.normalizeText(d.nameEn) === normName ||
          this.normalizeText(d.nameBn) === normName ||
          normName.includes(d.id) ||
          normName.includes(this.normalizeText(d.nameEn))) {
        return d.id;
      }
    }
    return '';
  }

  private getDistrictDisplayBn(distId: string, fallback: string): string {
    return BANGLADESH_DISTRICTS.find(d => d.id === distId)?.nameBn || fallback || distId;
  }

  private classifyDhakaZone(loc: LocationDto): string {
    const t = this.normalizeText(`${loc.nameBn || ''} ${loc.nameEn || ''} ${loc.thana || ''} ${loc.displayName || ''}`);

    if (['uttara', 'উত্তরা', 'airport', 'বিমানবন্দর', 'tongi', 'টঙ্গী', 'abdullahpur', 'আবদুল্লাহপুর', 'diabari', 'দিয়াবাড়ী', 'gazipur', 'গাজীপুর', 'ashkona', 'আশকোনা', 'kawla', 'কাওলা', 'dakshinkhan', 'দক্ষিণখান', 'uttarkhan', 'উত্তরখান', 'kamarpara', 'কামারপাড়া'].some(k => this.hasWholePhrase(t, k))) {
      return 'north';
    }
    if (['kuril', 'কুড়িল', 'khilkhet', 'খিলক্ষেত', 'bashundhara', 'বসুন্ধরা', 'baridhara', 'বারিধারা', 'natun bazar', 'নতুন বাজার', 'nikunja', 'নিকুঞ্জ', 'kuratoli', 'কুড়াতলী', 'norda', 'নদ্দা', 'shahjadpur', 'শাহজাদপুর'].some(k => this.hasWholePhrase(t, k))) {
      return 'north_east';
    }
    if (['mirpur', 'মিরপুর', 'pallabi', 'পল্লবী', 'kazipara', 'কাজীপাড়া', 'shewrapara', 'শেওড়াপাড়া', 'agargaon', 'আগারগাঁও', 'kalshi', 'কালশী', 'rupnagar', 'রূপনগর', 'kochukhet', 'কচুক্ষেত', 'kafrul', 'কাফরুল', 'ibrahimpur', 'ইব্রাহিমপুর', 'bhasantek', 'ভাসানটেক', 'ecb', 'ইসিবি', 'matikata', 'মাটিকাটা'].some(k => this.hasWholePhrase(t, k))) {
      return 'north_west';
    }
    if (['gabtoli', 'গাবতলী', 'technical', 'টেকনিক্যাল', 'shyamoli', 'শ্যামলী', 'kallyanpur', 'কল্যাণপুর', 'savar', 'সাভার', 'aminbazar', 'আমিনবাজার', 'hemayetpur', 'হেমায়েতপুর', 'ashulia', 'আশুলিয়া', 'nabinagar', 'নবীনগর'].some(k => this.hasWholePhrase(t, k))) {
      return 'west';
    }
    if (['mohammadpur', 'মোহাম্মদপুর', 'bosila', 'বসিলা', 'shankar', 'শংকর', 'dhanmondi', 'ধানমন্ডি', 'rayerbazar', 'রায়েরবাজার', 'hazaribagh', 'হাজারীবাগ', 'jhigatola', 'ঝিগাতলা', 'adabor', 'আদাবর', 'shekhertek', 'শেখেরটেক', 'kalabagan', 'কলাবাগান', 'sukrabad', 'শুক্রাবাদ', 'sobhanbag', 'সোবহানবাগ'].some(k => this.hasWholePhrase(t, k))) {
      return 'south_west';
    }
    if (['gulshan', 'গুলশান', 'banani', 'বনানী', 'mohakhali', 'মহাখালী', 'tejgaon', 'তেজগাঁও', 'nabisco', 'নাবিস্কো', 'satrasta', 'সাতরাস্তা', 'jahangir gate', 'জাহাঙ্গীর গেট', 'niketan', 'নিকেতন'].some(k => this.hasWholePhrase(t, k))) {
      return 'central_north';
    }
    if (['badda', 'বাড্ডা', 'rampura', 'রামপুরা', 'banasree', 'বনশ্রী', 'aftabnagar', 'আফতাবনগর', 'khilgaon', 'খিলগাঁও', 'malibagh', 'মালিবাগ', 'mogbazar', 'মগবাজার', 'mouchak', 'মৌচাক', 'basabo', 'বাসাবো', 'mugda', 'মুগদা'].some(k => this.hasWholePhrase(t, k))) {
      return 'east';
    }
    if (['farmgate', 'ফার্মগেট', 'karwan bazar', 'কারওয়ান বাজার', 'banglamotor', 'বাংলামটর', 'বাংলামোটর', 'panthapath', 'পান্থপথ', 'green road', 'গ্রিন রোড', 'bijoy sarani', 'বিজয় সরণি'].some(k => this.hasWholePhrase(t, k))) {
      return 'central';
    }
    if (['shahbagh', 'শাহবাগ', 'science lab', 'সায়েন্স ল্যাব', 'new market', 'নিউ মার্কেট', 'nilkhet', 'নীলক্ষেত', 'azimpur', 'আজিমপুর', 'dhaka university', 'ঢাকা বিশ্ববিদ্যালয়', 'tsc', 'টিএসসি', 'palashi', 'পলাশী', 'katabon', 'কাঁটাবন', 'hatirpool', 'হাতিরপুল', 'elephant road', 'এলিফ্যান্ট রোড'].some(k => this.hasWholePhrase(t, k))) {
      return 'south_central';
    }
    if (['motijheel', 'মতিঝিল', 'paltan', 'পল্টন', 'kamalapur', 'কমলাপুর', 'kakrail', 'কাকরাইল', 'shantinagar', 'শান্তিনগর', 'fakirapool', 'ফকিরাপুল', 'arambagh', 'আরামবাগ', 'dilkusha', 'দিলকুশা', 'press club', 'প্রেস ক্লাব', 'gulistan', 'গুলিস্তান'].some(k => this.hasWholePhrase(t, k))) {
      return 'south_east';
    }
    if (['jatrabari', 'যাত্রাবাড়ী', 'sayedabad', 'সায়েদাবাদ', 'postogola', 'পোস্তগোলা', 'sadarghat', 'সদরঘাট', 'wari', 'ওয়ারী', 'chawkbazar', 'চকবাজার', 'lalbagh', 'লালবাগ', 'tikatuli', 'টিকাটুলি', 'jurain', 'জুরাইন', 'shonir akhra', 'শনির আখড়া', 'signboard', 'সাইনবোর্ড', 'demra', 'ডেমরা'].some(k => this.hasWholePhrase(t, k))) {
      return 'south';
    }

    if (this.hasValidCoords(loc)) {
      const lat = Number(loc.latitude);
      const lng = Number(loc.longitude);
      if (lat > 23.84) return 'north';
      if (lat < 23.72) return 'south';
      if (lng > 90.42) return 'east';
      if (lng < 90.365) return 'south_west';
      if (lat > 23.77) return 'central_north';
      return 'central';
    }

    return 'central';
  }

  private getZoneLocalHub(zone: string): string {
    switch (zone) {
      case 'north': return 'জসীমউদ্দীন মোড় ও হাউস বিল্ডিং';
      case 'north_east': return 'কুড়িল বিশ্বরোড ও নতুন বাজার';
      case 'north_west': return 'মিরপুর ১০ গোলচত্বর';
      case 'west': return 'গাবতলী বাস টার্মিনাল';
      case 'south_west': return 'আসাদ গেট ও ধানমন্ডি ২৭';
      case 'central_north': return 'মহাখালী আমতলী';
      case 'east': return 'রামপুরা ব্রিজ মোড়';
      case 'central': return 'কারওয়ান বাজার ও বাংলামোটর';
      case 'south_central': return 'সায়েন্স ল্যাব মোড়';
      case 'south_east': return 'মতিঝিল শাপলা চত্বর';
      case 'south': return 'সদরঘাট ও যাত্রাবাড়ী মোড়';
      default: return 'প্রধান সংযোগ সড়ক মোড়';
    }
  }

  private getShortLabel(loc: LocationDto): string {
    const raw = (loc.nameBn || loc.displayName || loc.nameEn || '').trim();
    if (!raw) return 'যাত্রা স্থান';
    return raw.split(',')[0].trim();
  }

  private hasValidCoords(loc: LocationDto): boolean {
    return typeof loc.latitude === 'number' && typeof loc.longitude === 'number' &&
      !Number.isNaN(loc.latitude) && !Number.isNaN(loc.longitude) &&
      (loc.latitude !== 0 || loc.longitude !== 0);
  }

  private haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  private hasWholePhrase(haystack: string, needle: string): boolean {
    if (!haystack || !needle) return false;
    return (` ${haystack} `).includes(` ${needle} `);
  }

  private toBengaliDigits(input: string | number): string {
    const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(input).replace(/[0-9]/g, (digit) => bengaliDigits[parseInt(digit, 10)]);
  }

  private normalizeText(text: string): string {
    let s = (text || '').normalize('NFC').toLowerCase();
    // Standardize common English & Bengali spelling variations
    s = s
      .replace(/আসাদগেট/g, 'আসাদ গেট')
      .replace(/বাংলামোটর/g, 'বাংলামটর')
      .replace(/কারওয়ান/g, 'কারওয়ান')
      .replace(/শেওড়াপাড়া/g, 'শেওড়াপাড়া')
      .replace(/কাজীপাড়া/g, 'কাজীপাড়া')
      .replace(/দিয়াবাড়ী/g, 'দিয়াবাড়ী')
      .replace(/যাত্রাবাড়ী/g, 'যাত্রাবাড়ী')
      .replace(/সায়েদাবাদ/g, 'সায়েদাবাদ')
      .replace(/সায়েন্স/g, 'সায়েন্স')
      .replace(/জসীমউদ্দীন/g, 'জসীমউদ্দীন')
      .replace(/মগবাজার/g, 'মগবাজার')
      .replace(/moghbazar/g, 'mogbazar')
      .replace(/notun bazar/g, 'natun bazar')
      .replace(/kalyanpur/g, 'kallyanpur')
      .replace(/kawran bazar/g, 'karwan bazar')
      .replace(/bonosree/g, 'banasree')
      .replace(/bijoy shoroni/g, 'bijoy sarani')
      .replace(/shahbag\b/g, 'shahbagh');

    return s
      .replace(/[-_,/():|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
}
