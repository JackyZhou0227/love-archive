export interface DiaryPhoto {
  id: number;
  src: string;
  date: string;
  caption: string;
  location?: string;
  tags: string[];
}

export const diaryPhotos: DiaryPhoto[] = [
  {
    id: 1,
    src: "../photos/diary/beach-sunset.jpg",
    date: "2023-08-15",
    caption: "海边的日落，和你一起看的风景最美",
    location: "厦门",
    tags: ["旅行", "大海", "日落"]
  },
  {
    id: 2,
    src: "../photos/diary/cooking.jpg",
    date: "2023-09-05",
    caption: "一起做的晚餐，虽然有点糊但很甜",
    location: "家",
    tags: ["日常", "美食"]
  },
  {
    id: 3,
    src: "../photos/diary/pet.jpg",
    date: "2023-10-20",
    caption: "我们的小猫咪，取名叫汤圆",
    location: "家",
    tags: ["宠物", "温馨"]
  },
  {
    id: 4,
    src: "../photos/diary/coffee.jpg",
    date: "2023-11-11",
    caption: "周末的咖啡时光，只想和你虚度光阴",
    location: "咖啡馆",
    tags: ["约会", "咖啡"]
  },
  {
    id: 5,
    src: "../photos/diary/picnic.jpg",
    date: "2024-03-15",
    caption: "春天的野餐，樱花树下只有我们",
    location: "公园",
    tags: ["旅行", "春天"]
  },
  {
    id: 6,
    src: "../photos/diary/shopping.jpg",
    date: "2024-04-20",
    caption: "陪你逛街，看你开心的样子我也开心",
    location: "商场",
    tags: ["日常", "购物"]
  }
];
