export interface CoupleData {
  avatars: {
    him: string;
    her: string;
  };
  startDate: string;
  names: {
    him: string;
    her: string;
  };
  title: string;
  subtitle: string;
}

export const coupleData: CoupleData = {
  avatars: {
    him: "../photos/cover/him.jpg",
    her: "../photos/cover/her.jpg"
  },
  startDate: "2023-05-20T13:14:00",
  names: {
    him: "梓川咲太",
    her: "樱岛麻衣"
  },
  title: "我们的爱情故事",
  subtitle: "从 2023.05.20 开始，每一天都是新的篇章。"
};
