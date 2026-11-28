export type BestTransitChoice = 'rickshaw' | 'metro' | 'bus' | 'transfer' | 'coach';

export interface TransitGuide {
  isShortDistance: boolean;
  shortDistanceAdvice?: string;

  hasMetroOption: boolean;
  metroBoardingStation?: string;
  metroAlightingStation?: string;
  metroDurationMinutes?: number;
  metroFare?: number;

  hasDirectBus: boolean;
  directBuses: string[];
  nearestBoardingStop?: string;
  nearestAlightingStop?: string;

  isInterDistrict: boolean;
  departureTerminal?: string;
  interDistrictCoaches: string[];
  destinationDistrict?: string;

  hasTransferOption: boolean;
  transferHub?: string;
  firstLegBus?: string;
  secondLegBus?: string;
  transferInstructionLeg1Bn?: string;
  transferInstructionLeg2Bn?: string;

  bestChoice?: BestTransitChoice;
  summaryRecommendation: string;
}

export interface MetroStation {
  id: string;
  nameBn: string;
  nameEn: string;
  order: number;
  latitude: number;
  longitude: number;
  aliases: string[];
}

export interface BusRouteInfo {
  nameBn: string;
  nameEn: string;
  stops: string[]; // List of stop names (lowercased or normalized)
  stopsBn: string[];
}

export interface StopCoordinate {
  lat: number;
  lng: number;
  labelBn: string;
}
