export type TEvent = {
  id: string;
  name: string;
  description: string;
  cover: string;
  date: Date;
  state: "new" | "popular";
  price: number;
  currency: string;
  fav: boolean;
  forThisUser: boolean;
};
