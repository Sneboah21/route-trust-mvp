export type RouteOption = {
  id: string;
  label: string;
  etaMinutes: number;
  distanceKm: number;
  hasToll: boolean;
  summary?: string;
};