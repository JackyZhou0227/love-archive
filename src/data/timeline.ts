export interface TimelineEvent {
  id: number;
  date: string;
  title: string;
  description: string;
  photos: string[];
  location?: string;
  icon: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    date: "2023-05-20",
    title: "我们在一起了",
    description: "在那个阳光明媚的下午，樱花飘落的校园操场上，你答应了我的告白。从那一刻起，我的世界因你而完整。",
    photos: [
      "../photos/timeline/first-date.jpg"
    ],
    location: "学校操场",
    icon: "heart"
  },
  {
    id: 2,
    date: "2023-06-15",
    title: "第一次看电影",
    description: "看的是一部爱情片，但我只记得你靠在我肩上的温度，和那颗紧张到快要跳出来的心。",
    photos: [
      "../photos/timeline/movie-night.jpg"
    ],
    location: "万达影城",
    icon: "film"
  },
  {
    id: 3,
    date: "2023-08-10",
    title: "北京之旅",
    description: "我们的第一次旅行，一起走过故宫的红墙，爬上了长城，在胡同里寻找最地道的北京小吃。",
    photos: [
      "../photos/timeline/trip-beijing.jpg"
    ],
    location: "北京",
    icon: "plane"
  },
  {
    id: 4,
    date: "2024-05-20",
    title: "一周年纪念日",
    description: "365天的陪伴，感谢有你。烛光晚餐、玫瑰花瓣，还有你许下的愿望，都是我珍藏的记忆。",
    photos: [
      "../photos/timeline/anniversary.jpg"
    ],
    location: "西餐厅",
    icon: "cake"
  }
];
