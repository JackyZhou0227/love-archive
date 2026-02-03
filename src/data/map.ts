export interface MapLocation {
  id: number;
  name: string;
  lat: number;
  lng: number;
  date: string;
  photo: string;
  description: string;
}

export const mapLocations: MapLocation[] = [
  {
    id: 1,
    name: "第一次约会的地方",
    lat: 31.2304,
    lng: 121.4737,
    date: "2023-05-20",
    photo: "../photos/timeline/first-date.jpg",
    description: "这里是我们故事开始的地方，樱花树下的告白。"
  },
  {
    id: 2,
    name: "上海外滩",
    lat: 31.2397,
    lng: 121.4998,
    date: "2023-07-15",
    photo: "../photos/map/shanghai.jpg",
    description: "第一次一起看夜景，东方明珠下的约定。"
  },
  {
    id: 3,
    name: "杭州西湖",
    lat: 30.2489,
    lng: 120.1453,
    date: "2023-09-20",
    photo: "../photos/map/hangzhou.jpg",
    description: "断桥残雪，雷峰夕照，一起走过白堤。"
  },
  {
    id: 4,
    name: "厦门鼓浪屿",
    lat: 24.4485,
    lng: 118.0823,
    date: "2024-01-10",
    photo: "../photos/map/xiamen.jpg",
    description: "海边的日落，沙滩上的脚印，都是我们的回忆。"
  }
];
