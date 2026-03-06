import { getRandomInt, roundTo } from './funcforall';
const images: string[] = [
  '/img/ng+ts.png',
  '/img/some.jpg',
  '/img/smarts/op.jpg',
  '/img/smarts/oppo.jpg',
  '/img/smarts/realme.jpg',
];
export interface SSD {
  id: number;
  price: number;
  name: string;
  volume: number;
  tysis: string;
  tcon: string;
  avatar: string;
}
export interface food {
  id: number;
  name: string;
  belki: number;
  jiri: number;
  ugliv: number;
  kkal: number;
  avatar:string;
}
let randominitarr: Array<number> = [0, 0, 1];
const foodList:Array<food> = [
  { id: 1, name: 'Бургер Классический', belki: 25, jiri: 20, ugliv: 35, kkal: 420 ,avatar:""},
  { id: 2, name: 'Картофель Фри', belki: 4, jiri: 15, ugliv: 40, kkal: 330,avatar:"" },
  { id: 3, name: 'Пицца Пепперони', belki: 12, jiri: 18, ugliv: 30, kkal: 280,avatar:"" },
  { id: 4, name: 'Цезарь с курицей', belki: 20, jiri: 12, ugliv: 8, kkal: 220 ,avatar:""},
  { id: 5, name: 'Суши Филадельфия', belki: 10, jiri: 8, ugliv: 25, kkal: 180,avatar:"" },
  { id: 6, name: 'Паста Карбонара', belki: 15, jiri: 22, ugliv: 45, kkal: 450,avatar:"" },
  { id: 7, name: 'Стейк Рибай', belki: 28, jiri: 25, ugliv: 0, kkal: 350,avatar:""},
  { id: 8, name: 'Салат Греческий', belki: 5, jiri: 10, ugliv: 8, kkal: 150 ,avatar:""},
  { id: 9, name: 'Том Ям с креветками', belki: 12, jiri: 8, ugliv: 10, kkal: 180,avatar:"" },
  { id: 10, name: 'Тирамису', belki: 6, jiri: 18, ugliv: 35, kkal: 280,avatar:"" }
];
const foodImages: Array<string> = [
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",  // Бургер
  "https://images.unsplash.com/photo-1630384060421-a4323ce5663e?w=400",  // Картофель Фри
  "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400",  // Пицца
  "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400",  // Цезарь
  "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400",  // Суши
  "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400",  // Паста
  "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400",  // Стейк
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400",  // Салат
  "https://images.unsplash.com/photo-1547645295-d26c6912ab68?w=400",  // Том Ям
  "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400"   // Тирамису
];
const arrname: Array<string> = [
  'Бургер Классический',
  'Картофель Фри',
  'Пицца Пепперони',
  'Цезарь с курицей',
  'Суши Филадельфия',
  'Паста Карбонара',
  'Стейк Рибай',
  'Салат Греческий',
  'Том Ям с креветками',
  'Тирамису',
];
let lengthg = roundTo(getRandomInt(1, 5));
let arrrayfood: Array<food> = Array.from({ length: lengthg }).map((_, index) => {
  if (randominitarr[roundTo(getRandomInt(0, 2))]==1) {
    return foodList[roundTo(getRandomInt(0, 9))];
  }else{
  let a: food = {
    id: index,
    name: arrname[roundTo(getRandomInt(0, 9))],
    belki: roundTo(getRandomInt(0, 100),1),
    jiri:roundTo(getRandomInt(0, 100),1),
    ugliv: roundTo(getRandomInt(0, 100),1),
    kkal: roundTo(getRandomInt(50, 1000)),
    avatar:foodImages[ roundTo(getRandomInt(0,9))]
  };

  return a;}
});
export { images,arrrayfood, };
