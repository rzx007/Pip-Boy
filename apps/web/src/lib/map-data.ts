export type LocationType = "city" | "town" | "landmark" | "danger";

export type Difficulty = "easy" | "medium" | "hard";

export interface Location {
  id: string;
  name: string;
  nameCN: string;
  type: LocationType;
  coordinates: { x: number; y: number };
  description?: string;
  isTarget?: boolean;
}

export interface Route {
  id: string;
  name: string;
  from: string;
  to: string;
  waypoints: { x: number; y: number }[];
  distance: number;
  estimatedTime: number;
  difficulty: Difficulty;
}

export const LOCATIONS: Location[] = [
  {
    id: "goodsprings",
    name: "Goodsprings",
    nameCN: "好泉镇",
    type: "town",
    coordinates: { x: 25, y: 70 },
    description: "宁静的边境小镇，有许多友善的定居者",
  },
  {
    id: "primm",
    name: "Primm",
    nameCN: "普利姆镇",
    type: "town",
    coordinates: { x: 35, y: 50 },
    description: "拥有著名的维加斯赌场的小镇",
  },
  {
    id: "novac",
    name: "Novac",
    nameCN: "诺瓦克",
    type: "town",
    coordinates: { x: 55, y: 35 },
    description: "标志性的火箭 motel 小镇，可以远眺胡佛大坝",
  },
  {
    id: "boulder-city",
    name: "Boulder City",
    nameCN: "博尔德城",
    type: "town",
    coordinates: { x: 45, y: 45 },
    description: "位于胡佛大坝附近的小镇",
  },
  {
    id: "hoover-dam",
    name: "Hoover Dam",
    nameCN: "胡佛大坝",
    type: "landmark",
    coordinates: { x: 48, y: 42 },
    description: "NCR 与军团的战略要地，控制着电力",
  },
  {
    id: "freeside",
    name: "Freeside",
    nameCN: "自由区",
    type: "town",
    coordinates: { x: 65, y: 40 },
    description: "新维加斯外的贫民区，充满了机遇与危险",
  },
  {
    id: "new-vegas",
    name: "New Vegas",
    nameCN: "新维加斯",
    type: "city",
    coordinates: { x: 72, y: 38 },
    description: "战后废土的璀璨明珠，Mr.House 的领地",
    isTarget: true,
  },
  {
    id: "caesar-camp",
    name: "Caesar's Camp",
    nameCN: "凯撒营地",
    type: "danger",
    coordinates: { x: 80, y: 60 },
    description: "凯撒军团的据点，危险地带",
  },
];

export const ROUTES: Route[] = [
  {
    id: "route-1",
    name: "路线 A: 南线公路",
    from: "goodsprings",
    to: "new-vegas",
    waypoints: [
      { x: 25, y: 70 },
      { x: 35, y: 50 },
      { x: 45, y: 45 },
      { x: 72, y: 38 },
    ],
    distance: 85,
    estimatedTime: 4.5,
    difficulty: "easy",
  },
  {
    id: "route-2",
    name: "路线 B: 东线捷径",
    from: "goodsprings",
    to: "new-vegas",
    waypoints: [
      { x: 25, y: 70 },
      { x: 55, y: 35 },
      { x: 65, y: 40 },
      { x: 72, y: 38 },
    ],
    distance: 78,
    estimatedTime: 3.8,
    difficulty: "medium",
  },
  {
    id: "route-3",
    name: "路线 C: 危险捷径",
    from: "goodsprings",
    to: "new-vegas",
    waypoints: [
      { x: 25, y: 70 },
      { x: 40, y: 55 },
      { x: 80, y: 60 },
      { x: 72, y: 38 },
    ],
    distance: 70,
    estimatedTime: 3.2,
    difficulty: "hard",
  },
];

export function getLocationById(id: string): Location | undefined {
  return LOCATIONS.find((loc) => loc.id === id);
}

export function getRouteById(id: string): Route | undefined {
  return ROUTES.find((route) => route.id === id);
}

export function getRouteColor(difficulty: Difficulty): string {
  switch (difficulty) {
    case "easy":
      return "#18FF62";
    case "medium":
      return "#FFB642";
    case "hard":
      return "#FF4136";
    default:
      return "#18FF62";
  }
}

export function getLocationColor(type: LocationType): string {
  switch (type) {
    case "city":
      return "#18FF62";
    case "town":
      return "#10A83E";
    case "landmark":
      return "#FFB642";
    case "danger":
      return "#FF4136";
    default:
      return "#18FF62";
  }
}