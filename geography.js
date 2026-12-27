import {life, interact, preview, pedestrian} from './life.js';
import {street} from "./troupe.js";
import {populate,resident,residentStep,inspectResident,labels} from './neighbors.js';
let watching=-1;
import {air,cameraMove,frameSubject} from './breeze.js';
import {K as SoftCamera} from './assets/three-B0k_xZFU.js';import {draw,traveller} from './sun.js';
import {vintage as kt,doors as jt} from './city/street/tram.js';
import {local,withLocals} from './city/street/locals.js?v=9';
import {evening as facadeNight} from './city/environment/illuminations.js';
import {Weather,groundWeather} from './city/environment/weather.js';
import {openHallPassage} from './city/hall-gate.js';
import {openBerricaPassage} from './city/berry-tunnel.js';
import {Promenade} from './city/street/promenade.js';
import {square as theatreSquare} from './city/lenin-square.js';
import {presets} from './city/environment/lighting.js';
import {CitySky} from './city/environment/sky.js';
import {grass} from './city/environment/textures.js';
import {spruce,hedge,addTrees} from './city/environment/trees.js';
import {streetFurniture as Xe} from './city/street/furniture.js';
import {
  loadMiraPavement,
  installMiraPilot,
  installMiraAvenue,
  updateMiraAvenue,
  addAvenuePhysics,
  getMiraPilotLight,
  fitMiraPilotShadow,
  avenueOwnsFacade,
} from "./city/bridge.js";
import "./assets/modulepreload-polyfill-P2Xu9kJm.js";
import {
  $ as e,
  A as t,
  B as n,
  C as r,
  D as i,
  E as a,
  F as o,
  G as s,
  H as c,
  I as l,
  J as u,
  K as d,
  L as f,
  M as p,
  N as m,
  O as h,
  P as g,
  Q as _,
  R as v,
  S as ee,
  T as y,
  U as te,
  V as ne,
  W as b,
  X as re,
  Y as ie,
  Z as x,
  _ as S,
  a as C,
  at as w,
  b as ae,
  c as oe,
  ct as se,
  d as T,
  dt as E,
  et as ce,
  f as le,
  ft as ue,
  g as de,
  h as fe,
  ht as pe,
  i as me,
  it as he,
  j as ge,
  k as _e,
  l as ve,
  lt as D,
  m as O,
  mt as ye,
  n as be,
  nt as xe,
  o as Se,
  ot as k,
  p as Ce,
  pt as A,
  q as j,
  r as we,
  rt as Te,
  s as Ee,
  st as De,
  t as Oe,
  tt as ke,
  u as M,
  ut as Ae,
  v as je,
  w as N,
  x as P,
  y as Me,
  z as F,
} from "./assets/three-B0k_xZFU.js";
import { t as I } from "./assets/physics-BR_-CEU_.js";
var L = `«Свод памятников истории и культуры Осетии-Алании», т. 1, 2021`,
  Ne = [
    {
      id: `history:mira2`,
      modelId: `history`,
      kind: `poi`,
      title: `Здание военного училища`,
      address: `Проспект Мира, 2`,
      position: new A(10, 1.66, -110),
      radius: 9,
      description: `Здание военного училища возвели в 1936–1937 годах. Вместе с соседним Домом Советов оно сформировало ансамбль площади Свободы. Ранее на этом участке находились постройки ведомства путей сообщения.`,
      sourceUrl: `https://www.openstreetmap.org/way/123558297`,
      attribution: `${L}, с. 386–387.`,
    },
    {
      id: `history:mira4`,
      modelId: `history`,
      kind: `poi`,
      title: `Дом С. М. Киракозова`,
      address: `Проспект Мира, 4 / Бутырина, 1`,
      position: new A(-4, 1.66, -213),
      radius: 9,
      description: `По данным свода, дом купца Сергея Киракозова построен во второй половине XIX века. Здесь размещались окружной суд и другие учреждения; в 1888 году в здании открылась выставка работ Коста Хетагурова и А. Г. Бабича. Положение отметки приблизительное: адрес контура на игровой карте отличается от адреса в книге.`,
      sourceUrl: `https://www.openstreetmap.org/relation/19235943`,
      attribution: `${L}, с. 40.`,
    },
    {
      id: `history:mira10`,
      modelId: `history`,
      kind: `poi`,
      title: `Бывшая гостиница «Париж»`,
      address: `Проспект Мира, 10`,
      position: new A(-25, 1.66, -400),
      radius: 9,
      description: `На углу проспекта и нынешней улицы Горького в 1880-х годах построили двухэтажный корпус. В нём работала гостиница «Франция», позднее — «Париж». В 1909 году к гостинице добавили трёхэтажный корпус.`,
      sourceUrl: `https://www.openstreetmap.org/way/937839461`,
      attribution: `${L}, с. 254–255; «Аудиогид», раздел об институте им. В. И. Абаева, по материалам Ф. Киреева и М. Плиевой. В аудиогиде пристройка датирована 1914 годом.`,
    },
    {
      id: `history:mira11`,
      modelId: `history`,
      kind: `poi`,
      title: `Особняк Ходякова`,
      address: `Проспект Мира, 11`,
      position: new A(-47, 1.66, -310),
      radius: 9,
      description: `Особняк предпринимателя Якова Ходякова построен в 1908 году. В его облике заметны черты модерна: декоративные металлические детали, керамические вставки и растительные мотивы балконных ограждений. В 1966 году в бывшем особняке разместился краеведческий музей.`,
      sourceUrl: `https://www.openstreetmap.org/way/142886679`,
      attribution: `${L}, с. 257; «Аудиогид», раздел «Национальный музей РСО-Алания», по материалам Ф. Киреева и М. Плиевой.`,
    },
    {
      id: `history:mira12`,
      modelId: `history`,
      kind: `poi`,
      title: `Дом Б. Г. Оганова`,
      address: `Проспект Мира, 12`,
      position: new A(-30, 1.66, -464),
      radius: 8,
      description: `Дом Богдана Оганова построен в 1903 году по проекту архитектора И. В. Рябикина. На первом этаже работали торговые помещения, а с 1956 года в здании находится художественный музей имени Махарбека Туганова. Отметка уточнена по карте музея; границы игровой модели остаются приблизительными.`,
      sourceUrl: `https://www.openstreetmap.org/way/331659703`,
      attribution: `${L}, с. 262–263; «Аудиогид», раздел «Художественный музей имени Махарбека Туганова», по материалам Ф. Киреева и М. Плиевой.`,
    },
    {
      id: `history:mira15`,
      modelId: `history`,
      kind: `poi`,
      title: `Дом Общества взаимного кредита`,
      address: `Проспект Мира, 15`,
      position: new A(-60, 1.66, -386),
      radius: 9,
      description: `Здание Общества взаимного кредита построено по проекту П. П. Шмидта в 1909–1910 годах. Общество занимало второй этаж, а первый сдавался под магазины и типографию. В оформлении дома использованы детали модерна.`,
      sourceUrl: `https://www.openstreetmap.org/way/142886978`,
      attribution: `${L}, с. 266; «Аудиогид», раздел «Здание Совета ветеранов РСО-Алания», по материалам Ф. Киреева и М. Плиевой.`,
    },
    {
      id: `history:mira17`,
      modelId: `history`,
      kind: `poi`,
      title: `Дом и фотоателье Г. Г. Квитона`,
      address: `Проспект Мира, 17`,
      position: new A(-60, 1.66, -415),
      radius: 8,
      description: `В доме между «Империалом» и зданием Общества взаимного кредита работала аптека. В 1916 году его купил фотограф Григорий Квитон: на втором этаже находились его фотостудия и квартира. Отметка уточнена по адресной точке и положению аптеки; граница модели приблизительная.`,
      sourceUrl: `https://www.openstreetmap.org/node/2895184563`,
      attribution: `${L}, с. 270–271.`,
    },
    {
      id: `history:mira19`,
      modelId: `history`,
      kind: `poi`,
      title: `Гостиница «Империал»`,
      address: `Проспект Мира, 19`,
      position: new A(-63, 1.66, -437),
      radius: 8,
      description: `Здание гостиницы построено в 1899 году. В начале XX века при ней были ресторан, сад и бильярд; позднее гостиница носила названия «Палас», «Кавказ» и «Интурист».`,
      sourceUrl: `https://www.openstreetmap.org/way/331659798`,
      attribution: `${L}, с. 272; «Аудиогид», раздел «Отель „Империал“», по материалам Ф. Киреева и М. Плиевой.`,
    },
    {
      id: `history:mira23`,
      modelId: `history`,
      kind: `poi`,
      title: `Синематограф «Пате»`,
      address: `Проспект Мира, 23`,
      position: new A(-65, 1.66, -495),
      radius: 9,
      description: `Кинематограф «Пате» открылся в 1908 году в доме Александры Аксёновой. В 1911 году его расширили, а позднее здесь показывали не только фильмы, но и театральные, музыкальные и цирковые представления. В советское время кинотеатр получил имя «Комсомолец».`,
      sourceUrl: `https://www.openstreetmap.org/way/285879860`,
      attribution: `${L}, с. 275; «Аудиогид», раздел «Культурный центр», по материалам Ф. Киреева и М. Плиевой.`,
    },
    {
      id: `history:mira24`,
      modelId: `history`,
      kind: `poi`,
      title: `Бывшая гостиница «Европа»`,
      address: `Проспект Мира, 24 / Куйбышева, 2`,
      position: new A(-49, 1.66, -616),
      radius: 8,
      description: `Угловое здание построено в 1882 году купцом Егором Зипаловым. Здесь размещалась гостиница «Европа», а также магазины. В 1882 году в гостинице останавливался топограф и альпинист Андрей Пастухов.`,
      sourceUrl: `https://www.openstreetmap.org/way/285879858`,
      attribution: `${L}, с. 279.`,
    },
    {
      id: `history:mira26`,
      modelId: `history`,
      kind: `poi`,
      title: `Дом купца И. Н. Уланова`,
      address: `Проспект Мира, 26`,
      position: new A(-52, 1.66, -655),
      radius: 8,
      description: `Дом купца и городского гласного Ивана Уланова относится, по оценке авторов свода, к концу XIX века. Позже владельцами стали Риза Асанов и Аликпер Нагиев: наверху сдавались квартиры, внизу находились магазины.`,
      sourceUrl: `https://www.openstreetmap.org/way/269615186`,
      attribution: `${L}, с. 281.`,
    },
    {
      id: `history:mira31-35`,
      modelId: `history`,
      kind: `poi`,
      title: `Дома Колесникова, Тушмаловых и Туганова`,
      address: `Проспект Мира, 31, 33 и 35`,
      position: new A(-94, 1.66, -715),
      radius: 9,
      description: `Свод описывает здесь группу торгово-жилых домов. Дом № 31 принадлежал И. Колесникову, № 33 — братьям Тушмаловым. Угловой дом № 35 построен в 1895 году. Разделение отдельных фасадов на игровой карте приблизительное.`,
      sourceUrl: `https://www.openstreetmap.org/way/323444825`,
      attribution: `${L}, с. 283–285.`,
    },
    {
      id: `history:mira36`,
      modelId: `history`,
      kind: `poi`,
      title: `Дом авиатора А. А. Кацияна`,
      address: `Проспект Мира, 36`,
      position: new A(-71, 1.66, -779),
      radius: 8,
      description: `Двухэтажный дом построен в 1892 году. Здесь жила семья художника и авиатора Артура Кацияна. В школьные годы он участвовал в постановках Евгения Вахтангова, а позже учился лётному делу в Мюнхене. В игре дом и соседний особняк Андреева показаны отдельно; граница их контуров оценочная.`,
      sourceUrl: `https://www.openstreetmap.org/way/943235071`,
      attribution: `${L}, с. 291–292.`,
    },
    {
      id: `history:mira40`,
      modelId: `history`,
      kind: `poi`,
      title: `Дом с магазинами А. А. Гаджиева`,
      address: `Проспект Мира, 40 / Джанаева, 18`,
      position: new A(-78, 1.66, -832),
      radius: 8,
      description: `Дом построен в начале XX века для Абаса Гаджиева; по данным БТИ, приведённым в своде, — в 1905 году. На первом этаже работали магазины, а в 1907 году в одном из корпусов, вероятно, открылся электротеатр «Модерн».`,
      sourceUrl: `https://www.openstreetmap.org/way/323444824`,
      attribution: `${L}, с. 296.`,
    },
    {
      id: `history:mira42`,
      modelId: `history`,
      kind: `poi`,
      title: `Доходный дом С. М. Киракозова`,
      address: `Проспект Мира, 42 / Джанаева, 19`,
      position: new A(-83.5, 1.66, -888),
      radius: 8,
      description: `Доходный дом Сергея Киракозова на углу проспекта и улицы Джанаева — памятник архитектуры. По сообщению издания «ОСнова», его построили в 1885 году. На фасаде выделяются два высоких завершения с круглыми декоративными элементами.`,
      sourceUrl: `https://www.openstreetmap.org/way/378185716`,
      attribution: `Комитет по охране объектов культурного наследия РСО — Алания; «ОСнова», 22 декабря 2023 года.`,
      referenceLinks: [
        {
          title: `Документ комитета`,
          url: `https://okn.alania.gov.ru/pages/1936`,
        },
        { title: `Статья о здании`, url: `https://osnova.news/n/23200/` },
      ],
    },
    {
      id: `history:mira44`,
      modelId: `history`,
      kind: `poi`,
      title: `Дом Марандовых`,
      address: `Проспект Мира, 44 / Маяковского, 22`,
      position: new A(-87, 1.66, -910),
      radius: 8,
      description: `Дом Марандовых — историческое здание на углу проспекта и улицы Маяковского. В акте государственного комитета по охране наследия постройка датирована 1890 годом.`,
      sourceUrl: `https://www.openstreetmap.org/way/269617706`,
      attribution: `Комитет по охране объектов культурного наследия РСО — Алания, акт государственной историко-культурной экспертизы, 2026 год.`,
      referenceLinks: [
        {
          title: `Акт экспертизы`,
          url: `https://okn.alania.gov.ru/sites/okn/files/media/drafts/files/2026-03/1.%20%D0%90%D0%BA%D1%82%20%D0%93%D0%98%D0%9A%D0%AD%20%D0%94%D0%9C%201_compressed.pdf`,
        },
      ],
    },
    {
      id: `history:mira54`,
      modelId: `history`,
      kind: `poi`,
      title: `Главное здание «Гранд-Отеля»`,
      address: `Проспект Мира, 54 / Кирова, 38`,
      position: new A(-110, 1.66, -1092),
      radius: 8,
      description: `На этом углу находилось главное здание «Гранд-Отеля»: первый этаж занимали гостиничная администрация и ресторан, второй — номера. Источники расходятся в дате открытия: свод называет 1879 год, аудиогид — 1891-й.`,
      sourceUrl: `https://www.openstreetmap.org/relation/4851706`,
      attribution: `${L}, с. 300–301; «Аудиогид», раздел «Бывший „Гранд-Отель“», по материалам Ф. Киреева и М. Плиевой.`,
    },
    {
      id: `history:mira55`,
      modelId: `history`,
      kind: `poi`,
      title: `Корпус «Гранд-Отеля»`,
      address: `Проспект Мира, 55 / Кирова, 36`,
      position: new A(-135, 1.66, -1084),
      radius: 8,
      description: `Второй корпус «Гранд-Отеля» находился напротив главного, по другую сторону проспекта. Согласно аудиогиду, гостиничное отделение здесь открыли в 1910 году. Оба корпуса описаны вместе в своде памятников.`,
      sourceUrl: `https://www.openstreetmap.org/way/202259074`,
      attribution: `${L}, с. 300–302; «Аудиогид», раздел «Бывший „Гранд-Отель“», по материалам Ф. Киреева и М. Плиевой.`,
    },
    {
      id: `history:theatre`,
      modelId: `history`,
      kind: `poi`,
      title: `Русский театр имени Евгения Вахтангова`,
      address: `Площадь Ленина, 3`,
      position: new A(-130, 1.66, -614),
      radius: 9,
      description: `Строительство театра началось в 1869 году. Он открылся 15 апреля 1871 года постановкой «Маскарада» М. Ю. Лермонтова. В дальнейшем здание перестраивали, а в 1996 году театр получил имя Евгения Вахтангова и звание академического.`,
      sourceUrl: `https://www.openstreetmap.org/way/165503117`,
      attribution: `«Аудиогид», раздел «Русский драматический театр им. Е. Вахтангова», по материалам Ф. Киреева и М. Плиевой.`,
    },
    {
      id: `history:mira34`,
      modelId: `history`,
      kind: `poi`,
      title: `Особняк В. Х. Андреева`,
      address: `Проспект Мира, 34`,
      position: new A(-67, 1.66, -753),
      radius: 9,
      description: `Особняк купца Василия Андреева построен в 1883 году. Это двухэтажное здание со световым ярусом в центральной части фасада. Его украшает кирпичный и лепной декор.`,
      sourceUrl: `https://www.openstreetmap.org/way/943235071`,
      attribution: `${L}, с. 288–291.`,
    },
    {
      id: `history:mira38`,
      modelId: `history`,
      kind: `poi`,
      title: `Торговый комплекс «Киракозов — Оганов»`,
      address: `Проспект Мира, 38`,
      position: new A(-74, 1.66, -802),
      radius: 9,
      description: `В начале XX века здесь располагался комплекс торговой фирмы «Киракозов — Оганов». Здание магазина на проспекте построили в 1910 году по проекту архитектора П. П. Шмидта; за ним находились склады и дворы.`,
      sourceUrl: `https://www.openstreetmap.org/way/378201408`,
      attribution: `${L}, с. 294–295.`,
    },
    {
      id: `history:mira53`,
      modelId: `history`,
      kind: `poi`,
      title: `Кинематограф «Гигант»`,
      address: `Проспект Мира, 53`,
      position: new A(-134, 1.66, -1050),
      radius: 9,
      description: `Здание кинематографа «Гигант» построили в 1913 году. Его зрительный зал находился за главным зданием; войти можно было со стороны проспекта, а выйти — на нынешнюю улицу Миллера.`,
      sourceUrl: `https://www.openstreetmap.org/way/331713886`,
      attribution: `${L}, с. 298–299; «Аудиогид», раздел «Концертный зал оркестра имени Булата Газданова», по материалам Ф. Киреева и М. Плиевой.`,
    },
  ];
function Pe(e) {
  return e.map((e) =>
    e.id === `alexandrovsky:poi:architecture`
      ? {
          ...e,
          description:
            e.description +
            `

Первоначально здесь был универмаг, открывшийся в 1939 году; позднее в здании работал магазин «Детский мир». Гостиница «Александровский» открылась в 2012 году после перестройки.`,
          attribution: `«Аудиогид», раздел «Отель „Александровский“», по материалам Феликса Киреева и Марины Плиевой.`,
        }
      : e,
  );
}
var Fe = [
    {
      osmId: `way/323443617`,
      label: `Мира, 37`,
      height: 9,
      wallColor: `#d0b59b`,
      references: [`DSC02643`, `DSC02645`, `DSC02647`],
      faces: [
        {
          design: `mira-37`,
          front: [
            [-105.435, -758.379],
            [-110.17, -804.705],
          ],
        },
        {
          design: `mira-37-corner`,
          front: [
            [-111.442, -757.549],
            [-105.435, -758.379],
          ],
        },
      ],
    },
    {
      osmId: `way/323443252`,
      label: `Мира, 39`,
      height: 10.1,
      wallColor: `#d0bd96`,
      references: [`DSC02650`, `DSC02651`, `DSC02653`],
      faces: [
        {
          design: `mira-39`,
          front: [
            [-110.17, -804.705],
            [-117.186, -849.865],
          ],
        },
      ],
    },
    {
      osmId: `way/323444830`,
      label: `Мира, 41/17`,
      height: 4.62,
      wallColor: `#9a5844`,
      references: [`DSC02657`, `DSC02658`],
      faces: [
        {
          design: `mira-41`,
          front: [
            [-116.909, -873.194],
            [-119.997, -892.98],
          ],
        },
        {
          design: `mira-41-corner`,
          front: [
            [-119.386, -870.617],
            [-116.909, -873.194],
          ],
        },
      ],
    },
    {
      osmId: `way/386485886`,
      label: `Мира, 43`,
      height: 9,
      wallColor: `#a05c48`,
      references: [`DSC02660`, `DSC02661`],
      faces: [
        {
          design: `mira-43`,
          front: [
            [-120.054, -893.136],
            [-124.373, -915.643],
          ],
        },
      ],
    },
    {
      osmId: `way/331712070`,
      label: `Мира, 45`,
      height: 8.6,
      wallColor: `#c3c4b7`,
      references: [`DSC02671`, `DSC02672`, `DSC02673`],
      faces: [
        {
          design: `mira-45`,
          front: [
            [-125.611, -930.83],
            [-128.048, -947.705],
          ],
        },
        {
          design: `mira-45-corner`,
          front: [
            [-129.442, -927.564],
            [-125.611, -930.83],
          ],
        },
      ],
    },
    {
      osmId: `way/329527257`,
      label: `Мира, 47`,
      height: 9.1,
      wallColor: `#c99d8d`,
      references: [`DSC02674`],
      faces: [
        {
          design: `mira-47`,
          front: [
            [-128.048, -947.705],
            [-130.932, -970.946],
          ],
        },
      ],
    },
    {
      osmId: `way/202260343`,
      label: `Дом моды`,
      height: 16,
      wallColor: `#b8a585`,
      references: [`DSC02465`, `DSC02466`, `DSC02468`],
      faces: [
        {
          design: `mira-50`,
          front: [
            [-84.527, -1037.868],
            [-79.206, -1000.018],
          ],
        },
        {
          design: `mira-50-side`,
          front: [
            [-79.206, -1000.018],
            [-66.615, -1001.784],
          ],
        },
        {
          design: `mira-50-side`,
          front: [
            [-71.936, -1039.634],
            [-84.527, -1037.868],
          ],
        },
      ],
    },
    {
      osmId: `way/332189281`,
      label: `Мира, 52`,
      height: 6.48,
      wallColor: `#b7b68d`,
      references: [`DSC02462`, `DSC02463`, `DSC02464`],
      faces: [
        {
          design: `mira-52`,
          front: [
            [-100.948, -1073.929],
            [-97.835, -1053.576],
          ],
        },
      ],
    },
    {
      osmId: `way/165503117`,
      label: `Театр Вахтангова`,
      height: 8.65,
      wallColor: `#b87162`,
      references: [`DSC02615`],
      faces: [
        {
          design: `vakhtangov`,
          front: [
            [-134.314, -603.704],
            [-138.681, -632.878],
          ],
        },
      ],
    },
  ],
  Ie = {
    id: `lenin-detail`,
    label: `Площадь Ленина · детали`,
    position: { x: -78.2, y: 0.9, z: -618 },
    yaw: 0.96,
    pitch: 0.035,
    sourcePath: `way/118943552`,
  },
  R = (e, t) => e > -146 && e < -70 && t > -710 && t < -550,
  Le = `#e4e0ce`,
  z = new v(),
  Re = new Set(Fe.map((e) => e.osmId));
function B(e) {
  return Math.abs(Math.sin(e * 127.1 + 311.7) * 43758.5453) % 1;
}
function ze(e) {
  return e.geometry.type === `Polygon`
    ? e.geometry.coordinates[0]
    : e.geometry.type === `MultiPolygon`
      ? e.geometry.coordinates[0][0]
      : null;
}
function Be(e, t) {
  let n = !1;
  for (let r = 0, i = t.length - 1; r < t.length; i = r++) {
    let a = t[r],
      o = t[i];
    a[1] > e[1] != o[1] > e[1] &&
      e[0] < ((o[0] - a[0]) * (e[1] - a[1])) / (o[1] - a[1]) + a[0] &&
      (n = !n);
  }
  return n;
}
function Ve(e, t, n) {
  let r = Math.hypot(t[0] - e[0], t[1] - e[1]),
    i = (t[0] - e[0]) / r,
    a = (t[1] - e[1]) / r;
  Be([(e[0] + t[0]) / 2 - a * 0.4, (e[1] + t[1]) / 2 + i * 0.4], n) &&
    (([e, t] = [t, e]), (i = -i), (a = -a));
  let o = -a,
    s = i,
    c = new v().makeBasis(new A(i, 0, a), new A(0, 1, 0), new A(o, 0, s));
  return (
    c.setPosition(e[0], 0, e[1]),
    {
      matrix: c,
      length: r,
      p: (t, n, r = 0) => [e[0] + i * t + o * r, n, e[1] + a * t + s * r],
    }
  );
}
var V = class {
  parts = new Map();
  triangles = 0;
  add(e, t, n, r = `stone`, i = z, a) {
    (a && e.applyMatrix4(new v().makeRotationFromEuler(a)),
      e.translate(...t),
      e.applyMatrix4(i));
    let o = e.index ? e.toNonIndexed() : e;
    o.getAttribute(`normal`) || o.computeVertexNormals();
    let s = o.getAttribute(`position`).count,
      c = new S(n),
      l = new Float32Array(s * 3);
    for (let e = 0; e < l.length; e += 3)
      ((l[e] = c.r), (l[e + 1] = c.g), (l[e + 2] = c.b));
    (o.setAttribute(`color`, new T(l, 3)),
      o.getAttribute(`uv`) ||
        o.setAttribute(`uv`, new T(new Float32Array(s * 2), 2)),
      this.parts.has(r) || this.parts.set(r, []),
      this.parts.get(r).push(o),
      (this.triangles += s / 3),
      o !== e && e.dispose());
  }
  box(e, t, n = Le, r = z, i = `stone`, a) {
    this.add(new M(...t), e, n, i, r, a);
  }
  cylinder(e, t, n, r, i = z, a = t, o = `stone`, s = 12) {
    this.add(new ae(a, t, n, s), e, r, o, i);
  }
  sphere(e, t, n, r = `stone`, i = z) {
    let a = new w(1, 10, 7);
    (a.scale(...t), this.add(a, e, n, r, i));
  }
  tube(e, t, n, r = z, i = `metal`) {
    let a = new fe(e.map((e) => new A(...e)));
    this.add(
      new Ae(a, Math.max(4, e.length * 3), t, 5, !1),
      [0, 0, 0],
      n,
      i,
      r,
    );
  }
  flush(e, t) {
    for (let [n, r] of this.parts) {
      let i = Ee(r, !1);
      (r.forEach((e) => e.dispose()), i.computeBoundingSphere());
      let a = new F(i, t[n]);
      ((a.name = `square-detail-` + n),
        (a.castShadow = n !== `glass`),
        (a.receiveShadow = !0),
        e.add(a));
    }
    this.parts.clear();
  }
};
function He(e, t, n = e / 2) {
  let r = e / 2,
    i = Math.min(n, r),
    a = new xe();
  return (
    a.moveTo(-r, 0),
    a.lineTo(r, 0),
    a.lineTo(r, t - i),
    a.quadraticCurveTo(r, t, r - i, t),
    a.lineTo(-r + i, t),
    a.quadraticCurveTo(-r, t, -r, t - i),
    a.closePath(),
    a
  );
}
function Ue(t) {
  let n = new Ce(t);
  return ((n.colorSpace = e), (n.anisotropy = 8), n);
}
function Ge() {
  let e = document.createElement(`canvas`);
  ((e.width = 512), (e.height = 256));
  let t = e.getContext(`2d`);
  for (let e = 0; e < 36; e++) {
    let n = e / 36,
      r = e % 2 ? -1 : 1,
      i = 256 + r * (1 - n) * 227,
      a = 235 - n * 205,
      o = a - 25;
    ((t.strokeStyle = `#354f3b`),
      (t.lineWidth = 2.7),
      t.beginPath(),
      t.moveTo(256, o),
      t.quadraticCurveTo((256 + i) / 2, a + 10, i, a),
      t.stroke());
    for (let n = 0; n < 34; n++) {
      let s = n / 34,
        c = 256 + (i - 256) * s,
        l = o + (a - o) * s,
        u = 105 + Math.round(B(e * 71 + n) * 60);
      ((t.strokeStyle = `rgb(${Math.round(u * 0.7)},${u},${Math.round(u * 0.9)})`),
        (t.lineWidth = 1.5));
      for (let e of [-1, 1])
        (t.beginPath(),
          t.moveTo(c, l),
          t.lineTo(c + r * (8 + B(n) * 9), l + e * (8 + B(n * 3) * 11)),
          t.stroke());
    }
  }
  return Ue(e);
}
function Ke() {
  let t = Array.from({ length: 6 }, (e, t) => {
      let n = document.createElement(`canvas`);
      n.width = n.height = 256;
      let r = n.getContext(`2d`),
        i = r.createLinearGradient(0, 0, 0, 256);
      if (
        (i.addColorStop(0, t === 3 ? `#8b947d` : `#b7cdd2`),
        i.addColorStop(0.48, `#e0e3d7`),
        i.addColorStop(1, t === 2 ? `#b7cdd2` : `#a7ae96`),
        (r.fillStyle = i),
        r.fillRect(0, 0, 256, 256),
        t !== 2 && t !== 3)
      ) {
        r.fillStyle = `#78877e`;
        for (let e = 0; e < 12; e++) {
          let n = e * 24 - 4,
            i = 8 + B(e + t * 13) * 32;
          r.fillRect(n, 154 - i, 16 + B(e + 1) * 12, i + 40);
        }
      }
      return n;
    }),
    n = new Me(t);
  return ((n.colorSpace = e), (n.needsUpdate = !0), n);
}
var qe = class {
    root = new a();
    stats = {
      facadeCount: 0,
      archedBays: 0,
      trees: 0,
      flowers: 0,
      bollards: 0,
      triangles: 0,
      batches: 0,
    };
    batch = new V();
    boxes = [];
    cylinders = [];
    signs = [];
    constructor(e, t, n, granite) {
      ((this.root.name = `lenin-square-crafted-detail`),
        n.add(this.root),
        (n.environment = Ke()),
        (n.environmentIntensity = 0.5));
      let r = {
          stone: new c({ vertexColors: !0, roughness: 0.88 }),
          glass: new c({
            vertexColors: !0,
            roughness: 0.18,
            metalness: 0.28,
            envMapIntensity: 1.5,
          }),
          metal: new c({ vertexColors: !0, roughness: 0.49, metalness: 0.6 }),
          foliage: new c({
            vertexColors: !0,
            map: Ge(),
            alphaTest: 0.3,
            side: 2,
            roughness: 0.95,
          }),
        },
        i = e.features.find((e) => e.id === `way/165504111`);
      for (let t of e.features) {
        if (
          avenueOwnsFacade(t.id) ||
          Re.has(t.id) ||
          t.kind !== `building` ||
          !t.height ||
          t.id === i.id ||
          [
            `way/331659798`,
            `way/142886679`,
            `way/943235071`,
            `way/378201408`,
            `way/323444824`,
            `way/378185716`,
            `way/269617706`,
          ].includes(t.id)
        )
          continue;
        let e = t.bounds,
          n = (e[1] + e[3]) / 2,
          r = (e[0] + e[2]) / 2;
        n < -940 ||
          n > -260 ||
          Math.abs(r - (n * 0.12 - 2)) > 115 ||
          this.streetFacade(t);
      }
      this.plaza(granite);
      for (let [e, n] of t.decorations.trees
        .filter((e) => R(e.x, e.z) && !(e.x > -136 && e.x < -79 && Math.abs(e.z + 618.7) < 17))
        .entries())
        (this.spruce(n.x, n.z, 10.5 + n.size * 2.1, e), this.stats.trees++);
      (this.batch.flush(this.root, r),
        this.root.add(...this.signs),
        (this.stats.triangles = this.batch.triangles),
        (this.stats.batches = this.root.children.length));
    }
    panel(e, t, n, r, i, a, o = 0.2, s = 0.15, c = `stone`) {
      this.batch.box([t, n, s], [r, i, o], a, e.matrix, c);
    }
    strip(e, t, n, r = Le, i = 0.4, a = 0.15) {
      this.panel(e, e.length / 2, t, e.length + 0.3, n, r, i, a);
    }
    archWindow(e, t, n, r, i, a = !1) {
      let o = this.batch,
        s = a ? r * 0.42 : r * 0.5,
        c = new N(He(r + 0.46, i + 0.27, s + 0.2), {
          depth: 0.3,
          bevelEnabled: !1,
          curveSegments: 10,
        });
      o.add(c, [t, n - 0.12, 0.06], Le, `stone`, e.matrix);
      let l = new Te(He(r, i, s), 14);
      (o.add(l, [t, n, 0.39], a ? `#426066` : `#3f5559`, `glass`, e.matrix),
        this.panel(e, t, n - 0.13, r + 0.75, 0.18, `#d6d4c4`, 0.65, 0.25));
      let u = a ? 7 : 2;
      for (let a = 1; a < u; a++)
        this.panel(
          e,
          t,
          n + (i / u) * a,
          r,
          0.045,
          `#7c8178`,
          0.055,
          0.43,
          `metal`,
        );
      for (let o of a ? [-0.31, 0.31] : [0])
        this.panel(
          e,
          t + r * o,
          n + i / 2,
          0.055,
          i - 0.1,
          `#8d927f`,
          0.055,
          0.43,
          `metal`,
        );
      (this.panel(
        e,
        t - r * 0.22,
        n + i * 0.5,
        r * 0.17,
        i * 0.69,
        `#739092`,
        0.009,
        0.435,
        `glass`,
      ),
        this.stats.archedBays++);
    }
    rectangularWindow(e, t, n, r, i, a) {
      (this.panel(e, t, n + i / 2, r + 0.34, i + 0.34, a, 0.22, 0.16),
        this.panel(e, t, n + i / 2, r, i, `#354b50`, 0.09, 0.32, `glass`),
        this.panel(
          e,
          t - r * 0.21,
          n + i * 0.53,
          r * 0.16,
          i * 0.8,
          `#789295`,
          0.012,
          0.375,
          `glass`,
        ),
        this.panel(e, t, n + i * 0.55, r, 0.055, a, 0.07, 0.41),
        this.panel(e, t, n + i * 0.5, 0.055, i, a, 0.07, 0.41),
        this.panel(e, t, n - 0.12, r + 0.65, 0.18, a, 0.53, 0.19),
        this.panel(e, t, n + i + 0.26, r + 0.65, 0.18, a, 0.38, 0.15));
    }
    balcony(e, t, n, r) {
      let i = this.batch;
      this.panel(e, t, n, r + 0.3, 0.2, Le, 1.18, 0.65);
      for (let i of [n + 0.18, n + 0.95])
        this.panel(e, t, i, r, 0.055, `#32463e`, 0.055, 1.21, `metal`);
      for (let a = -r / 2; a <= r / 2; a += 0.26) {
        this.panel(
          e,
          t + a,
          n + 0.56,
          0.033,
          0.76,
          `#32463e`,
          0.033,
          1.21,
          `metal`,
        );
        let r = new D(0.105, 0.012, 4, 10);
        i.add(r, [t + a, n + 0.55, 1.21], `#3d4e44`, `metal`, e.matrix);
      }
      for (let a of [-1, 1])
        i.box(
          [t + (a * r) / 2, n + 0.55, 0.73],
          [0.045, 0.82, 0.95],
          `#33463e`,
          e.matrix,
          `metal`,
        );
    }
    streetFacade(e) {
      let t = ze(e);
      if (!t) return;
      let n =
          (e.bounds[0] + e.bounds[2]) / 2 <
          ((e.bounds[1] + e.bounds[3]) / 2) * 0.12 - 2
            ? 1
            : -1,
        i = t
          .slice(1)
          .map((e, n) => Ve(t[n], e, t))
          .filter((e) => e.length > 7 && e.matrix.elements[8] * n > 0.7)
          .sort((e, t) => t.length - e.length)[0];
      if (!i || i.length > 95) return;
      let a = e.height.meters,
        o = Math.max(2, Math.min(4, Math.round(a / 3.7))),
        s = a / o,
        c = Number(e.id.replace(/\D/g, ``)) % 100,
        l = [`#c9c4ad`, `#d2b5a2`, `#c6cfbc`, `#d5c9ae`, `#b5c3bd`],
        u = l[c % l.length],
        d = `#e0ddcc`;
      (this.panel(i, i.length / 2, a / 2, i.length, a, u, 0.2, 0.02),
        this.strip(i, 0.3, 0.5, `#7c8177`, 0.35),
        this.strip(i, a - 0.1, 0.28, d, 0.55),
        this.strip(i, a + 0.16, 0.16, `#a5ab99`, 0.65),
        this.strip(i, a - 0.55, 0.16, d, 0.3));
      let f = Math.max(2, Math.floor(i.length / 3.7)),
        p = i.length / f;
      for (let e = 0; e < o; e++) {
        e > 0 && this.strip(i, e * s, 0.17, d, 0.35);
        for (let t = 0; t < f; t++) {
          let n = (t + 0.5) * p,
            r = e * s + 0.65,
            a = Math.min(1.55, p * 0.52),
            l = s * 0.65;
          if (
            (e === o - 1 && c % 3 == 0
              ? this.archWindow(i, n, r, a, l)
              : this.rectangularWindow(i, n, r, a, l, d),
            e === o - 1 && t % 3 == 1)
          ) {
            let e = new xe();
            (e.moveTo(-1.1, 0),
              e.lineTo(0, 0.6),
              e.lineTo(1.1, 0),
              e.closePath(),
              this.batch.add(
                new N(e, { depth: 0.28, bevelEnabled: !1 }),
                [n, r + l + 0.45, 0.13],
                d,
                `stone`,
                i.matrix,
              ));
          }
        }
      }
      for (let e of [0.25, i.length - 0.25])
        for (let t = 0.8; t < a - 0.6; t += 0.5)
          this.panel(i, e, t, 0.6, 0.36, `#dcd8c7`, 0.35, 0.24);
      for (let e = 1; e < i.length; e += 0.7)
        this.panel(i, e, a - 0.3, 0.2, 0.24, d, 0.2, 0.4);
      (i.length > 13 &&
        this.balcony(i, i.length * (c % 2 ? 0.35 : 0.65), s + 0.05, 2.5),
        this.panel(
          i,
          i.length * 0.5,
          1.35,
          1.5,
          2.6,
          `#344844`,
          0.14,
          0.42,
          `glass`,
        ),
        this.panel(
          i,
          i.length * 0.5,
          2.86,
          2.4,
          0.14,
          `#304b43`,
          1.12,
          0.8,
          `metal`,
        ),
        this.batch.box(
          [i.length / 2, a + 0.65, -1.8],
          [i.length + 0.6, 0.13, 4.2],
          `#59655f`,
          i.matrix,
          `metal`,
          new r(-0.31, 0, 0),
        ),
        this.batch.box(
          [i.length * 0.18, a + 0.95, -3],
          [0.58, 1.35, 0.65],
          `#9d8971`,
          i.matrix,
        ),
        this.stats.facadeCount++);
    }
    sign(e, t, n, r, i, a, o, s = 0.72) {
      let l = document.createElement(`canvas`);
      ((l.width = 2048), (l.height = 160));
      let u = l.getContext(`2d`);
      ((u.fillStyle = o),
        (u.font = `600 75px Georgia`),
        (u.textAlign = `center`),
        (u.textBaseline = `middle`),
        u.fillText(a, 1024, 85, 2e3));
      let d = new c({
          map: Ue(l),
          transparent: !0,
          alphaTest: 0.1,
          roughness: 0.55,
          metalness: 0.25,
          side: 2,
        }),
        f = new F(new j(r, i), d);
      (f.applyMatrix4(e.matrix),
        f.position.set(...e.p(t, n, s)),
        this.signs.push(f));
    }
    plaza(granite) {
      this.root.add(theatreSquare(granite));
      this.stats.trees += 6;
      this.stats.flowers += 784;
      const e = this.batch;
      for (let t = 0; t < 19; t++) {
        let n = [-124 + t * 2.1, 0.51, -643.2];
        (e.cylinder(n, 0.065, 0.9, `#51443a`, z, 0.07, `metal`, 10),
          e.sphere([n[0], 1, n[2]], [0.075, 0.075, 0.075], `#a49575`, `metal`),
          this.cylinders.push({ p: n, radius: 0.08, height: 0.95 }),
          this.stats.bollards++);
      }
      for (let [e, t] of [
        [-82, -642],
        [-122, -642],
        [-83, -611],
        [-124, -600],
        [-68, -657],
      ])
        this.lamp(e, t);
      (this.car(-108.5, -649.3, 1.69, `#333d40`),
        this.car(-99.7, -650.3, 1.69, `#626b67`),
        this.noticeColumn(-87.2, -648.8));
      let a = new m({ color: `#64756e`, transparent: !0, opacity: 0.8 }),
        o = [];
      for (let e of [-645, -608, -684])
        o.push(new A(-124, 7.1, e), new A(-30, 6.7, e - 10));
      let s = new g(new le().setFromPoints(o), a);
      this.signs.push(s);
    }
    spruce(...args) { spruce.apply(this,args); }
    hedge(...args) { hedge.apply(this,args); }
    lamp(e, t) {
      let n = this.batch,
        i = `#b8beb1`;
      (n.box([e, 0.12, t], [0.74, 0.23, 0.74], i),
        n.box([e, 0.63, t], [0.46, 0.8, 0.46], `#aeb6a9`),
        n.cylinder([e, 1.18, t], 0.29, 0.26, i, z, 0.18),
        n.cylinder([e, 3.84, t], 0.125, 5.1, i, z, 0.08, `metal`, 16));
      for (let r = 0; r < 10; r++) {
        let i = (r * Math.PI) / 5;
        n.cylinder(
          [e + Math.cos(i) * 0.12, 1.95, t + Math.sin(i) * 0.12],
          0.018,
          1.7,
          `#d1d5c6`,
          z,
          0.018,
          `metal`,
          5,
        );
      }
      for (let r of [1.4, 2.5, 5.5, 6.3])
        n.cylinder([e, r, t], 0.18, 0.07, `#d1d5c6`, z, 0.18, `metal`, 12);
      for (let a of [-1, 1]) {
        (n.tube(
          [
            [e, 5.5, t],
            [e + a * 0.55, 6.15, t],
            [e + a * 1.03, 6.1, t],
            [e + a * 1.15, 5.88, t],
          ],
          0.048,
          i,
        ),
          n.box(
            [e + a * 1.15, 5.64, t],
            [0.28, 0.47, 0.28],
            `#c1c4a4`,
            z,
            `glass`,
          ));
        for (let r of [-0.15, 0.15])
          for (let i of [-0.15, 0.15])
            n.cylinder(
              [e + a * 1.15 + r, 5.65, t + i],
              0.018,
              0.53,
              `#788778`,
              z,
              0.018,
              `metal`,
              5,
            );
        n.add(
          new je(0.27, 0.23, 4),
          [e + a * 1.15, 5.99, t],
          `#7c8879`,
          `metal`,
          z,
          new r(0, Math.PI / 4, 0),
        );
      }
      this.cylinders.push({ p: [e, 1.7, t], radius: 0.25, height: 3.4 });
    }
    bench(e, t, n) {
      let r = new v().makeRotationY(n);
      r.setPosition(e, 0, t);
      for (let e = 0; e < 5; e++)
        this.batch.box(
          [0, 0.53, -0.25 + e * 0.12],
          [2.4, 0.065, 0.09],
          `#92714f`,
          r,
        );
      for (let e = 0; e < 4; e++)
        this.batch.box(
          [0, 0.76 + e * 0.12, -0.3],
          [2.4, 0.09, 0.07],
          `#92714f`,
          r,
        );
      for (let e of [-1, 1])
        this.batch.tube(
          [
            [e * 0.91, 0.05, 0.25],
            [e * 0.91, 0.55, 0.25],
            [e * 0.91, 0.66, -0.28],
            [e * 0.91, 1.1, -0.28],
          ],
          0.045,
          `#3d4a40`,
          r,
        );
      this.boxes.push({ p: [e, 0.55, t], size: [2.4, 1.1, 0.7], yaw: n });
    }
    car(e, t, n, r) {
      let i = new v().makeRotationY(n);
      i.setPosition(e, 0.05, t);
      let a = this.batch,
        o = new xe();
      (o.moveTo(-0.88, 0.4),
        o.lineTo(-0.89, 0.82),
        o.lineTo(-0.6, 1.02),
        o.lineTo(0.6, 1.02),
        o.lineTo(0.89, 0.82),
        o.lineTo(0.88, 0.4),
        o.closePath(),
        a.add(
          new N(o, {
            depth: 4.2,
            bevelEnabled: !0,
            bevelThickness: 0.06,
            bevelSize: 0.06,
            bevelSegments: 2,
            steps: 1,
          }),
          [0, 0, -2.1],
          r,
          `metal`,
          i,
        ),
        a.box([0, 1.15, -0.03], [1.54, 0.55, 2.2], `#3c555b`, i, `glass`),
        a.box([0, 1.49, -0.02], [1.56, 0.08, 1.8], r, i, `metal`));
      for (let e of [-1, 1]) {
        (a.box([e * 0.78, 1.15, -0.02], [0.06, 0.68, 0.075], r, i, `metal`),
          a.box(
            [e * 0.87, 0.83, 0.48],
            [0.035, 0.035, 0.22],
            `#9da59b`,
            i,
            `metal`,
          ));
        for (let t of [-1.35, 1.35]) {
          let n = new ae(0.34, 0.34, 0.2, 16);
          (n.rotateZ(Math.PI / 2),
            a.add(n, [e * 0.9, 0.38, t], `#263333`, `stone`, i));
          let r = new ae(0.22, 0.22, 0.21, 12);
          (r.rotateZ(Math.PI / 2),
            a.add(r, [e * 0.91, 0.38, t], `#939c95`, `metal`, i));
        }
        for (let t of [-2.13, 2.13])
          a.box(
            [e * 0.58, 0.76, t],
            [0.38, 0.18, 0.045],
            t > 0 ? `#d0c5a0` : `#9d453d`,
            i,
            `glass`,
          );
      }
      this.boxes.push({ p: [e, 0.8, t], size: [1.9, 1.5, 4.4], yaw: n });
    }
    noticeColumn(e, t) {
      let n = this.batch;
      (n.box([e, 0.11, t], [1.13, 0.2, 1.13], `#858e81`),
        n.box([e, 1.62, t], [0.92, 2.9, 0.92], `#d1cbb7`),
        n.box([e, 3.13, t], [1.1, 0.16, 1.1], `#9eaa98`));
      let r = {
        length: 0.9,
        matrix: new v().makeTranslation(e - 0.45, 0, t + 0.465),
        p: (n, r, i = 0) => [e - 0.45 + n, r, t + 0.465 + i],
      };
      (this.sign(r, 0.45, 2.54, 0.75, 0.3, `ТЕАТР`, `#334d44`, 0.01),
        this.sign(r, 0.45, 1.87, 0.75, 0.75, `АФИША`, `#6d4a40`, 0.01),
        this.sign(r, 0.45, 0.95, 0.75, 0.34, `ВЛАДИКАВКАЗ`, `#42534b`, 0.01),
        this.boxes.push({ p: [e, 1.6, t], size: [1, 3.2, 1], yaw: 0 }));
    }
    addPhysics(e) {
      for (let { p: t, size: n, yaw: r } of this.boxes) {
        let i = I.ColliderDesc.cuboid(n[0] / 2, n[1] / 2, n[2] / 2)
          .setTranslation(...t)
          .setRotation({ x: 0, y: Math.sin(r / 2), z: 0, w: Math.cos(r / 2) });
        e.createCollider(i);
      }
      for (let { p: t, radius: n, height: r } of this.cylinders)
        e.createCollider(
          I.ColliderDesc.cylinder(r / 2, n).setTranslation(...t),
        );
    }
    update(e) {
      this.root.visible = Math.hypot(e.x + 105, e.z + 630) < 460;
    }
  },
  Je = [
    {
      id: `mira34`,
      file: `mira34-facade.glb`,
      chunk: `-1:-4`,
      position: [-47.71855, 0, -754.116504],
    },
    {
      id: `mira36`,
      file: `mira36-facade.glb`,
      chunk: `-1:-4`,
      position: [-51.4298565, 0, -779.99732],
    },
    {
      id: `mira38`,
      file: `mira38-facade.glb`,
      chunk: `-1:-5`,
      position: [-47.7625, 0, -805.0155],
    },
    {
      id: `mira40`,
      file: `mira40-facade.glb`,
      chunk: `-1:-5`,
      position: [-51.531, 0, -833.3],
    },
    {
      id: `mira42`,
      file: `mira42-facade.glb`,
      chunk: `-1:-5`,
      position: [-66.176, 0, -888.2745],
    },
    {
      id: `mira44`,
      file: `mira44-facade.glb`,
      chunk: `-1:-5`,
      position: [-68.482, 0, -911.8985],
    },
  ];
function Ye(e) {
  if (e.byteLength < 16) throw Error(`Collision file is truncated`);
  let t = new Uint32Array(e, 0, 4);
  if (t[0] !== 1447838771 || t[1] !== 1 || t[2] % 3 != 0 || t[3] % 3 != 0)
    throw Error(`Unsupported collision format`);
  let n = 16 + t[2] * 4 + t[3] * 4;
  if (e.byteLength !== n) throw Error(`Collision length does not match header`);
  return {
    positions: new Float32Array(e, 16, t[2]),
    indices: new Uint32Array(e, 16 + t[2] * 4, t[3]),
  };
}
function Ze(e, t, n) {
  ((e.onBeforeCompile = (e) => {
    ((e.uniforms.cityNight = n),
      (e.vertexShader =
        `varying vec3 vCityWorld;varying vec2 vCityUv;
` + e.vertexShader),
      (e.vertexShader = e.vertexShader.replace(
        `#include <project_vertex>`,
        `#include <project_vertex>
      vec4 cityPosition=vec4(transformed,1.0);
      #ifdef USE_INSTANCING
        cityPosition=instanceMatrix*cityPosition;
      #endif
      vCityWorld=(modelMatrix*cityPosition).xyz;vCityUv=uv;`,
      )),
      (e.fragmentShader =
        `varying vec3 vCityWorld;varying vec2 vCityUv;uniform float cityNight;
      float cityHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      ` + e.fragmentShader));
    let r =
      t === `facade`
        ? `
      float facadeY=vCityWorld.y;
      float lamp=pow(max(0.,cos(vCityUv.x*12.56637)),4.);
      totalEmissiveRadiance+=cityNight*cityNight*vec3(1.,.63,.32)*diffuseColor.rgb*(.17+.42*lamp)*smoothstep(.0,1.3,facadeY);
      vec2 tile=fract(vCityUv);float px=tile.x*256.0,py=(1.0-tile.y)*128.0;
      float pane=((step(39.0,px)-step(85.0,px))+(step(167.0,px)-step(213.0,px)))*(step(32.0,py)-step(97.0,py));
      pane*=1.0-(step(60.0,px)-step(64.0,px))-(step(188.0,px)-step(192.0,px));pane*=1.0-(step(64.0,py)-step(68.0,py));
      float room=cityHash(floor(vCityUv*vec2(2.0,1.0))+floor(vCityWorld.xz/50.0));
      pane*=step(.54,room);
      vec3 roomColor=mix(vec3(1.0,.28,.045),vec3(1.0,.58,.18),fract(room*7.0));
      totalEmissiveRadiance+=roomColor*pane*cityNight*(1.2+room*.9);`
        : t === `glass`
          ? `
      float room=cityHash(vec2(floor((vCityWorld.x+vCityWorld.z)/7.0),floor(vCityWorld.y/3.2)));float pane=step(.55,room);
      vec3 roomColor=mix(vec3(1.0,.28,.045),vec3(1.0,.58,.18),fract(room*7.0));
      totalEmissiveRadiance+=roomColor*pane*cityNight*(1.3+room*.8);`
          : `totalEmissiveRadiance=vec3(1.0,.65,.28)*(.025+cityNight*3.0);`;
    e.fragmentShader = e.fragmentShader.replace(
      `#include <emissivemap_fragment>`,
      `#include <emissivemap_fragment>\n${r}`,
    );
  }),
    (e.customProgramCacheKey = () => `city-window-v2-district-${t}`),
    (e.needsUpdate = !0));
}
var H = class {
  slots;
  lamps;
  hysteresis;
  distance;
  fadeSeconds;
  constructor(e, t, n, r, i) {
    ((this.lamps = e),
      (this.hysteresis = n),
      (this.distance = r),
      (this.fadeSeconds = i),
      (this.slots = Array.from({ length: t }, () => ({
        current: null,
        target: null,
        gain: 0,
      }))));
  }
  select(e, t, n = () => !0) {
    let r = new Set(this.slots.map((e) => e.target?.id).filter(Boolean)),
      i = this.lamps.filter(
        (t) => n(t) && Math.hypot(t.x - e.x, t.z - e.z) < this.distance,
      ),
      a = (t) =>
        Math.hypot(t.x - e.x, t.z - e.z) - (r.has(t.id) ? this.hysteresis : 0);
    i.sort((e, t) => a(e) - a(t) || e.id.localeCompare(t.id));
    let o = i.slice(0, t),
      s = new Set();
    (this.slots.forEach((e, n) => {
      let r = n < t ? o.find((t) => t.id === e.target?.id) : null;
      ((e.target = r ?? null), r && s.add(r.id));
    }),
      this.slots.forEach((e, n) => {
        n >= t ||
          e.target ||
          ((e.target = o.find((e) => !s.has(e.id)) ?? null),
          e.target && s.add(e.target.id));
      }));
  }
  update(e) {
    let t = Math.max(0, Math.min(e, 0.1)) / this.fadeSeconds;
    for (let e of this.slots) {
      if (e.current?.id !== e.target?.id) {
        e.gain = Math.max(0, e.gain - t);
        let n =
          e.target &&
          this.slots.some(
            (t) => t !== e && t.current?.id === e.target.id && t.gain > 0,
          );
        if (e.gain === 0 && !n) {
          e.current = e.target;
          continue;
        }
      }
      (e.current?.id === e.target?.id &&
        e.current &&
        (e.gain = Math.min(1, e.gain + t)),
        e.current || (e.gain = 0));
    }
  }
};
function Qe(e, t, n, r) {
  let i = t[0] - 8,
    a = t[1] - 8,
    o = t[2] - t[0] + 16,
    s = t[3] - t[1] + 16,
    c = new Uint8Array(n * n),
    l = r[0],
    u = r[1],
    d = Math.max(l, u);
  for (let t of e) {
    let e = Math.sin(t.yaw),
      r = Math.cos(t.yaw),
      f = Math.max(0, Math.floor(((t.x - d - i) / o) * n)),
      p = Math.min(n - 1, Math.ceil(((t.x + d - i) / o) * n)),
      m = Math.max(0, Math.floor(((t.z - d - a) / s) * n)),
      h = Math.min(n - 1, Math.ceil(((t.z + d - a) / s) * n));
    for (let d = m; d <= h; d++)
      for (let m = f; m <= p; m++) {
        let f = i + ((m + 0.5) / n) * o - t.x,
          p = a + ((d + 0.5) / n) * s - t.z,
          h = Math.hypot((f * r - p * e) / l, (f * e + p * r) / u);
        if (h >= 1) continue;
        let g =
          h < 0.35
            ? 0.85 - 0.35 * Math.max(0, (h - 0.03125) / 0.31875)
            : (0.5 * (1 - h)) / 0.65;
        c[d * n + m] = Math.min(255, c[d * n + m] + Math.round(g * 255 * (t.gain ?? 1)));
      }
  }
  return { pixels: c, size: n, transform: [i, a, o, s] };
}
var $e = {
    stage: 11,
    approvalStatus: `stage-10-approved-awaiting-stage-11-review`,
    coverage: {
      scope: `prepared-district`,
      label: `Мира · площадь Свободы · Терек`,
      miraOsmIds: [
        `way/118943552`,
        `way/35078473`,
        `way/75375032`,
        `way/1418325304`,
      ],
      squareOsmId: `way/179293468`,
      riverOsmId: `way/122351559`,
    },
    defaultMode: `sunset`,
    budgets: {
      streetLights: 3,
      tramSpots: 1,
      balancedBloomScale: 0.5,
      maxAddedTriangles: 1500,
      lightmapSize: 2048,
    },
    streetLighting: {
      hysteresisMeters: 5,
      selectionDistance: 64,
      fadeSeconds: 0.3,
      poolRadius: [5, 4.5],
    },
    presets,
    provenance: `Original procedural shaders, window masks and light-pool texture. No image/video frames or Google tiles are used as game assets. Palette guided by the user's approved low-poly city reference.`,
    reference: `https://x.com/franciscoparata/status/2103157605308694625`,
  },
  et = [`day`, `sunset`, `night`],
  U = $e;
function tt(e) {
  return et.includes(e);
}
function nt(e) {
  return et[(et.indexOf(e) + 1) % 3];
}
function rt(e, t, n) {
  let r = Qe(e, t, U.budgets.lightmapSize, U.streetLighting.poolRadius),
    i = new P(r.pixels, r.size, r.size, re, E);
  ((i.name = `district-street-lightmap`),
    (i.minFilter = i.magFilter = o),
    (i.generateMipmaps = !1),
    (i.needsUpdate = !0));
  let a = { value: new ye(...r.transform) };
  return {
    texture: i,
    install(e) {
      const roadway = Boolean(e.userData.roadway);
      ((e.onBeforeCompile = (e) => {
        ((e.uniforms.cityStreetMap = { value: i }),
          (e.uniforms.cityStreetTransform = a),
          (e.uniforms.cityNight = n),
          (e.vertexShader =
            `varying vec2 vCityStreetUv;uniform vec4 cityStreetTransform;
` + e.vertexShader),
          (e.vertexShader = e.vertexShader.replace(
            `#include <project_vertex>`,
            `#include <project_vertex>
        vec3 cityGroundWorld=(modelMatrix*vec4(transformed,1.0)).xyz;
        vCityStreetUv=(cityGroundWorld.xz-cityStreetTransform.xy)/cityStreetTransform.zw;`,
          )),
          (e.fragmentShader =
            `varying vec2 vCityStreetUv;uniform sampler2D cityStreetMap;uniform float cityNight;
` + e.fragmentShader),
          (e.fragmentShader = e.fragmentShader.replace(
            `#include <emissivemap_fragment>`,
            `#include <emissivemap_fragment>
        if(cityNight>.001)totalEmissiveRadiance+=vec3(1.0,.623,.283)*texture2D(cityStreetMap,vCityStreetUv).r*cityNight*.43;`,
          )));
        groundWeather(e, roadway);
      }),
        (e.customProgramCacheKey = () => `district-ground-weather-v1`),
        (e.needsUpdate = !0));
    },
  };
}
function it(e, t, n) {
  ((e.onBeforeCompile = (e) => {
    ((e.uniforms.cityNight = t),
      (e.uniforms.cityRiverTime = n),
      (e.vertexShader =
        `varying vec2 vCityRiverWorld;
` + e.vertexShader),
      (e.vertexShader = e.vertexShader.replace(
        `#include <project_vertex>`,
        `#include <project_vertex>
      vCityRiverWorld=(modelMatrix*vec4(transformed,1.0)).xz;`,
      )),
      (e.fragmentShader =
        `varying vec2 vCityRiverWorld;uniform float cityNight,cityRiverTime;
` + e.fragmentShader),
      (e.fragmentShader = e.fragmentShader.replace(
        `#include <emissivemap_fragment>`,
        `#include <emissivemap_fragment>
      float riverWave=sin(dot(vCityRiverWorld,vec2(.6,.22))+cityRiverTime*.8)*.55+sin(dot(vCityRiverWorld,vec2(-.1,1.7))-cityRiverTime*1.15)*.45;
      float riverGlint=pow(max(0.0,riverWave),10.0);
      totalEmissiveRadiance+=cityNight*(vec3(.008,.016,.032)+vec3(.022,.036,.065)*riverGlint);`,
      )));
  }),
    (e.customProgramCacheKey = () => `district-river-sky-fill-v1`),
    (e.needsUpdate = !0));
}
var at = (e, t) =>
    Math.hypot(
      Math.max(e[0] - t.x, 0, t.x - e[2]),
      Math.max(e[1] - t.z, 0, t.z - e[3]),
    ),
  ot = class r {
    root = new a();
    data;
    manifest;
    navigation;
    activity;
    collision;
    loader = new Se();
    loaded = new Map();
    pending = new Map();
    queue = [];
    active = 0;
    materials;
    sceneUrl = new URL(`scene/`, document.baseURI);
    lastUpdate = 0;
    failure = null;
    urbanKit = Xe();
    urbanBuckets = new Map();
    reduceMotion = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    visualNight = { value: 0 };
    visualTime = { value: 0 };
    setVisualNight(e, t) {
      this.promenade.night(e);
      facadeNight.value = e*e*(3-2*e);
      ((this.visualNight.value = e), (this.visualTime.value = t));
    }
    constructor(e, t, n, r, i, granite) {
      ((this.data = e),
        (this.manifest = t),
        (this.navigation = n),
        (this.collision = r),
        (this.activity = i),
        (this.root.name = `vladikavkaz-osm-district`));
      let a = (e, t = 0.95) => {
        let n = new c({ color: `#ffffff`, vertexColors: !0, roughness: t });
        return ((n.name = e), n);
      };
      ((this.materials = Object.fromEntries(
        [
          `facade`,
          `roof`,
          `ground`,
          `paving`,
          `road`,
          `park`,
          `bank`,
          `trunk`,
          `rail`,
          `water`,
          `stone`,
          `masonry`,
          `metal`,
          `glass`,
          `shop-glass`,
          `urban`,
          `lantern`,
        ].map((e) => [e, a(e, e === `water` || e === `glass` ? 0.4 : 0.95)]),
      )),
        (this.materials.facade.map = lt()),
        (this.materials.masonry.map = dt()),
        (this.materials.metal.roughness = 0.65),
        (this.materials[`shop-glass`].roughness = 0.28),
        (this.materials[`shop-glass`].metalness = 0.16),
        (this.materials[`shop-glass`].envMapIntensity = 0.92),
        (this.materials.urban.roughness = 0.84),
        this.materials.lantern.emissive.set(`#e7c68a`),
        (this.materials.lantern.emissiveIntensity = 0.25),
        (this.materials.water.normalMap = ft()),
        this.materials.water.normalScale.set(0.3, 0.4),
        this.materials.water.color.set(`#82aeb5`),
        it(this.materials.water, this.visualNight, this.visualTime));
      for (let e of [`facade`, `glass`, `lantern`])
        Ze(this.materials[e], e, this.visualNight);
      Ze(this.materials[`shop-glass`], `glass`, this.visualNight);
      this.promenade = new Promenade(e, t, granite);
      this.root.add(this.promenade.root);
      let o = rt(
        t.urban.street.filter((e) => e.kind === `lamp`).concat(this.promenade.lamps),
        e.bounds,
        this.visualNight,
      );
      for (let e of [`ground`, `paving`, `road`, `park`])
        o.install(this.materials[e]);
      for (const surface of Object.values(this.promenade.surfaces)) o.install(surface);
      for (let e of t.urban.street) {
        let n = `${Math.floor(e.x / t.tileSizeMeters)}:${Math.floor(e.z / t.tileSizeMeters)}`;
        (this.urbanBuckets.has(n) || this.urbanBuckets.set(n, []),
          this.urbanBuckets.get(n).push(e));
      }
      grass(this.materials.park);
      ((this.materials.paving.map = granite),
        (this.materials.paving.vertexColors = !1),
        [`park`, `road`, `paving`, `rail`].forEach((e, t) => {
          ((this.materials[e].polygonOffset = !0),
            (this.materials[e].polygonOffsetFactor = -(t + 1)),
            (this.materials[e].polygonOffsetUnits = -(t + 1)));
        }),
        this.addTrees(),
        this.addSigns());
    }
    static async load(e, t) {
      let [granite, n, i, a, o] = await Promise.all([
        loadMiraPavement(),
        fetch(new URL(`data/district.json`, document.baseURI), {
          cache: `no-cache`,
        }),
        fetch(new URL(`scene/manifest.json`, document.baseURI), {
          cache: `no-cache`,
        }),
        fetch(new URL(`scene/navigation.json`, document.baseURI), {
          cache: `no-cache`,
        }),
        fetch(new URL(`scene/activity.json?v=11`, document.baseURI), {
          cache: `no-cache`,
        }),
      ]);
      if (![n, i, a, o].every((e) => e.ok))
        throw Error(`Prepared district files are missing`);
      let s = await n.arrayBuffer(),
        c = JSON.parse(new TextDecoder().decode(s)),
        l = await i.json(),
        u = await a.json(),
        d = await o.json();
      if (
        d.schemaVersion !== 1 ||
        d.sourceSha256 !== l.sourceSha256 ||
        d.collisionSha256 !== l.collision.sha256
      )
        throw Error(`Activity snapshot mismatch`);
      if (u.tour?.stops.length !== 6 || u.tour.legs.length !== 6)
        throw Error(`Prepared walking tour is missing`);
      if (
        l.schemaVersion !== 1 ||
        u.schemaVersion !== 1 ||
        c.schemaVersion !== 1 ||
        c.source.sha256 !== l.sourceSha256 ||
        u.sourceSha256 !== l.sourceSha256 ||
        u.collisionSha256 !== l.collision.sha256
      )
        throw Error(`District snapshot mismatch`);
      if ((await st(s)) !== l.districtFileSha256)
        throw Error(`3D assets were built from a different district file`);
      let f = await fetch(
        new URL(
          `${l.collision.file}?v=${l.collision.sha256.slice(0, 12)}`,
          new URL(`scene/`, document.baseURI),
        ),
      );
      if (!f.ok) throw Error(`Collision file unavailable`);
      let p = await f.arrayBuffer();
      if ((await st(p)) !== l.collision.sha256)
        throw Error(`Collision checksum mismatch`);
      let m = new r(c, l, u, Ye(p), d, granite);
      return (await m.prepareNear(t ?? u.spawn, e), m);
    }
    addPhysics(e) {
      addAvenuePhysics(e, I.ColliderDesc);
      this.promenade.physics(e, I.ColliderDesc);
      return e.createCollider(
        I.ColliderDesc.trimesh(
          this.collision.positions,
          openHallPassage(this.collision.positions,openBerricaPassage(this.collision.positions,this.promenade.clearLegacyColliders(this.collision))),
          I.TriMeshFlags.FIX_INTERNAL_EDGES,
        ),
      );
    }
    onFailure(e) {
      this.failure = e;
    }
    async prepareNear(e, t = () => {}) {
      let n = this.manifest.chunks
          .filter((t) => at(t.bounds, e) < (["#museum","#artbar","#muztorg"].includes(location.hash) ? 40 : location.hash === "#mira1210" ? 145 : location.hash === "#mira129" ? 64 : location.hash === "#park128" ? 48 : location.hash === "#square127" ? 76 : location.hash === "#mira20" ? 125 : 360))
          .sort((t, n) => at(t.bounds, e) - at(n.bounds, e)),
        r = 0;
      (t(0, n.length),
        await Promise.all(
          n.map((e) => this.request(e).then(() => t(++r, n.length))),
        ),
        this.updateVisibility(e));
    }
    tick(e, t) {
      if (
        (this.reduceMotion ||
          this.materials.water.normalMap.offset.set(t * 18e-6, t * 4e-5),
        t - this.lastUpdate < 400)
      )
        return;
      ((this.lastUpdate = t), this.updateVisibility(e));
      let n = this.manifest.chunks
        .filter((t) => at(t.bounds, e) < (["#museum","#artbar","#muztorg"].includes(location.hash) ? 40 : location.hash === "#mira1210" ? 145 : location.hash === "#mira129" ? 64 : location.hash === "#park128" ? 48 : location.hash === "#square127" ? 76 : location.hash === "#mira20" ? 125 : 360))
        .sort((t, n) => at(t.bounds, e) - at(n.bounds, e));
      for (let e of n) this.request(e).catch((e) => this.failure?.(e));
    }
    readyAt(e) {
      return this.loaded.has(
        `${Math.floor(e.x / this.manifest.tileSizeMeters)}:${Math.floor(e.z / this.manifest.tileSizeMeters)}`,
      );
    }
    get loadedChunks() {
      return this.loaded.size;
    }
    get visibleChunks() {
      return [...this.loaded.values()].filter((e) => e.visible).length;
    }
    get visibleStreetProps() {
      return [...this.loaded].reduce(
        (e, [t, n]) =>
          e + (n.visible ? (this.urbanBuckets.get(t)?.length ?? 0) : 0),
        0,
      );
    }
    get streetInstanceCount() {
      let e = 0;
      for (let n of this.loaded.values())
        n.visible &&
          n.traverse((n) => {
            n instanceof t &&
              n.name.startsWith(`street-`) &&
              n.material !== this.materials.lantern &&
              (e += n.count);
          });
      return e;
    }
    get waterOffset() {
      let e = this.materials.water.normalMap.offset;
      return { x: e.x, y: e.y };
    }
    updateVisibility(e) {
      for (let t of this.manifest.chunks) {
        let n = this.loaded.get(t.id);
        n && (n.visible = at(t.bounds, e) < 365);
      }
      updateMiraAvenue(this.data, e);
      this.promenade.update(e);
    }
    request(e) {
      if (this.loaded.has(e.id)) return Promise.resolve();
      if (this.pending.has(e.id)) return this.pending.get(e.id);
      let t = new Promise((t, n) => {
        (this.queue.push(() => {
          (this.active++,
            this.loader
              .loadAsync(
                new URL(`${e.file}?v=${e.sha256.slice(0, 12)}`, this.sceneUrl)
                  .href,
              )
              .then(async (n) => {
                let r = n.scene;
                r.traverse((e) => {
                  if (!(e instanceof F)) return;
                  let t = e.material,
                    n = t.name;
                  ((e.material = this.materials[n] ?? this.materials.ground),
                    (e.castShadow = [
                      `facade`,
                      `roof`,
                      `bank`,
                      `trunk`,
                      `stone`,
                      `masonry`,
                      `metal`,
                    ].includes(n)),
                    (e.receiveShadow = n !== `water`),
                    t.dispose());
                });
                this.promenade.clean(r);
                let i = Je.filter((t) => t.chunk === e.id);
                ((
                  await Promise.all(
                    i.map((e) =>
                      this.loader.loadAsync(
                        new URL(`models/${e.file}`, document.baseURI).href,
                      ),
                    ),
                  )
                ).forEach((e, t) => {
                  let n = i[t],
                    a = e.scene;
                  ((a.name = `photo-facade-${n.id}`),
                    a.position.set(n.position[0], n.position[1], n.position[2]),
                    a.traverse((e) => {
                      e instanceof F &&
                        ((e.castShadow = !0), (e.receiveShadow = !0));
                    }),
                    r.add(a));
                }),
                  installMiraPilot(r, e.id),
                  installMiraAvenue(r, e.id, this.data),
                  this.addUrban(r, e.id),
                  (r.visible = !1),
                  this.root.add(r),
                  this.loaded.set(e.id, r),
                  t());
              })
              .catch(n)
              .finally(() => {
                (this.active--, this.pump());
              }));
        }),
          this.pump());
      });
      return (this.pending.set(e.id, t), t);
    }
    pump() {
      for (; this.active < 3 && this.queue.length;) this.queue.shift()();
    }
    addUrban(e, n) {
      let r = this.urbanBuckets.get(n) ?? [],
        i = new te();
      for (let a of Object.keys(this.urbanKit)) {
        let o = r.filter((e) => e.kind === a);
        if (o.length)
          for (let r of this.urbanKit[a]) {
            let s = new t(r.geometry, this.materials[r.material], o.length);
            (o.forEach((e, t) => {
              (i.position.set(e.x, 0.015, e.z),
                i.rotation.set(0, e.yaw, 0),
                i.scale.set(
                  e.kind === `railing` ? (e.length ?? 3) / 3 : 1,
                  1,
                  1,
                ),
                i.updateMatrix(),
                s.setMatrixAt(t, i.matrix));
            }),
              s.computeBoundingSphere(),
              (s.castShadow = r.material !== `lantern`),
              (s.receiveShadow = !0),
              (s.name = `street-${a}-${n}`),
              e.add(s));
          }
      }
    }
    addTrees(...args) { addTrees.apply(this,args); }
    addSigns() {
      for (let t of this.manifest.landmarks.filter((e) =>
        e.id===`museum`,
      )) {
        let [r, i] = t.front,
          a = Math.hypot(i[0] - r[0], i[1] - r[1]),
          o = [(i[0] - r[0]) / a, (i[1] - r[1]) / a],
          s = [o[1], -o[0]],
          c = t.id === `imperial` ? a * 0.23 : a * 0.18,
          l = document.createElement(`canvas`);
        ((l.width = 1024), (l.height = 128));
        let u = l.getContext(`2d`);
        ((u.textAlign = `center`),
          (u.textBaseline = `middle`),
          (u.fillStyle = t.id === `imperial` ? `#fff3d9` : `#cfcca8`),
          (u.font =
            t.id === `imperial` ? `bold 92px Georgia` : `bold 58px Arial`),
          u.fillText(
            t.id === `imperial` ? `Империал` : `НАЦИОНАЛЬНЫЙ МУЗЕЙ`,
            512,
            64,
          ));
        let d = new Ce(l);
        ((d.colorSpace = e), (d.anisotropy = 4));
        let f = new F(
          new j(
            t.id === `imperial` ? 7.4 : 3.5,
            t.id === `imperial` ? 0.92 : 0.44,
          ),
          new n({ map: d, transparent: !0, alphaTest: 0.05, depthWrite: !1 }),
        );
        (f.position.set(
          r[0] + o[0] * c + s[0] * 0.38,
          t.id === `imperial` ? 4.2 : 4.25,
          r[1] + o[1] * c + s[1] * 0.38,
        ),
          (f.rotation.y = Math.atan2(s[0], s[1])),
          (f.name = `sign-${t.id}`),
          this.root.add(f));
      }
    }
  };
async function st(e) {
  return [...new Uint8Array(await crypto.subtle.digest(`SHA-256`, e))]
    .map((e) => e.toString(16).padStart(2, `0`))
    .join(``);
}
function ct(t) {
  let n = new Ce(t);
  return ((n.colorSpace = e), (n.wrapS = n.wrapT = x), (n.anisotropy = 4), n);
}
function lt() {
  let e = document.createElement(`canvas`);
  ((e.width = 256), (e.height = 128));
  let t = e.getContext(`2d`);
  ((t.fillStyle = `#f5f1e8`),
    t.fillRect(0, 0, 256, 128),
    (t.fillStyle = `#d1cbbf`),
    t.fillRect(0, 0, 256, 5),
    (t.fillStyle = `#fff9e8`),
    t.fillRect(0, 5, 256, 4));
  for (let e of [39, 167])
    ((t.fillStyle = `#fffbea`),
      t.fillRect(e - 5, 27, 56, 78),
      (t.fillStyle = `#526871`),
      t.fillRect(e, 32, 46, 65),
      (t.fillStyle = `#8b9b9b`),
      t.fillRect(e + 3, 35, 18, 27),
      (t.fillStyle = `#dbd8ca`),
      t.fillRect(e + 21, 32, 4, 65),
      t.fillRect(e, 64, 46, 4),
      (t.fillStyle = `#b8b4a5`),
      t.fillRect(e - 8, 105, 62, 4),
      (t.fillStyle = `#fff9e8`),
      t.fillRect(e - 8, 101, 62, 4));
  return ct(e);
}
function dt() {
  let e = document.createElement(`canvas`);
  ((e.width = 512), (e.height = 256));
  let t = e.getContext(`2d`);
  ((t.fillStyle = `#bdbbb0`), t.fillRect(0, 0, 512, 256));
  for (let e = 0; e < 16; e++)
    for (let n = -1; n < 16; n++) {
      let r = 223 + ((e * 11 + n * 17 + 67) % 27);
      ((t.fillStyle = `rgb(${r},${r},${r - 3})`),
        t.fillRect(n * 32 + (e % 2) * 16 + 1, e * 16 + 1, 30, 14));
    }
  return ct(e);
}
function ft() {
  let e = new Uint8Array(65536);
  for (let t = 0; t < 128; t++)
    for (let n = 0; n < 128; n++) {
      let r = (n / 128) * Math.PI * 2,
        i = (t / 128) * Math.PI * 2,
        a = Math.sin(r * 5 + i * 7) * 0.22 + Math.sin(r * 11 - i * 3) * 0.1,
        o = Math.cos(r * 5 + i * 7) * 0.19 + Math.sin(i * 13) * 0.08,
        s = Math.hypot(a, o, 1),
        c = (t * 128 + n) * 4;
      ((e[c] = Math.round(((a / s) * 0.5 + 0.5) * 255)),
        (e[c + 1] = Math.round(((o / s) * 0.5 + 0.5) * 255)),
        (e[c + 2] = Math.round(((1 / s) * 0.5 + 0.5) * 255)),
        (e[c + 3] = 255));
    }
  let t = new P(e, 128, 128);
  return (
    (t.wrapS = t.wrapT = x),
    (t.magFilter = o),
    (t.minFilter = l),
    (t.generateMipmaps = !0),
    (t.needsUpdate = !0),
    t
  );
}
var pt = class {
    canvas;
    context;
    data;
    paths = new Map();
    lastUpdate = 0;
    tourPath = null;
    tourTarget = null;
    constructor(e, t) {
      ((this.canvas = e), (this.context = e.getContext(`2d`)), (this.data = t));
      for (let e of t.features) this.paths.set(e.id, this.makePath(e.geometry));
    }
    setTourRoute(e, t) {
      if (((this.tourPath = null), (this.tourTarget = t), e?.length)) {
        let t = new Path2D();
        (e.forEach((e, n) => (n ? t.lineTo(e[0], e[1]) : t.moveTo(e[0], e[1]))),
          (this.tourPath = t));
      }
      this.lastUpdate = 0;
    }
    update(e, t, n) {
      if (n - this.lastUpdate < 100) return;
      this.lastUpdate = n;
      let r = this.canvas.clientWidth,
        i = Math.min(devicePixelRatio, 2);
      if (r < 1) return;
      this.canvas.width !== Math.round(r * i) &&
        ((this.canvas.width = Math.round(r * i)),
        (this.canvas.height = Math.round(r * i)));
      let a = this.context,
        o = r / 300;
      (a.setTransform(i, 0, 0, i, 0, 0),
        (a.fillStyle = `#e3e6d9`),
        a.fillRect(0, 0, r, r),
        a.setTransform(
          i * o,
          0,
          0,
          i * o,
          i * (r / 2 - e.x * o),
          i * (r / 2 - e.z * o),
        ),
        (a.lineJoin = `round`),
        (a.lineCap = `round`));
      let s = this.data.features.filter(
        (t) =>
          t.bounds[0] < e.x + 160 &&
          t.bounds[2] > e.x - 160 &&
          t.bounds[1] < e.z + 160 &&
          t.bounds[3] > e.z - 160,
      );
      for (let e of [
        `park`,
        `water`,
        `road`,
        `path`,
        `plaza`,
        `building`,
        `building-part`,
      ])
        for (let t of s.filter((t) => t.kind === e && t.id !== "way/499031195")) {
          let n = this.paths.get(t.id);
          [`Polygon`, `MultiPolygon`].includes(t.geometry.type)
            ? ((a.fillStyle =
                e === `park`
                  ? `#b6c8a3`
                  : e === `water`
                    ? `#78b4bc`
                    : e === `plaza`
                      ? `#f3eedb`
                      : `#7b9091`),
              a.fill(n, `evenodd`))
            : ((a.strokeStyle = e === `road` ? `#c2b99d` : `#f7f4e5`),
              (a.lineWidth = Math.max(1.6, t.width?.meters ?? 2)),
              a.stroke(n));
        }
      (this.tourPath &&
        ((a.strokeStyle = `#6d5736`),
        (a.lineWidth = 6),
        a.stroke(this.tourPath),
        (a.strokeStyle = `#edc574`),
        (a.lineWidth = 3.4),
        a.stroke(this.tourPath)),
        this.tourTarget &&
          ((a.fillStyle = `#b67836`),
          (a.strokeStyle = `#fff6d9`),
          (a.lineWidth = 2),
          a.beginPath(),
          a.arc(this.tourTarget.x, this.tourTarget.z, 6, 0, Math.PI * 2),
          a.fill(),
          a.stroke()),
        a.setTransform(i, 0, 0, i, 0, 0),
        a.save(),
        a.translate(r / 2, r / 2),
        a.rotate(-t),
        (a.fillStyle = `#b56b3f`),
        (a.strokeStyle = `#fff7de`),
        (a.lineWidth = 1.5),
        a.beginPath(),
        a.moveTo(0, -9),
        a.lineTo(6, 7),
        a.lineTo(0, 4),
        a.lineTo(-6, 7),
        a.closePath(),
        a.fill(),
        a.stroke(),
        a.restore(),
        (a.fillStyle = `#2d5054`),
        (a.font = `bold 9px Arial`),
        a.fillText(`С`, 8, 14),
        (a.strokeStyle = `#456a69`),
        (a.lineWidth = 1),
        a.beginPath(),
        a.moveTo(12, 19),
        a.lineTo(12, 29),
        a.moveTo(9, 23),
        a.lineTo(12, 19),
        a.lineTo(15, 23),
        a.stroke());
    }
    location(e) {
      let t = [e.x, e.z],
        n = null,
        r = 12;
      for (let e of this.data.features.filter(
        (e) =>
          e.name &&
          [`road`, `path`].includes(e.kind) &&
          t[0] >= e.bounds[0] - 12 &&
          t[0] <= e.bounds[2] + 12 &&
          t[1] >= e.bounds[1] - 12 &&
          t[1] <= e.bounds[3] + 12,
      )) {
        let i =
          e.geometry.type === `LineString`
            ? [e.geometry.coordinates]
            : e.geometry.type === `MultiLineString`
              ? e.geometry.coordinates
              : [];
        for (let a of i)
          for (let i = 1; i < a.length; i++) {
            let o = a[i - 1],
              s = a[i],
              c = s[0] - o[0],
              l = s[1] - o[1],
              u = Math.max(
                0,
                Math.min(
                  1,
                  ((t[0] - o[0]) * c + (t[1] - o[1]) * l) /
                    (c * c + l * l || 1),
                ),
              ),
              d = Math.hypot(t[0] - o[0] - u * c, t[1] - o[1] - u * l);
            d < r && ((n = e), (r = d));
          }
      }
      return n?.name ?? `Исторический центр`;
    }
    makePath(e) {
      let t = new Path2D(),
        n = (e, n) => {
          (e.forEach(([e, n], r) => (r ? t.lineTo(e, n) : t.moveTo(e, n))),
            n && t.closePath());
        };
      return (
        e.type === `Polygon` && e.coordinates.forEach((e) => n(e, !0)),
        e.type === `MultiPolygon` &&
          e.coordinates.forEach((e) => e.forEach((e) => n(e, !0))),
        e.type === `LineString` && n(e.coordinates, !1),
        e.type === `MultiLineString` && e.coordinates.forEach((e) => n(e, !1)),
        t
      );
    }
  },
  mt = `vladikavkaz:tour:v1`;
function ht(e, t) {
  if (!e) return null;
  try {
    let n = JSON.parse(e);
    return n?.schemaVersion !== 1 ||
      n.tourId !== t.id ||
      n.contentVersion !== t.contentVersion ||
      typeof n.active != `boolean` ||
      !Array.isArray(n.visitedIds) ||
      n.visitedIds.length > t.stops.length ||
      !n.visitedIds.every((e, n) => e === t.stops[n].id)
      ? null
      : {
          schemaVersion: 1,
          tourId: t.id,
          contentVersion: t.contentVersion,
          active: n.active,
          visitedIds: [...n.visitedIds],
        };
  } catch {
    return null;
  }
}
var gt = class {
    available;
    storage;
    lastGood = null;
    constructor(e) {
      ((this.storage = e), (this.available = !!e));
    }
    read(e) {
      try {
        let t = this.storage?.getItem(`vladikavkaz:tour:v1`) ?? null,
          n = this.storage?.getItem(`vladikavkaz:tour:v1:backup`) ?? null,
          r = ht(t, e) ?? ht(n, e);
        return ((this.lastGood = r ? JSON.stringify(r) : null), r);
      } catch {
        return ((this.available = !1), null);
      }
    }
    write(e) {
      try {
        if (!this.storage) return;
        let t = JSON.stringify(e);
        (this.lastGood && this.storage.setItem(mt + `:backup`, this.lastGood),
          this.storage.setItem(mt, t),
          (this.lastGood = t));
      } catch {
        this.available = !1;
      }
    }
  },
  _t = class {
    definition;
    active = !1;
    visited = [];
    store;
    listeners = new Set();
    constructor(e, t) {
      ((this.definition = e), (this.store = t));
      let n = t.read(e);
      n && ((this.active = n.active), (this.visited = n.visitedIds));
    }
    get count() {
      return this.visited.length;
    }
    get complete() {
      return this.count === this.definition.stops.length;
    }
    get current() {
      return this.definition.stops[this.count] ?? null;
    }
    get leg() {
      return this.definition.legs[this.count] ?? null;
    }
    get checkpoint() {
      return this.definition.stops[Math.max(0, this.count - 1)] ?? null;
    }
    get storageAvailable() {
      return this.store.available;
    }
    snapshot() {
      return {
        schemaVersion: 1,
        tourId: this.definition.id,
        contentVersion: this.definition.contentVersion,
        active: this.active,
        visitedIds: [...this.visited],
      };
    }
    onChange(e) {
      return (this.listeners.add(e), () => this.listeners.delete(e));
    }
    changed() {
      (this.store.write(this.snapshot()), this.listeners.forEach((e) => e()));
    }
    enable() {
      ((this.active = !0), this.changed());
    }
    disable() {
      ((this.active = !1), this.changed());
    }
    restart() {
      ((this.visited = []), (this.active = !0), this.changed());
    }
    distanceToStop(e) {
      return this.current
        ? Math.hypot(
            this.current.position.x - e.x,
            this.current.position.z - e.z,
          )
        : 1 / 0;
    }
    visit(e, t) {
      let n = this.current;
      return !this.active ||
        !t ||
        !n ||
        this.distanceToStop(e) > n.radius ||
        Math.abs(e.y - n.position.y) > 1.5
        ? null
        : (this.visited.push(n.id), this.changed(), n);
    }
  };
function vt(e, t) {
  let n = 1 / 0,
    r = 0,
    i = 0,
    a = e[0];
  for (let o = 1; o < e.length; o++) {
    let s = e[o - 1],
      c = e[o],
      l = c[0] - s[0],
      u = c[1] - s[1],
      d = Math.max(
        0,
        Math.min(
          1,
          ((t.x - s[0]) * l + (t.z - s[1]) * u) / (l * l + u * u || 1),
        ),
      ),
      f = [s[0] + l * d, s[1] + u * d],
      p = Math.hypot(f[0] - t.x, f[1] - t.z);
    p < n && ((n = p), (r = o - 1), (i = d), (a = f));
  }
  let o = 0;
  for (let t = r + 1; t < e.length; t++)
    o += Math.hypot(
      e[t][0] - (t === r + 1 ? a[0] : e[t - 1][0]),
      e[t][1] - (t === r + 1 ? a[1] : e[t - 1][1]),
    );
  let s = a;
  if (n < 12) {
    let t = e[r + 1] ?? e.at(-1);
    Math.hypot(t[0] - a[0], t[1] - a[1]) < 0.6 &&
      r + 2 < e.length &&
      (t = e[r + 2]);
    let n = Math.hypot(t[0] - a[0], t[1] - a[1]);
    s =
      n > 8
        ? [a[0] + ((t[0] - a[0]) * 8) / n, a[1] + ((t[1] - a[1]) * 8) / n]
        : t;
  }
  return {
    target: s,
    remainingMeters: o + n,
    offRoute: n >= 12,
    distanceFromPath: n,
    segment: r,
    projection: i,
  };
}
var W = (e) => document.getElementById(e),
  yt = class {
    progress;
    root = new a();
    route = new p(
      new le(),
      new m({ color: `#d5ac62`, transparent: !0, opacity: 0.82 }),
    );
    marker = new a();
    playing = !1;
    constructor(e, t) {
      ((this.progress = e),
        (this.root.name = `walking-tour-guidance`),
        this.root.add(this.route, this.marker),
        t.add(this.root));
      let r = new n({ color: `#f0c778` }),
        i = new F(new D(1, 0.055, 6, 32), r);
      ((i.rotation.x = -Math.PI / 2),
        (i.position.y = 0.12),
        this.marker.add(i));
      let a = new F(new b(0.22), r);
      ((a.position.y = 1.5),
        this.marker.add(a),
        e.onChange(() => this.refresh()),
        this.refresh());
    }
    refresh() {
      let e = this.progress,
        t = e.definition;
      ((W(`tour-title`).textContent = t.title),
        (W(`tour-summary`).textContent =
          `${(t.totalLengthMeters / 1e3).toFixed(1).replace(`.`, `,`)} км · ${t.stops.length} остановок`),
        (W(`tour-progress-text`).textContent =
          `Найдено ${e.count} из ${t.stops.length}`),
        (W(`tour-progress`).value = e.count),
        (W(`tour-toggle`).textContent = e.active
          ? `Свободная прогулка`
          : e.complete
            ? `Вернуться на набережную`
            : e.count
              ? `Продолжить маршрут`
              : `Выбрать маршрут`),
        (W(`tour-restart`).hidden = e.count === 0),
        (W(`tour-save-note`).textContent = e.storageAvailable
          ? `Отметки сохраняются в этом браузере.`
          : `Хранилище недоступно; отметки останутся в этой вкладке.`));
      let n = W(`tour-stop-list`);
      (n.replaceChildren(),
        t.stops.forEach((t, r) => {
          let i = document.createElement(`li`),
            a = document.createElement(`span`),
            o = document.createElement(`span`);
          ((a.textContent = r < e.count ? `✓` : String(r + 1)),
            (o.textContent = t.title),
            (i.dataset.visited = String(r < e.count)),
            r === e.count && i.setAttribute(`aria-current`, `step`),
            i.append(a, o),
            n.append(i));
        }),
        this.route.geometry.dispose(),
        (this.route.geometry = new le().setFromPoints(
          (e.leg?.points ?? []).map((e) => new A(e[0], 0.2, e[1])),
        )),
        e.current &&
          this.marker.position.set(
            e.current.position.x,
            0,
            e.current.position.z,
          ),
        (W(`tour-hud-progress`).textContent = `${e.count} / ${t.stops.length}`),
        (W(`tour-hud-title`).textContent =
          e.current?.title ?? `Маршрут пройден`),
        (W(`tour-hud-label`).textContent = e.complete
          ? `ВСЕ ОСТАНОВКИ НАЙДЕНЫ`
          : `СЛЕДУЮЩАЯ ОСТАНОВКА`),
        this.setPlaying(this.playing));
    }
    setPlaying(e) {
      ((this.playing = e),
        (this.root.visible =
          e && this.progress.active && !this.progress.complete),
        (W(`tour-hud`).hidden = !e || !this.progress.active),
        (e && this.progress.active) || (W(`tour-interact`).hidden = !0));
    }
    update(e, t) {
      let n = this.progress;
      if (!this.playing || !n.active) return;
      if (!n.current || !n.leg) {
        ((W(`tour-hud-distance`).textContent =
          `Можно продолжить свободную прогулку`),
          (W(`tour-direction`).hidden = !0),
          (W(`tour-interact`).hidden = !0));
        return;
      }
      let r = vt(n.leg.points, e),
        i = r.target[0] - e.x,
        a = r.target[1] - e.z,
        o = Math.atan2(-i, -a),
        s = n.distanceToStop(e) <= n.current.radius;
      ((W(`tour-direction`).hidden = s),
        (W(`tour-direction`).style.transform =
          `rotate(${(-(o - t) * 180) / Math.PI}deg)`),
        (W(`tour-hud-distance`).textContent = s
          ? `Нажми E, чтобы осмотреть место`
          : r.offRoute
            ? `Вернись к золотой линии`
            : `${Math.max(0, Math.round(r.remainingMeters))} м по маршруту`),
        (W(`tour-interact`).hidden = !s),
        (W(`tour-interact-name`).textContent = n.current.title));
    }
    fillCard(e) {
      let t = this.progress;
      ((W(`place-card-step`).textContent =
        `ОСТАНОВКА ${t.count} / ${t.definition.stops.length}`),
        (W(`place-card-title`).textContent = e.title),
        (W(`place-card-subtitle`).textContent = e.subtitle),
        (W(`place-card-body`).textContent = e.body),
        (W(`place-card-look`).textContent = e.lookFor));
      let n = W(`place-card-source`);
      ((n.href = e.sourceUrl),
        (n.textContent = e.sourceLabel),
        (W(`tour-finished`).hidden = !t.complete),
        (W(`place-card-continue`).textContent = t.complete
          ? `Продолжить прогулку`
          : `Дальше по маршруту`));
    }
  };
function bt(e) {
  let t = Array.from({ length: 6 }, (e, t) => ({
    id: `mira-extra-${t}`,
    kind: `pedestrian`,
    route: `mira`,
    fraction: 0.19 + t * 0.045,
    direction: t % 2 ? 1 : -1,
    speed: 1 + (t % 3) * 0.1,
    seed: 18 + t,
  }));
  return {
    ...e,
    actors: [...e.actors, ...t],
    settings: {
      ...e.settings,
      budgets: {
        ...e.settings.budgets,
        maxPedestrians: e.settings.budgets.maxPedestrians + t.length,
      },
    },
  };
}
var xt = 1.1;
function St(e, t) {
  return !e || t <= 0 ? 0 : Math.max(0, Math.min(1, (15 - t) / xt, t / xt));
}
var Ct = class {
    route;
    distances = [0];
    length;
    constructor(e) {
      this.route = e;
      for (let t = 1; t < e.points.length; t++) {
        let n = e.points[t - 1],
          r = e.points[t];
        this.distances.push(
          this.distances[t - 1] + Math.hypot(r[0] - n[0], r[2] - n[2]),
        );
      }
      this.length = this.distances.at(-1);
    }
    position(e) {
      let t = this.route.closed
          ? ((e % this.length) + this.length) % this.length
          : Math.max(0, Math.min(this.length, e)),
        n = 0,
        r = this.distances.length - 1;
      for (; n + 1 < r;) {
        let e = (n + r) >> 1;
        this.distances[e] <= t ? (n = e) : (r = e);
      }
      let i = this.route.points[n],
        a = this.route.points[n + 1],
        o =
          (t - this.distances[n]) /
          (this.distances[n + 1] - this.distances[n] || 1);
      return {
        x: i[0] + (a[0] - i[0]) * o,
        y: i[1] + (a[1] - i[1]) * o,
        z: i[2] + (a[2] - i[2]) * o,
      };
    }
    sample(e, t = 0, n = 0.4) {
      let r = this.position(e),
        i = this.position(e - n),
        a = this.position(e + n),
        o = Math.atan2(a.x - i.x, a.z - i.z);
      return {
        x: r.x + Math.cos(o) * t,
        y: r.y,
        z: r.z - Math.sin(o) * t,
        yaw: o,
      };
    }
  },
  wt = class {
    distance;
    direction;
    speed = 0;
    waiting = 0;
    travelled = 0;
    stops = [];
    currentStop = null;
    maximum;
    acceleration;
    dwell;
    path;
    constructor(e, t, n, r, i, a) {
      ((this.path = e),
        (this.distance = e.length * t),
        (this.direction = n),
        (this.maximum = r),
        (this.acceleration = i),
        (this.dwell = a));
    }
    setStops(e) {
      this.stops = [...e]
        .filter((e) => e.distance >= 0 && e.distance <= this.path.length)
        .sort((e, t) => e.distance - t.distance);
    }
    get nextStop() {
      return (
        (this.direction > 0 ? this.stops : this.stops.slice().reverse()).find(
          (e) => (e.distance - this.distance) * this.direction > 1e-7,
        ) ?? null
      );
    }
    step(e, t) {
      if (this.waiting > 0) {
        ((this.waiting = Math.max(0, this.waiting - e)),
          (this.speed = 0),
          this.waiting || (this.currentStop = null));
        return;
      }
      let n =
          this.direction > 0 ? this.path.length - this.distance : this.distance,
        r = this.nextStop,
        i = r ? Math.abs(r.distance - this.distance) : 1 / 0,
        a = t
          ? 0
          : this.path.route.closed
            ? this.maximum
            : Math.min(
                this.maximum,
                Math.sqrt(Math.max(0, 2 * this.acceleration * Math.min(n, i))),
              ),
        o = this.speed;
      this.speed += Math.max(
        -this.acceleration * e,
        Math.min(this.acceleration * e, a - this.speed),
      );
      let s = (o + this.speed) * 0.5 * e;
      r && s >= i
        ? ((this.travelled += i),
          (this.distance = r.distance),
          (this.speed = 0),
          (this.waiting = this.dwell),
          (this.currentStop = r),
          ((r.distance===0 || r.distance===this.path.length) && (this.direction *= -1)))
        : ((this.travelled += s),
          (this.distance += s * this.direction),
          this.path.route.closed
            ? (this.distance =
                ((this.distance % this.path.length) + this.path.length) %
                this.path.length)
            : (this.distance >= this.path.length || this.distance <= 0) &&
              ((this.distance = Math.max(
                0,
                Math.min(this.path.length, this.distance),
              )),
              (this.direction = this.direction === 1 ? -1 : 1),
              (this.waiting = this.dwell),
              (this.speed = 0)));
    }
  };
function Tt(e, t, n) {
  return e + Math.max(-n, Math.min(n, t - e));
}
function Et(e, t, n) {
  return e + Math.atan2(Math.sin(t - e), Math.cos(t - e)) * n;
}
function Dt(e, t) {
  let n = t.x - e.x,
    r = t.z - e.z;
  return {
    side: n * Math.cos(e.yaw) - r * Math.sin(e.yaw),
    along: n * Math.sin(e.yaw) + r * Math.cos(e.yaw),
  };
}
var Ot = class {
  actors = [];
  data;
  enabled = !0;
  time = 0;
  tramEnabled = !0;
  world;
  constructor(e, t) {
    ((this.world = e), (this.data = t));
    let n = new Map(t.routes.map((e) => [e.id, new Ct(e)]));
    for (let r of t.actors) {
      let i = n.get(r.route),
        a = new wt(
          i,
          r.fraction,
          r.direction,
          r.speed,
          r.kind === `tram` ? t.settings.tram.acceleration : 3,
          r.kind === `tram` ? 15 : 1.2,
        ),
        o =
          r.kind === `tram`
            ? 0
            : Math.min(0.65, i.route.laneClearance) * r.direction,
        s = i.sample(a.distance, o, r.kind === `tram` ? 3 : 0.4);
      r.kind === `pedestrian` && a.direction < 0 && (s.yaw += Math.PI);
      let c = e.createRigidBody(
          I.RigidBodyDesc.kinematicPositionBased()
            .setTranslation(s.x, s.y + (r.kind === `tram` ? 1.9 : 0.85), s.z)
            .setRotation({
              x: 0,
              y: Math.sin(s.yaw / 2),
              z: 0,
              w: Math.cos(s.yaw / 2),
            }),
        ),
        l =
          r.kind === `tram`
            ? I.ColliderDesc.cuboid(
                t.settings.tram.halfWidth,
                1.35,
                t.settings.tram.halfLength,
              )
            : I.ColliderDesc.capsule(0.55, 0.25),
        u = e.createCollider(l, c);
      this.actors.push({
        spec: r,
        path: i,
        motion: a,
        body: c,
        collider: u,
        pose: s,
        previous: { ...s },
        offset: o,
        avoidanceOffset: null,
        walked: 0,
        stride: 0,
        suppressed: !1,
        waiting: null,
      });
    }
    e.step();
  }
  overlapsPlayer(e, t, n, r = 0.03) {
    if (Math.abs(n.y - (t.y + 0.9)) > 2) return !1;
    if (e.spec.kind === `pedestrian`)
      return Math.hypot(n.x - t.x, n.z - t.z) < 0.25 + 0.32 + r;
    let i = Dt(t, n),
      a = this.data.settings.tram,
      o = Math.max(0, Math.abs(i.side) - a.halfWidth),
      s = Math.max(0, Math.abs(i.along) - a.halfLength);
    return Math.hypot(o, s) < 0.32 + r;
  }
  setEnabled(e, t) {
    this.enabled = e;
    for (let n of this.actors)
      (Object.assign(n.previous, n.pose),
        (n.suppressed = e && this.overlapsPlayer(n, n.pose, t, 0.4)),
        n.body.setEnabled(
          e && !n.suppressed && (n.spec.kind !== `tram` || this.tramEnabled),
        ));
    this.world.step();
  }
  relocatePlayer(e) {
    for (let t of this.actors)
      this.overlapsPlayer(t, t.pose, e, 0.4) &&
        ((t.suppressed = !0), t.body.setEnabled(!1));
  }
  step(e, t) {
    if (this.enabled) {
      this.time += e;
      for (let n of this.actors) {
        if (
          (Object.assign(n.previous, n.pose),
          (n.waiting = null),
          n.spec.kind === `tram` && !this.tramEnabled)
        ) {
          (n.body.setEnabled(!1), (n.waiting = `story-tram`));
          continue;
        }
        if (n.suppressed) {
          if (this.overlapsPlayer(n, n.pose, t, 0.7)) {
            n.waiting = `spawn-clearance`;
            continue;
          }
          ((n.suppressed = !1), n.body.setEnabled(!0));
        }
        let r = n.motion.distance,
          i = n.offset,
          a = n.motion.waiting,
          o = n.motion.currentStop,
          s = !1;
        if (n.spec.kind === `tram`) {
          let e = Dt(n.pose, t),
            r = this.data.settings.tram,
            i = e.along * n.motion.direction,
            a = (n.motion.speed * n.motion.speed) / (2 * r.acceleration);
          ((s =
            Math.abs(e.side) < r.halfWidth + 1 &&
            i > -r.halfLength - 1 &&
            i < r.halfLength + a + 2.3),
            s &&
              ((n.waiting = `player`),
              i < r.halfLength + 1.5 &&
                Math.abs(e.side) < r.halfWidth + 0.6 &&
                (n.motion.speed = 0)));
        } else {
          let r = Dt(n.path.sample(n.motion.distance), t),
            i = r.along * n.motion.direction,
            a = Math.min(0.65, n.path.route.laneClearance) * n.motion.direction;
          ((i < -1.6 || i > 3.5 || Math.abs(r.side) > 3) &&
            (n.avoidanceOffset = null),
            i > -1.2 &&
              i < 2.6 &&
              Math.abs(r.side - n.offset) < 1.05 &&
              (n.avoidanceOffset ??=
                r.side >= 0
                  ? -n.path.route.laneClearance
                  : n.path.route.laneClearance));
          let o = n.avoidanceOffset ?? a;
          ((s = i > -1.2 && i < 2.6 && Math.abs(r.side - n.offset) < 1),
            (n.waiting = s ? `player` : null),
            (n.offset = Tt(n.offset, o, e * 0.85)));
          let c = n.path.sample(
            n.motion.distance +
              n.motion.direction * (n.motion.speed * 0.9 + 0.5),
            n.offset,
          );
          this.actors.some(
            (e) =>
              e !== n &&
              !e.suppressed &&
              e.spec.kind === `pedestrian` &&
              Math.hypot(c.x - e.pose.x, c.z - e.pose.z) < 0.9,
          ) && ((s = !0), (n.waiting = `pedestrian`));
        }
        n.motion.step(e, residentStep(n,e)||s);
        let c = n.path.sample(
          n.motion.distance,
          n.offset,
          n.spec.kind === `tram` ? 3 : 0.4,
        );
        n.spec.kind === `pedestrian` &&
          (c.yaw = Et(
            n.pose.yaw,
            c.yaw + (n.motion.direction < 0 ? Math.PI : 0),
            Math.min(1, e * 5),
          ));
        let l =
          n.spec.kind === `pedestrian` &&
          this.actors.some(
            (e) =>
              e !== n &&
              !e.suppressed &&
              e.spec.kind === `pedestrian` &&
              Math.hypot(c.x - e.pose.x, c.z - e.pose.z) < 0.58,
          );
        this.overlapsPlayer(n, c, t, 0.055) || l
          ? ((n.motion.distance = r),
            (n.motion.speed = 0),
            (n.motion.waiting = a),
            (n.motion.currentStop = o),
            (n.offset = i),
            (n.waiting = l ? `pedestrian` : `player`))
          : Object.assign(n.pose, c);
        let u = Math.hypot(n.pose.x - n.previous.x, n.pose.z - n.previous.z);
        ((n.walked += u),
          (n.stride = Tt(n.stride, Math.min(1, u / e), e * 5)),
          n.body.setNextKinematicTranslation({
            x: n.pose.x,
            y: n.pose.y + (n.spec.kind === `tram` ? 1.9 : 0.85),
            z: n.pose.z,
          }),
          n.body.setNextKinematicRotation({
            x: 0,
            y: Math.sin(n.pose.yaw / 2),
            z: 0,
            w: Math.cos(n.pose.yaw / 2),
          }),
          n.motion.waiting > 0 && (n.waiting = `stop`));
      }
    }
  }
  snapshot() {
    return {
      enabled: this.enabled,
      time: Number(this.time.toFixed(2)),
      pedestrians: this.actors.filter((e) => e.spec.kind === `pedestrian`)
        .length,
      trams: this.actors.filter((e) => e.spec.kind === `tram`).length,
      actors: this.actors.map((e) => ({
        id: e.spec.id,
        kind: e.spec.kind,
        x: Number(e.pose.x.toFixed(3)),
        y: Number(e.pose.y.toFixed(3)),
        z: Number(e.pose.z.toFixed(3)),
        yaw: Number(e.pose.yaw.toFixed(3)),
        speed: Number(e.motion.speed.toFixed(3)),
        distance: Number(e.motion.distance.toFixed(2)),
        walked: Number(e.walked.toFixed(2)),
        direction: e.motion.direction,
        waiting: e.waiting,
        suppressed: e.suppressed,
      })),
    };
  }
};
var At = class {
    simulation;
    root = new a();
    people;
    shoes;
    tram = kt();
    temp = new te();
    colors = new Map();
    visiblePeople = 0;
    tramVisible = !1;
    stepMilliseconds = 0;
    renderMilliseconds = 0;
    crowdTriangles;
    constructor(r, i, o) {
      let s = populate(bt(i),i.center);
      
      ((this.simulation = new Ot(r, s)),
        (this.root.name = `city-activity`),
        o.add(this.root));
      this.fleet=this.simulation.actors.filter(e=>e.spec.kind==='tram');
      for(const [index,l] of this.fleet.entries()){
       l.car=index?kt():this.tram;
       this.root.add(l.car.root);
       const u = [
          ['gau','Горский ГАУ',-1099],
          [`kirova`, `Кирова`, -1020],
          [`dzhanaeva`, `Джанаева`, -860],
          [`theatre`, `Театральная площадь`, -630],
          [`imperial`, `Империал`, -445],
          [`museum`, `Национальный музей`, -315],
          ['freedom','Площадь Свободы',-53],
        ].map(([e, t, n]) => {
          let r = 1 / 0,
            i = 0;
          return (
            l.path.route.points.forEach((e, t) => {
              let a = Math.abs(e[2] - n);
              a < r && ((r = a), (i = l.path.distances[t]));
            }),
            { id: e, name: t, distance: i }
          );
        });
      l.motion.setStops(u);
      let d = new a();
      ((d.name = `tram-stop-signs`), o.add(d));
      let f = new c({ color: `#52685d`, roughness: 0.8 });
      for (let t of u) {
        let r = l.path.sample(t.distance, index?3.3:-3.3, 3),
          i = new a();
        (i.position.set(r.x, r.y, r.z), (i.rotation.y = r.yaw));
        let o = new F(new ae(0.065, 0.08, 2.8, 6), f);
        ((o.position.y = 1.4), i.add(o));
        let s = document.createElement(`canvas`);
        ((s.width = 512), (s.height = 128));
        let c = s.getContext(`2d`);
        ((c.fillStyle = `#245c8b`),
          c.fillRect(0, 0, 512, 128),
          (c.fillStyle = `#fff9df`),
          (c.font = `bold 34px Arial`),
          (c.textAlign = `center`),
          c.fillText(`ТРАМВАЙ`, 256, 42),
          (c.font = `bold 29px Arial`),
          c.fillText(t.name, 256, 90, 490));
        let u = new Ce(s);
        u.colorSpace = e;
        let p = new F(new j(3.3, 0.83), new n({ map: u, side: 2 }));
        ((p.position.y = 2.65), i.add(p), d.add(i));
      }
      }
      this.crowdTriangles=0;
    }
    setEnabled(e, t) {
      (this.simulation.setEnabled(e, t), (this.root.visible = e));
    }
    setTramEnabled(e) {
      this.simulation.tramEnabled = e;
      for (const t of this.fleet)
      t.body.setEnabled(e && this.simulation.enabled && !t.suppressed);
    }
    relocatePlayer(e) {
      this.simulation.relocatePlayer(e);
    }
    get tramLightingPose() {
      let e = this.tram.root.position;
      return {
        x: e.x,
        y: e.y,
        z: e.z,
        yaw: this.tram.root.rotation.y,
        enabled: this.simulation.enabled && this.tram.root.visible,
      };
    }
    step(e, t) {
      if (!this.simulation.enabled) {
        this.stepMilliseconds = 0;
        return;
      }
      let n = performance.now();
      (this.simulation.step(e, t),
        (this.stepMilliseconds +=
          (performance.now() - n - this.stepMilliseconds) * 0.08));
    }
    color(e) {
      return (
        this.colors.has(e) || this.colors.set(e, new S(e)),
        this.colors.get(e)
      );
    }
    render(e, t, n, r = !1) {
      if (!this.simulation.enabled) {
        ((this.visiblePeople = 0),
          (this.tramVisible = !1),
          (this.renderMilliseconds = 0));
        return;
      }
      let i = performance.now(),
        a = 0,
        o = 0;
      ((this.visiblePeople = 0), (this.tramVisible = !1));
      for (let i of this.simulation.actors) {
        let u = {
            x: f.lerp(i.previous.x, i.pose.x, e),
            y: f.lerp(i.previous.y, i.pose.y, e),
            z: f.lerp(i.previous.z, i.pose.z, e),
            yaw: Et(i.previous.yaw, i.pose.yaw, e),
          },
          d = Math.hypot(t.x - u.x, t.z - u.z),
          p =
            !i.suppressed &&
            n({ x: u.x, y: u.y, z: u.z }) &&
            d <
              (i.spec.kind === `tram`
                ? this.simulation.data.settings.behaviour.visibleTramRadius
                : this.simulation.data.settings.behaviour
                    .visiblePedestrianRadius);
        if (i.spec.kind === `tram`) {
          const car=i.car;
          car.root.visible=p && this.simulation.tramEnabled;
          if(car.root.visible){
            this.tramVisible=true;
            car.root.position.set(u.x,u.y+.112,u.z);
            car.root.rotation.y=u.yaw;
            car.updateWheels(i.motion.distance,i.motion.direction);
            car.updateDoors(St(i.motion.currentStop,i.motion.waiting));
          }
          continue;
        }
        if(p)this.visiblePeople++;
        const dist=Math.max(0,i.walked-(1-e)*Math.hypot(i.pose.x-i.previous.x,i.pose.z-i.previous.z));
        if(i.spec.featured)resident(this.root,i,u,p,r,dist,this.simulation.time);
        else pedestrian(this.root,i,u,p,r,dist,this.simulation.time,d);
      }
      this.renderMilliseconds+=(performance.now()-i-this.renderMilliseconds)*.08;
    }
    snapshot() {
      return {
        ...this.simulation.snapshot(),
        visiblePedestrians: this.visiblePeople,
        tramVisible: this.tramVisible,
        stepMilliseconds: Number(this.stepMilliseconds.toFixed(3)),
        renderMilliseconds: Number(this.renderMilliseconds.toFixed(3)),
        tramTriangles: this.tram.triangles,
        pedestrianTriangles: this.crowdTriangles,
      };
    }
  };
function Mt(e, t, n) {
  return {
    x: e.x + Math.cos(e.yaw) * t + Math.sin(e.yaw) * n,
    y: e.y + 0.9,
    z: e.z - Math.sin(e.yaw) * t + Math.cos(e.yaw) * n,
  };
}
function Nt(e, t, n, r, i) {
  let a = n.x - t.x,
    o = n.z - t.z,
    s = a * Math.sin(t.yaw) + o * Math.cos(t.yaw),
    c = i ?? jt.reduce((e, t) => (Math.abs(e - s) < Math.abs(t - s) ? e : t)),
    l = Mt(t, r * 1.9, c),
    u = Mt(t, r * 0.85, c),
    d = e === `board` ? [{ ...n }, l, u] : [u, l, Mt(t, r * 3.2, c)],
    f = d
      .slice(1)
      .reduce((e, t, n) => e + Math.hypot(t.x - d[n].x, t.z - d[n].z), 0);
  return {
    kind: e,
    points: d,
    duration: Math.max(1.3, f / 2.5),
    elapsed: 0,
    door: c,
    side: r,
  };
}
function Pt(e) {
  let [t, n, r] = e.points,
    i = Math.hypot(n.x - t.x, n.z - t.z),
    a = Math.hypot(r.x - n.x, r.z - n.z),
    o = (i + a) * Math.max(0, Math.min(1, e.elapsed / e.duration)),
    s = o < i && i > 0,
    c = s ? t : n,
    l = s ? n : r,
    u = s ? i : a,
    d = u > 0 ? (s ? o : o - i) / u : 1;
  return {
    x: c.x + (l.x - c.x) * d,
    y: c.y + (l.y - c.y) * d,
    z: c.z + (l.z - c.z) * d,
  };
}
function Ft(e, t, n, r = 0.12) {
  let i = Math.hypot(e, t),
    a = Math.min(1, i / Math.max(1, n));
  if (a <= r || !i) return { x: 0, y: 0 };
  let o = (a - r) / (1 - r) / i;
  return { x: e * o, y: t * o };
}
function It(e, t, n) {
  let r = document.documentElement,
    i = document.getElementById(`touch-stick`),
    a = document.getElementById(`touch-knob`),
    o = document.getElementById(`touch-action`),
    s = matchMedia(`(any-pointer: coarse)`),
    c = null,
    l = null,
    u = { x: 0, y: 0 },
    d = () => {
      (s.matches || navigator.maxTouchPoints > 0) &&
        r.classList.add(`touch-ui`);
    };
  (d(), s.addEventListener(`change`, d));
  function f(e = !0) {
    if (e) {
      let e = l;
      ((l = null),
        e !== null && o.hasPointerCapture(e) && o.releasePointerCapture(e));
    }
    let t = c;
    ((c = null),
      (u = { x: 0, y: 0 }),
      (a.style.transform = `translate(0px,0px)`),
      t !== null && i.hasPointerCapture(t) && i.releasePointerCapture(t));
  }
  function p(e) {
    let t = i.getBoundingClientRect(),
      n = e.clientX - t.left - t.width / 2,
      r = e.clientY - t.top - t.height / 2,
      o = t.width * 0.32,
      s = Math.min(1, o / (Math.hypot(n, r) || 1));
    ((u = Ft(n, r, o)),
      (a.style.transform = `translate(${n * s}px,${r * s}px)`));
  }
  (i.addEventListener(`pointerdown`, (n) => {
    c === null &&
      e() &&
      t() &&
      n.button === 0 &&
      (n.preventDefault(), (c = n.pointerId), i.setPointerCapture(c), p(n));
  }),
    i.addEventListener(`pointermove`, (n) => {
      n.pointerId === c && (n.preventDefault(), !e() || !t() ? f() : p(n));
    }));
  for (let e of [`pointerup`, `pointercancel`, `lostpointercapture`])
    i.addEventListener(e, (e) => {
      e.pointerId === c && f(!1);
    });
  (o.addEventListener(`pointerdown`, (t) => {
    t.button === 0 &&
      !o.disabled &&
      l === null &&
      e() &&
      (t.preventDefault(), (l = t.pointerId), o.setPointerCapture(t.pointerId));
  }),
    o.addEventListener(`pointerup`, (t) => {
      t.pointerId === l &&
        (t.preventDefault(),
        (l = null),
        setTimeout(() => {
          e() && !o.disabled && n();
        }, 0));
    }));
  for (let e of [`pointercancel`, `lostpointercapture`])
    o.addEventListener(e, (e) => {
      e.pointerId === l && (l = null);
    });
  return (
    o.addEventListener(`click`, (t) => {
      (t.preventDefault(),
        t.stopPropagation(),
        t.detail === 0 && e() && !o.disabled && n());
    }),
    window.addEventListener(`pointerdown`, (e) => {
      e.pointerType === `touch` && r.classList.add(`touch-ui`);
    }),
    window.addEventListener(`blur`, () => f()),
    window.addEventListener(`resize`, () => f()),
    document.addEventListener(`visibilitychange`, () => {
      document.hidden && f();
    }),
    {
      read: () => u,
      reset: f,
      setAction(e, n) {
        (o.textContent !== e && (o.textContent = e),
          (o.disabled = !n),
          i.setAttribute(`aria-disabled`, String(!t())));
      },
    }
  );
}
var Lt = [
  {
    id: `azamat`,
    name: `Азамат`,
    role: `Любит прогулки по площади`,
    z: -608,
    offset: -1.4,
    color: `#557f86`,
    greeting: `Привет! Я Азамат. Люблю гулять здесь и замечать детали. Куда отправимся?`,
    topics: [
      [
        `Как появился проспект?`,
        `В 1861 году начались работы по устройству дороги и бульвара на Дворянской улице. Позже она стала Александровским проспектом, а название «проспект Мира» получила в 1961 году.`,
        `«Аудиогид», раздел «Проспект Мира», по материалам Феликса Киреева и Марины Плиевой.`,
      ],
      [
        `Что посмотреть на площади?`,
        `Обрати внимание на арочные окна и скруглённый угол «Александровского». Потом можно пройти к памятнику и фонтану.`,
      ],
      [
        `Как сесть в трамвай?`,
        `Подойди к остановке, дождись открытых дверей и выбери «Сесть». В поездке можно попросить выйти на следующей остановке.`,
      ],
    ],
  },
  {
    id: `zarina`,
    name: `Зарина`,
    role: `Художница на прогулке`,
    z: -657,
    offset: 1.3,
    color: `#b76d62`,
    greeting: `Здравствуй! Я Зарина. Собираю в блокноте окна и балконы — у каждого дома свой характер.`,
    topics: [
      [
        `Как замечать архитектуру?`,
        `Выбери одну деталь — арку, карниз или балкон — и сравни её у соседних домов. Так проще заметить их характер.`,
      ],
      [
        `Что ты рисуешь?`,
        `Сегодня пробую быстрые зарисовки: сначала силуэт крыши и цвет стены, потом тени и мелкие детали.`,
      ],
    ],
  },
  {
    id: `soslan`,
    name: `Сослан`,
    role: `Студент с фотоаппаратом`,
    z: -695,
    offset: -1.3,
    color: `#758855`,
    greeting: `Привет, я Сослан. Вышел пройтись и поснимать проспект. Знакомый дом выглядит иначе с другого ракурса.`,
    topics: [
      [
        `Где искать хороший ракурс?`,
        `Попробуй встать у поперечной дорожки: в кадр попадут и аллея, и фасады. Камеру можно повернуть кнопками или перетянуть её значок.`,
      ],
      [
        `Пешком или на трамвае?`,
        `Пешком удобно разглядывать детали, а из трамвая — наблюдать, как меняется проспект. Можно выйти на следующей остановке.`,
      ],
    ],
  },
  {
    id: `bella`,
    name: `Белла`,
    role: `Любит неспешные прогулки`,
    z: -570,
    offset: 1.3,
    color: `#9175a0`,
    greeting: `Добрый день! Я Белла. Остановилась немного отдохнуть и полюбоваться проспектом. Как ваша прогулка?`,
    topics: [
      [
        `Что тебе здесь нравится?`,
        `Деревья, скамейки, разговоры и звон трамвая. Иногда достаточно просто пройти одну остановку пешком.`,
      ],
      [
        `Как вернуться к площади?`,
        `Следуйте по аллее или нажмите кнопку «На площадь». В трамвае можно выйти на одной из ближайших остановок.`,
      ],
    ],
  },
];
function Rt(e, t, n) {
  let r = e instanceof Ct ? e : new Ct(e),
    i = 1 / 0,
    a = 0;
  r.route.points.forEach((e, n) => {
    let o = Math.abs(e[2] - t);
    o < i && ((i = o), (a = r.distances[n]));
  });
  let o = r.sample(a, n, 1);
  return { x: o.x, y: o.y + 0.9, z: o.z };
}
function zt(e, t, n = 4.8) {
  let r = null,
    i = n;
  for (let n of e) {
    let e = Math.hypot(n.position.x - t.x, n.position.z - t.z);
    e <= i && Math.abs(n.position.y - t.y) < 2.5 && ((i = e), (r = n));
  }
  return r;
}
function Bt(e) {
  let t = [];
  function n(e, n, r, i, a) {
    e.translate(n, r, i);
    let o = e.index ? e.toNonIndexed() : e,
      s = new S(a),
      c = new Uint8Array(o.getAttribute(`position`).count * 3);
    for (let e = 0; e < c.length; e += 3)
      ((c[e] = Math.round(s.r * 255)),
        (c[e + 1] = Math.round(s.g * 255)),
        (c[e + 2] = Math.round(s.b * 255)));
    (o.setAttribute(`color`, new T(c, 3, !0)),
      t.push(o),
      o !== e && e.dispose());
  }
  (n(new O(0.23, 0.38, 3, 7), 0, 1.04, 0, e),
    n(new w(0.22, 9, 7), 0, 1.67, 0, `#d6aa85`),
    n(
      new w(0.225, 9, 6, 0, Math.PI * 2, 0, Math.PI * 0.46),
      0,
      1.72,
      -0.015,
      `#4b3e35`,
    ));
  for (let t of [-1, 1])
    (n(new O(0.09, 0.43, 3, 6), t * 0.12, 0.43, 0, `#435259`),
      n(new M(0.2, 0.13, 0.3), t * 0.12, 0.08, 0.055, `#e0d6c1`),
      n(new O(0.075, 0.35, 3, 6), t * 0.29, 1.08, 0, e),
      n(new w(0.075, 7, 5), t * 0.3, 0.82, 0, `#d6aa85`));
  let r = Ee(t, !1);
  t.forEach((e) => e.dispose());
  let i = new F(r, new c({ vertexColors: !0, roughness: 0.86 }));
  return ((i.castShadow = !0), (i.receiveShadow = !0), i);
}
var Vt = class {
    entries = [];
    near = null;
    dialog = document.getElementById(`npc-dialog`);
    prompt = document.getElementById(`npc-prompt`);
    reduced = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    hooks;
    constructor(t, n, r, i) {
      this.hooks = i;
      let o = new Ct(t);
      for (let t of Lt) {
        let i = Rt(o, t.z, t.offset),
          s = new a(),
          c = Bt(t.color);
        (c.scale.setScalar(1.75),
          s.add(c),
          s.position.set(i.x, i.y - 0.9, i.z),
          (s.name = `npc-` + t.id));
        let l = document.createElement(`canvas`);
        ((l.width = 256), (l.height = 80));
        let u = l.getContext(`2d`);
        ((u.fillStyle = `#1c4942`),
          u.beginPath(),
          u.roundRect(4, 5, 248, 65, 16),
          u.fill(),
          (u.fillStyle = `#f9e4b6`),
          (u.font = `bold 34px Arial`),
          (u.textAlign = `center`),
          (u.textBaseline = `middle`),
          u.fillText(`•••  ` + t.name, 128, 39, 235));
        let d = new Ce(l);
        d.colorSpace = e;
        let f = new De(new se({ map: d, transparent: !0, depthWrite: !1 }));
        ((f.position.y = 4.35),
          f.scale.set(5.3, 1.65, 1),
          s.add(f),
          n.add(s),
          r.createCollider(
            I.ColliderDesc.capsule(0.55, 0.32).setTranslation(i.x, i.y, i.z),
          ),
          this.entries.push({
            spec: t,
            position: i,
            root: s,
            person: c,
            label: f,
          }));
      }
      (document
        .getElementById(`npc-close`)
        .addEventListener(`click`, () => this.close()),
        this.dialog.addEventListener(`cancel`, (e) => {
          (e.preventDefault(), this.close());
        }));
    }
    update(e, t, n, r, i) {
      ((this.near = t && r ? zt(this.entries, e) : null),
        (this.prompt.hidden = !this.near),
        this.near &&
          (document.getElementById(`npc-prompt-name`).textContent =
            `Поговорить: ` + this.near.spec.name));
      for (let r of this.entries) {
        let a = Math.hypot(e.x - r.position.x, e.z - r.position.z);
        ((r.root.visible = a < 125),
          r.root.scale.setScalar(i ? 1 : 1 / 1.75),
          (r.label.visible = a < 65),
          t &&
            a < 10 &&
            (r.person.rotation.y = Math.atan2(
              e.x - r.position.x,
              e.z - r.position.z,
            )),
          (r.person.position.y =
            t && !this.reduced && a < 65
              ? Math.sin(n * 0.0018 + r.position.x) * 0.025
              : 0));
      }
    }
    get nearby() {
      return this.near?.spec.name ?? null;
    }
    interact() {
      let e = this.near;
      if (!e || this.dialog.open) return !1;
      (frameSubject(this.dialog,e.position,true),(this.near = null),
        (this.prompt.hidden = !0),
        (document.getElementById(`npc-name`).textContent = e.spec.name),
        (document.getElementById(`npc-role`).textContent =
          e.spec.role + ` · вымышленный персонаж`));
      let t = document.getElementById(`npc-text`);
      t.textContent = e.spec.greeting;
      let n = document.getElementById(`npc-reference`);
      ((n.hidden = !0), (n.textContent = ``));
      let r = document.getElementById(`npc-topics`);
      r.replaceChildren();
      for (let [i, a, o] of e.spec.topics) {
        let e = document.createElement(`button`);
        ((e.type = `button`),
          (e.className = `story-choice`),
          (e.textContent = i),
          e.addEventListener(`click`, () => {
            ((t.textContent = a),
              (n.textContent = o ? `Источник: ` + o : ``),
              (n.hidden = !o));
          }),
          r.append(e));
      }
      return (
        this.hooks.open(),
        this.dialog.showModal(),
        r.querySelector(`button`)?.focus(),
        !0
      );
    }
    close() {
      this.dialog.open && (this.dialog.close(), this.hooks.close());
    }
    snapshot() {
      return {
        near: this.near?.spec.id ?? null,
        dialogOpen: this.dialog.open,
        people: this.entries.map((e) => ({
          id: e.spec.id,
          name: e.spec.name,
          position: e.position,
          visible: e.root.visible,
        })),
      };
    }
  },
  Ht = { x: 0, y: 0.9, z: 32 },
  G = 1 / 60,
  Ut = 0.76,
  Wt = class {
    body;
    collider;
    previous;
    current;
    spawn;
    controller;
    world;
    velocity = { x: 0, y: 0, z: 0 };
    jumpPrep=0;
    jumpOrigin=null;
    tramCollider = null;
    constructor(e, t = Ht) {
      ((this.world = e),
        (this.spawn = { ...t }),
        (this.previous = { ...t }),
        (this.current = { ...t }),
        (this.body = e.createRigidBody(
          I.RigidBodyDesc.kinematicPositionBased().setTranslation(
            t.x,
            t.y,
            t.z,
          ),
        )),
        (this.collider = e.createCollider(
          I.ColliderDesc.capsule(0.55, 0.32),
          this.body,
        )),
        (this.controller = e.createCharacterController(0.02)),
        this.controller.enableAutostep(0.28, 0.2, !1),
        this.controller.enableSnapToGround(0.25),
        this.controller.setMaxSlopeClimbAngle(Math.PI / 4),
        this.controller.setMinSlopeSlideAngle(Math.PI / 3),
        e.step());
    }
    setTramCollider(e) {
      this.tramCollider = e;
    }
    step(e) {
      Object.assign(this.previous, this.current);
      if(e.jump&&this.grounded&&!this.jumpPrep&&this.jumpOrigin===null)this.jumpPrep=9;
      if(this.jumpPrep&&!--this.jumpPrep&&this.grounded){this.velocity.y=5.95;this.jumpOrigin=this.current.y}
      let t = Math.hypot(e.forward, e.right),
        n = t > 1 ? 1 / t : 1,
        r = e.sprint ? 7 : 4.2,
        i = e.forward * n * r,
        a = e.right * n * r,
        o = -Math.sin(e.yaw) * i + Math.cos(e.yaw) * a,
        s = -Math.cos(e.yaw) * i - Math.sin(e.yaw) * a,
        c = 1 - Math.exp(-(e.hero&&t===0?10:16) * G);
      ((this.velocity.x += (o - this.velocity.x) * c),
        (this.velocity.z += (s - this.velocity.z) * c),
        (this.velocity.y = Math.max(this.velocity.y - 18 * G, -30)));
      let l = this.tramCollider,
        u = l?.isEnabled() ? this.collider.contactCollider(l, 0.2) : null,
        d = !1;
      if (u && u.distance <= 0.2 && t > 0) {
        let e = u.normal1.x,
          t = u.normal1.z,
          n = e * e + t * t;
        if (n > 0.25 && o * e + s * t <= 0.001) {
          let r = (this.velocity.x * e + this.velocity.z * t) / n;
          (r > 0 && ((this.velocity.x -= e * r), (this.velocity.z -= t * r)),
            (d = !0));
        }
      }
      this.controller.computeColliderMovement(
        this.collider,
        {
          x: this.velocity.x * G,
          y: this.velocity.y * G,
          z: this.velocity.z * G,
        },
        void 0,
        void 0,
        d ? (e) => e.handle !== l.handle : void 0,
      );
      let f = this.controller.computedMovement(),
        p = this.body.translation();
      (this.body.setNextKinematicTranslation({
        x: p.x + f.x,
        y: p.y + f.y,
        z: p.z + f.z,
      }),
        this.velocity.y>0&&f.y<this.velocity.y*G*.4&&(this.velocity.y=0),
        this.controller.computedGrounded() && this.velocity.y<=0 && (this.velocity.y = 0,this.jumpOrigin=null),
        this.world.step(),
        Object.assign(this.current, this.body.translation()),
        (this.current.y < -10 || !Number.isFinite(this.current.y)) &&
          this.reset());
    }
    stop() {
      ((this.velocity.x = 0),
        (this.velocity.z = 0),
        Object.assign(this.previous, this.current));
    }
    reset() {
      this.teleport(this.spawn);
    }
    teleport(e) {
      this.jumpOrigin=null;this.jumpPrep=0;
      ((this.velocity = { x: 0, y: 0, z: 0 }),
        this.body.setTranslation(e, !0),
        this.body.setNextKinematicTranslation(e),
        Object.assign(this.previous, e),
        Object.assign(this.current, e));
    }
    get grounded() {
      return this.controller.computedGrounded();
    }
  },
  Gt = `vladikavkaz:settings:v1`,
  Kt = Object.freeze({
    version: 1,
    volume: 0.8,
    muted: !1,
    sensitivity: 1,
    weather: "clear",
    quality: `balanced`,
  });
function qt(e) {
  if (!e) return null;
  try {
    let t = JSON.parse(e);
    return t.version !== 1 ||
      typeof t.volume != `number` ||
      !Number.isFinite(t.volume) ||
      t.volume < 0 ||
      t.volume > 1 ||
      typeof t.muted != `boolean` ||
      typeof t.sensitivity != `number` ||
      !Number.isFinite(t.sensitivity) ||
      t.sensitivity < 0.4 ||
      t.sensitivity > 1.8 ||
      ![`low`, `balanced`, `high`].includes(t.quality)
      ? null
      : {
          version: 1,
          volume: t.volume,
          muted: t.muted,
          sensitivity: t.sensitivity,
          weather: ["rain","snow"].includes(t.weather)?t.weather:"clear",
          quality: t.quality,
        };
  } catch {
    return null;
  }
}
var Jt = class {
  value = { ...Kt };
  available = !0;
  storage;
  lastGood = null;
  listeners = new Set();
  constructor(e) {
    if (((this.storage = e), !e)) this.available = !1;
    else
      try {
        let t = e.getItem(Gt),
          n = e.getItem(Gt + `:backup`),
          r = qt(t) ?? qt(n);
        r && ((this.value = r), (this.lastGood = JSON.stringify(r)));
      } catch {
        this.available = !1;
      }
  }
  subscribe(e) {
    return (this.listeners.add(e), () => this.listeners.delete(e));
  }
  update(e, t = !0) {
    let n = qt(JSON.stringify({ ...this.value, ...e }));
    if (n) {
      if (((this.value = n), t && this.storage))
        try {
          this.lastGood && this.storage.setItem(Gt + `:backup`, this.lastGood);
          let e = JSON.stringify(n);
          (this.storage.setItem(Gt, e), (this.lastGood = e));
        } catch {
          this.available = !1;
        }
      this.listeners.forEach((e) => e());
    }
  }
  reset() {
    this.update({ ...Kt });
  }
};
function Yt(e, t) {
  return {
    pixelRatio:
      e === `low` ? Math.min(t, 1) * 0.8 : Math.min(t, e === `high` ? 2 : 1.5),
    shadows: e !== `low`,
    shadowSize: e === `high` ? 4096 : 2048,
  };
}
function Xt(e) {
  return e <= 0 ? 0 : 10 ** ((-40 * (1 - Math.min(1, e))) / 20);
}
var Zt = class {
  audio;
  dialog = document.getElementById(`walk-settings`);
  openButton = document.getElementById(`settings-open`);
  constructor(e, t, n) {
    this.audio = t;
    let r = (e) => document.getElementById(e),
      i = r(`settings-volume`),
      a = r(`settings-muted`),
      o = r(`settings-sensitivity`),
      s = r(`settings-quality`),
      c = r(`settings-test`),
      l = () => {
        let n = e.value;
        ((i.value = String(Math.round(n.volume * 100))),
          (a.checked = n.muted),
          (o.value = String(n.sensitivity)),
          (r("settings-weather").value = n.weather),
          (s.value = n.quality),
          (r(`volume-value`).textContent = Math.round(n.volume * 100) + `%`),
          (r(`sensitivity-value`).textContent =
            n.sensitivity.toFixed(2).replace(`.`, `,`) + `×`),
          (r(`settings-save-note`).textContent = e.available
            ? `Погода, звук, чувствительность мыши и качество графики сохраняются в этом браузере.`
            : `Хранилище недоступно. Настройки действуют до закрытия страницы.`),
          (r(`settings-audio-status`).textContent = t.status()),
          (c.disabled = n.muted || n.volume === 0));
      };
    (e.subscribe(l),
      t.onStatus(l),
      l(),
      (this.openButton.disabled = !1),
      this.openButton.addEventListener(`click`, () => n()));
    for (let t of [`input`, `change`])
      (i.addEventListener(t, () =>
        e.update({ volume: Number(i.value) / 100 }, t === `change`),
      ),
        o.addEventListener(t, () =>
          e.update({ sensitivity: Number(o.value) }, t === `change`),
        ));
    (a.addEventListener(`change`, () => e.update({ muted: a.checked })),
      s.addEventListener(`change`, () => e.update({ quality: s.value })),
      r("settings-weather").addEventListener("change", ev=>e.update({weather:ev.target.value})),
      c.addEventListener(`click`, () => t.preview()),
      r(`settings-reset`).addEventListener(`click`, () => e.reset()),
      r(`settings-close`).addEventListener(`click`, () => this.close()),
      this.dialog.addEventListener(`cancel`, (e) => {
        (e.preventDefault(), this.close());
      }));
  }
  show() {
    this.dialog.open ||
      (this.dialog.showModal(),
      document.getElementById(`settings-volume`).focus({ preventScroll: !0 }));
  }
  close() {
    (this.audio.cancelPreview(),
      this.dialog.close(),
      this.openButton.focus({ preventScroll: !0 }));
  }
};
function Qt(e, t, n) {
  let r = { x: e[0][0], z: e[0][1], distance: 1 / 0 };
  for (let i = 1; i < e.length; i++) {
    let a = e[i - 1],
      o = e[i],
      s = o[0] - a[0],
      c = o[1] - a[1],
      l = Math.max(
        0,
        Math.min(1, ((t - a[0]) * s + (n - a[1]) * c) / (s * s + c * c || 1)),
      ),
      u = a[0] + s * l,
      d = a[1] + c * l,
      f = Math.hypot(t - u, n - d);
    f < r.distance && (r = { x: u, z: d, distance: f });
  }
  return r;
}
function $t(e, t, n) {
  let r = !1;
  for (let i = 0, a = e.length - 1; i < e.length; a = i++) {
    let o = e[i],
      s = e[a];
    o[1] > n != s[1] > n &&
      t < ((s[0] - o[0]) * (n - o[1])) / (s[1] - o[1]) + o[0] &&
      (r = !r);
  }
  return r;
}
function en(e, t, n) {
  return (
    e.type === `Polygon`
      ? [e.coordinates]
      : e.type === `MultiPolygon`
        ? e.coordinates
        : []
  ).some((e) => $t(e[0], t, n) && !e.slice(1).some((e) => $t(e, t, n)));
}
var tn = class {
    river;
    cells = new Map();
    constructor(e) {
      let t = e.features.find(
        (e) =>
          e.kind === `waterway` &&
          e.tags.waterway === `river` &&
          e.name === `Терек`,
      );
      if (!t || t.geometry.type !== `LineString`)
        throw Error(`OSM Terek line missing`);
      this.river = t.geometry.coordinates;
      for (let t of e.features)
        if (t.id !== "way/499031195" && [`road`, `path`, `plaza`, `park`].includes(t.kind)) {
          let e = t.bounds,
            n = (t.width?.meters ?? 0) / 2 + 2;
          for (
            let r = Math.floor((e[0] - n) / 40);
            r <= Math.floor((e[2] + n) / 40);
            r++
          )
            for (
              let i = Math.floor((e[1] - n) / 40);
              i <= Math.floor((e[3] + n) / 40);
              i++
            ) {
              let e = r + `:` + i;
              (this.cells.has(e) || this.cells.set(e, []),
                this.cells.get(e).push(t));
            }
        }
    }
    surface(e, t) {
      let n =
          this.cells.get(Math.floor(e / 40) + `:` + Math.floor(t / 40)) ?? [],
        r = !1,
        i = null,
        a = 1 / 0;
      for (let o of n) {
        if (o.kind === `park`) {
          r ||= en(o.geometry, e, t);
          continue;
        }
        let n = !1,
          s = 0;
        if (
          o.geometry.type === `LineString` ||
          o.geometry.type === `MultiLineString`
        ) {
          let r =
            o.geometry.type === `LineString`
              ? [o.geometry.coordinates]
              : o.geometry.coordinates;
          ((s = Math.min(...r.map((n) => Qt(n, e, t).distance))),
            (n = s < Math.max(1.5, (o.width?.meters ?? 2) / 2)));
        } else n = en(o.geometry, e, t);
        if (n) {
          let e =
            (o.kind === `plaza` ? 0 : o.kind === `path` ? 1 : 2) * 100 + s;
          e < a && ((a = e), (i = o));
        }
      }
      let o = i?.tags.surface;
      return o === `fine_gravel` || o === `gravel` || o === `unpaved`
        ? `gravel`
        : i?.kind === `plaza` || i?.kind === `path`
          ? `stone`
          : i
            ? `asphalt`
            : r
              ? `gravel`
              : `stone`;
    }
    riverAt(e, t) {
      return Qt(this.river, e, t);
    }
  },
  nn = class {
    distance = 0.7;
    elapsed = 0.3;
    reset() {
      ((this.distance = 0.7), (this.elapsed = 0.3));
    }
    advance(e, t, n, r) {
      if (!n || e > 1 || e < 0 || !Number.isFinite(e))
        return (this.reset(), !1);
      if (e < 0.002) return ((this.elapsed += t), !1);
      ((this.distance += e), (this.elapsed += t));
      let i = r ? 2.05 : 1.65;
      return (
        this.distance >= i &&
        this.elapsed >= 0.22 &&
        ((this.distance %= i), (this.elapsed = 0), !0)
      );
    }
  },
  rn = (e) => 10 ** (e / 20);
function an(e) {
  return () => (
    (e = (Math.imul(e, 1664525) + 1013904223) >>> 0),
    (e / 4294967296) * 2 - 1
  );
}
function on(e, t, n) {
  let r = Math.ceil(e * 0.24),
    i = new Float32Array(r),
    a = an(4531 + n * 781 + (t === `stone` ? 0 : t === `asphalt` ? 97 : 231)),
    o = 0;
  for (let n = 0; n < r; n++) {
    let r = n / e,
      s = a();
    o = o * 0.7 + s * 0.3;
    let c = Math.min(1, r / 0.004),
      l = Math.exp(-r / (t === `gravel` ? 0.065 : 0.032)),
      u =
        Math.sin(2 * Math.PI * (t === `stone` ? 110 : 78) * r) *
        Math.exp(-r / 0.043),
      d =
        t === `gravel`
          ? s * 0.28 * Math.exp(-r / 0.085) * (1 + 0.3 * Math.sin(r * 370))
          : 0;
    i[n] = c * (o * 0.56 * l + u * 0.25 + d);
  }
  return i;
}
function sn(e, t) {
  let n = new Float32Array(e * 4),
    r = an(t === `river` ? 482631 : 85613),
    i = 0,
    a = 0;
  for (let o = 0; o < n.length; o++) {
    let s = o / e,
      c = r();
    ((i = 0.985 * i + 0.015 * c),
      (a = 0.9995 * a + 5e-4 * c),
      (n[o] =
        t === `river`
          ? (i * 3.2 + c * 0.15) * (0.85 + 0.12 * Math.sin(s * Math.PI * 0.5))
          : (i * 1.7 + c * 0.055) *
              (0.7 + 0.3 * Math.sin(s * 2 * Math.PI * 12) ** 2) +
            a * 0.1));
  }
  return n;
}
function cn(e, t) {
  let n = Math.ceil(e * xt),
    r = new Float32Array(n),
    i = an(t === `opening` ? 4913 : 9271),
    a = 0,
    o = 0;
  for (let s = 0; s < n; s++) {
    let n = s / e,
      c = i();
    a = a * 0.96 + c * 0.04;
    let l = Math.sin((Math.PI * n) / xt) ** 2;
    o += (2 * Math.PI * (t === `opening` ? 190 + 55 * n : 245 - 55 * n)) / e;
    let u = n - (t === `opening` ? 0.04 : 0.95),
      d =
        u >= 0
          ? Math.sin(2 * Math.PI * 115 * u) *
            Math.exp(-u * 42) *
            Math.min(1, u / 0.004) *
            0.12
          : 0;
    r[s] = (0.12 * a + 0.025 * c + 0.026 * Math.sin(o)) * l + d;
  }
  return r;
}
function ln(e) {
  let t = new Float32Array(e),
    n = an(91763);
  for (let r = 0; r < t.length; r++) {
    let i = r / e,
      a = n(),
      o = 0;
    for (let e of [0.04, 0.18, 0.54, 0.68]) {
      let t = i - e;
      t >= 0 &&
        t < 0.15 &&
        (o +=
          (0.21 * Math.sin(2 * Math.PI * 118 * t) + 0.09 * a) *
          Math.exp(-t * 35) *
          Math.min(1, t / 0.004));
    }
    t[r] = o;
  }
  return t;
}
function un(e) {
  let t = new Float32Array(Math.ceil(e * 1.5));
  for (let n = 0; n < t.length; n++) {
    let r = n / e,
      i = 0;
    for (let e of [0, 0.23]) {
      let t = r - e;
      t >= 0 &&
        (i +=
          0.14 *
          (Math.sin(2 * Math.PI * 830 * t) +
            0.42 * Math.sin(2 * Math.PI * 1660 * t) +
            0.19 * Math.sin(2 * Math.PI * 2470 * t)) *
          Math.exp(-t * 4.5) *
          Math.min(1, t / 0.004));
    }
    t[n] = i * Math.min(1, Math.max(0, (1.5 - r) / 0.03));
  }
  return t;
}
function dn(e, t) {
  let n = e.createBuffer(1, t.length, e.sampleRate);
  return (n.copyToChannel(t, 0), n);
}
function fn(e) {
  return {
    river: dn(e, sn(e.sampleRate, `river`)),
    tram: dn(e, sn(e.sampleRate, `tram`)),
    wheels: dn(e, ln(e.sampleRate)),
    bell: dn(e, un(e.sampleRate)),
    doors: {
      opening: dn(e, cn(e.sampleRate, `opening`)),
      closing: dn(e, cn(e.sampleRate, `closing`)),
    },
    steps: Object.fromEntries(
      [`stone`, `asphalt`, `gravel`].map((t) => [
        t,
        Array.from({ length: 4 }, (n, r) => dn(e, on(e.sampleRate, t, r))),
      ]),
    ),
  };
}
function pn(e, t, n) {
  let r = e.createPanner();
  return (
    (r.panningModel = `equalpower`),
    (r.distanceModel = `inverse`),
    (r.refDistance = t),
    (r.maxDistance = n),
    (r.rolloffFactor = 0.9),
    r
  );
}
function mn(e, t = e.destination) {
  let n = e.createGain(),
    r = e.createGain(),
    i = e.createDynamicsCompressor(),
    a = e.createAnalyser();
  return (
    (r.gain.value = rn(-6)),
    (n.gain.value = 0),
    (i.threshold.value = -6),
    (i.knee.value = 3),
    (i.ratio.value = 12),
    (i.attack.value = 0.003),
    (i.release.value = 0.18),
    (a.fftSize = 256),
    n.connect(r).connect(i).connect(a).connect(t),
    { master: n, analyser: a }
  );
}
function hn(e, t) {
  return !e || t <= 0
    ? `idle`
    : t > 13.9
      ? `opening`
      : t <= 1.1
        ? `closing`
        : `open`;
}
var gn = class {
    phase = `idle`;
    stopId = null;
    update(e, t) {
      let n = hn(e, t),
        r = e?.id ?? null,
        i = null;
      return (
        n === `opening` && (this.phase !== `opening` || r !== this.stopId)
          ? (i = `opening`)
          : n === `closing` && (this.phase !== `closing` || r !== this.stopId)
            ? (i = `closing`)
            : this.phase === `closing` &&
              n === `open` &&
              r === this.stopId &&
              (i = `opening`),
        (this.phase = n),
        (this.stopId = r),
        i
      );
    }
  },
  _n = class {
    stopId = null;
    previous = 0;
    armed = !1;
    update(e, t) {
      let n = e?.id ?? null;
      if (!n || t <= 0)
        return (
          (this.stopId = null),
          (this.previous = 0),
          (this.armed = !1),
          !1
        );
      if (n !== this.stopId)
        return ((this.stopId = n), (this.previous = t), (this.armed = !0), !1);
      t > 3.5 && this.previous <= 2.2 && (this.armed = !0);
      let r = this.armed && this.previous > 2.2 && t <= 2.2;
      return (r && (this.armed = !1), (this.previous = t), r);
    }
  };
function vn(e) {
  return Number.isFinite(e)
    ? Math.max(0, Math.min(1, (110 - Math.max(0, e)) / 50))
    : 0;
}
var K = (e, t, n) => {
    (e.cancelScheduledValues(n), e.setTargetAtTime(t, n, 0.035));
  },
  yn = class {
    world;
    context = null;
    bank = null;
    mixer = null;
    river = null;
    tram = null;
    riverGain = null;
    tramGain = null;
    doorGain = null;
    wheelGain = null;
    motor = [];
    tramLoop = null;
    wheelLoop = null;
    settings;
    playing = !1;
    previewing = !1;
    unavailable = !1;
    epoch = 0;
    previewTimer = 0;
    updateTime = 0;
    voices = new Set();
    voiceCleanup = new Map();
    cadence = new nn();
    steps = 0;
    surfaces = { stone: 0, asphalt: 0, gravel: 0 };
    lastSurface = `stone`;
    riverDistance = 1 / 0;
    tramDistance = 1 / 0;
    riverLevel = 0;
    tramLevel = 0;
    peakArray = new Float32Array(256);
    statusChanged = () => {};
    doorEvents = new gn();
    bellEvents = new _n();
    doorVoices = new Set();
    bellVoices = new Set();
    doorCounts = { opening: 0, closing: 0 };
    bellCount = 0;
    doorLevel = 0;
    wheelLevel = 0;
    constructor(e, t) {
      ((this.world = e), (this.settings = t));
    }
    onStatus(e) {
      this.statusChanged = e;
    }
    status() {
      return this.unavailable
        ? `Звук недоступен в этом браузере. Прогулка работает без него.`
        : this.settings.muted || !this.settings.volume
          ? `Звук выключен.`
          : this.context
            ? this.context.state === `running`
              ? `Звук включён.`
              : `Звук на паузе.`
            : `Звук включится после начала прогулки.`;
    }
    init() {
      if (!(this.context || this.unavailable))
        try {
          let e = new AudioContext({ latencyHint: `interactive` });
          ((this.context = e),
            (this.bank = fn(e)),
            (this.mixer = mn(e)),
            (this.river = pn(e, 25, 200)),
            (this.tram = pn(e, 12, 140)),
            (this.riverGain = e.createGain()),
            (this.tramGain = e.createGain()),
            (this.riverGain.gain.value = this.tramGain.gain.value = 0));
          let t = e.createBufferSource();
          ((t.buffer = this.bank.river), (t.loop = !0));
          let n = e.createBiquadFilter();
          ((n.type = `lowpass`),
            (n.frequency.value = 2400),
            t
              .connect(n)
              .connect(this.riverGain)
              .connect(this.river)
              .connect(this.mixer.master),
            t.start());
          let r = e.createBufferSource();
          ((r.buffer = this.bank.tram), (r.loop = !0));
          let i = e.createBiquadFilter();
          ((i.type = `lowpass`), (i.frequency.value = 800));
          let a = e.createGain();
          ((a.gain.value = 0.7),
            r
              .connect(i)
              .connect(a)
              .connect(this.tramGain)
              .connect(this.tram)
              .connect(this.mixer.master),
            r.start(),
            (this.tramLoop = r),
            (this.doorGain = e.createGain()),
            (this.doorGain.gain.value = 0),
            this.doorGain.connect(this.tram),
            (this.wheelGain = e.createGain()),
            (this.wheelGain.gain.value = 0),
            this.wheelGain.connect(this.tram),
            (this.wheelLoop = e.createBufferSource()),
            (this.wheelLoop.buffer = this.bank.wheels),
            (this.wheelLoop.loop = !0),
            this.wheelLoop.connect(this.wheelGain),
            this.wheelLoop.start());
          for (let [t, n] of [
            [55, 0.1],
            [110, 0.035],
          ]) {
            let r = e.createOscillator(),
              i = e.createGain();
            ((r.type = `sine`),
              (r.frequency.value = t),
              (i.gain.value = n),
              r.connect(i).connect(this.tramGain),
              r.start(),
              this.motor.push(r));
          }
          e.addEventListener(`statechange`, () => this.statusChanged());
        } catch {
          ((this.unavailable = !0),
            this.context && this.context.close().catch(() => {}),
            (this.context = null),
            this.statusChanged());
        }
    }
    gesture() {
      this.settings.muted ||
        this.settings.volume <= 0 ||
        (this.init(),
        this.context &&
          this.context
            .resume()
            .then(() => this.reconcile())
            .catch(() => {
              ((this.unavailable = !0), this.statusChanged());
            }));
    }
    applySettings(e) {
      ((this.settings = e), this.reconcile(), this.statusChanged());
    }
    setPlaying(e) {
      ((this.playing = e),
        e ? this.cancelPreview() : (this.resetSteps(), this.stopVoices()),
        this.reconcile());
    }
    resetSteps() {
      this.cadence.reset();
    }
    reconcile() {
      let e = this.context,
        t = this.mixer;
      if (!e || !t || e.state === `closed`) return;
      let n =
          (this.playing || this.previewing) &&
          !this.settings.muted &&
          this.settings.volume > 0 &&
          !this.unavailable,
        r = ++this.epoch;
      (K(t.master.gain, n ? Xt(this.settings.volume) : 0, e.currentTime),
        this.playing ||
          (this.riverGain && (this.riverGain.gain.value = 0),
          this.tramGain && (this.tramGain.gain.value = 0),
          this.wheelGain && (this.wheelGain.gain.value = 0)),
        n
          ? e
              .resume()
              .then(() => {
                r !== this.epoch &&
                  !this.playing &&
                  !this.previewing &&
                  e.suspend().catch(() => {});
              })
              .catch(() => {
                ((this.unavailable = !0), this.statusChanged());
              })
          : (this.stopVoices(), e.suspend().catch(() => {})));
    }
    stopVoices() {
      for (let e of [...this.voices, ...this.doorVoices, ...this.bellVoices]) {
        try {
          e.stop();
        } catch {}
        this.voiceCleanup.get(e)?.();
      }
      (this.voices.clear(), this.doorVoices.clear(), this.bellVoices.clear());
    }
    playDoor(e) {
      let t = this.context,
        n = this.bank,
        r = this.doorGain;
      if (!t || !n || !r || this.doorVoices.size >= 2) return;
      let i = t.createBufferSource();
      ((i.buffer = n.doors[e]), i.connect(r), this.doorVoices.add(i));
      let a = () => {
        (this.doorVoices.delete(i),
          this.voiceCleanup.delete(i),
          (i.onended = null),
          i.disconnect());
      };
      (this.voiceCleanup.set(i, a),
        (i.onended = a),
        i.start(),
        this.doorCounts[e]++);
    }
    playBell() {
      let e = this.context,
        t = this.bank,
        n = this.doorGain;
      if (!e || !t || !n || this.bellVoices.size >= 1) return;
      let r = e.createBufferSource();
      ((r.buffer = t.bell), r.connect(n), this.bellVoices.add(r));
      let i = () => {
        (this.bellVoices.delete(r),
          this.voiceCleanup.delete(r),
          (r.onended = null),
          r.disconnect());
      };
      (this.voiceCleanup.set(r, i),
        (r.onended = i),
        r.start(),
        this.bellCount++);
    }
    observeTramDoors(e, t, n, r) {
      let i = this.doorEvents.update(e, t),
        a = this.bellEvents.update(e, t),
        o = Math.hypot(r.x - n.x, r.z - n.z),
        s = r.enabled ? vn(o) : 0;
      if (
        ((this.doorLevel = (s * rn(-7)) / (1 + 0.9 * Math.max(0, o / 12 - 1))),
        (!i && !a) ||
          !s ||
          !this.playing ||
          this.settings.muted ||
          !this.settings.volume ||
          this.context?.state !== `running` ||
          !this.doorGain ||
          !this.tram)
      )
        return;
      let c = this.context.currentTime;
      (this.doorGain.gain.setValueAtTime(s * rn(-7), c),
        this.context.listener.positionX.setValueAtTime(n.x, c),
        this.context.listener.positionY.setValueAtTime(n.y + 0.76, c),
        this.context.listener.positionZ.setValueAtTime(n.z, c),
        this.tram.positionX.setValueAtTime(r.x, c),
        this.tram.positionY.setValueAtTime(r.y + 1.3, c),
        this.tram.positionZ.setValueAtTime(r.z, c),
        i && this.playDoor(i),
        a && this.playBell());
    }
    playStep(e, t = 0) {
      let n = this.context,
        r = this.bank,
        i = this.mixer;
      if (!n || !r || !i || this.voices.size >= 6) return;
      let a = this.steps % 4,
        o = n.createBufferSource(),
        s = n.createStereoPanner(),
        c = n.createGain();
      ((o.buffer = r.steps[e][a]),
        (o.playbackRate.value = 0.96 + (this.steps % 7) * 0.013),
        (s.pan.value = this.steps % 2 ? 0.065 : -0.065),
        (c.gain.value = 0.92 + (this.steps % 3) * 0.045),
        o.connect(c).connect(s).connect(i.master),
        this.voices.add(o));
      let l = () => {
        (this.voices.delete(o),
          this.voiceCleanup.delete(o),
          (o.onended = null),
          o.disconnect(),
          c.disconnect(),
          s.disconnect());
      };
      (this.voiceCleanup.set(o, l),
        (o.onended = l),
        o.start(n.currentTime + t),
        this.steps++,
        this.surfaces[e]++,
        (this.lastSurface = e));
    }
    step(e, t, n, r, i) {
      !this.playing ||
      this.settings.muted ||
      !this.settings.volume ||
      this.context?.state !== `running`
        ? this.cadence.reset()
        : this.cadence.advance(e, t, n, r) &&
          this.playStep(this.world.surface(i.x, i.z));
    }
    update(e, t, n, r) {
      if (((this.updateTime += e), this.updateTime < 0.05)) return;
      this.updateTime = 0;
      let i = this.world.riverAt(t.x, t.z);
      ((this.riverDistance = i.distance),
        (this.tramDistance = r ? Math.hypot(r.x - t.x, r.z - t.z) : 1 / 0),
        (this.riverLevel =
          Math.max(0, Math.min(1, (180 - i.distance) / 100)) * rn(2)),
        (this.tramLevel = r?.enabled
          ? Math.max(0, Math.min(1, (145 - this.tramDistance) / 50)) *
            (0.06 + 0.94 * Math.min(1, r.speed / 3.4))
          : 0));
      let a = r?.enabled
          ? Math.max(0, Math.min(1, (r.speed - 0.05) / 3.35))
          : 0,
        o = r?.enabled ? vn(this.tramDistance) : 0;
      this.wheelLevel =
        (a * o * rn(-11)) / (1 + 0.9 * Math.max(0, this.tramDistance / 12 - 1));
      let s = this.context;
      if (
        !s ||
        !this.playing ||
        this.settings.muted ||
        !this.settings.volume ||
        !this.river ||
        !this.tram ||
        !this.riverGain ||
        !this.tramGain
      )
        return;
      let c = s.currentTime,
        l = s.listener;
      for (let [e, r] of [
        [l.positionX, t.x],
        [l.positionY, t.y + 0.76],
        [l.positionZ, t.z],
        [l.forwardX, -Math.sin(n)],
        [l.forwardY, 0],
        [l.forwardZ, -Math.cos(n)],
        [l.upX, 0],
        [l.upY, 1],
        [l.upZ, 0],
      ])
        K(e, r, c);
      (K(this.river.positionX, i.x, c),
        K(this.river.positionY, -0.3, c),
        K(this.river.positionZ, i.z, c),
        K(this.riverGain.gain, this.riverLevel, c),
        r &&
          (K(this.tram.positionX, r.x, c),
          K(this.tram.positionY, r.y + 1.3, c),
          K(this.tram.positionZ, r.z, c),
          this.motor.forEach((e, t) =>
            K(e.frequency, (t ? 110 : 55) + r.speed * (t ? 15 : 7.5), c),
          ),
          this.tramLoop &&
            K(this.tramLoop.playbackRate, 0.75 + r.speed * 0.13, c)),
        this.doorGain &&
          K(
            this.doorGain.gain,
            r?.enabled ? rn(-7) * vn(this.tramDistance) : 0,
            c,
          ),
        this.wheelGain && K(this.wheelGain.gain, rn(-11) * a * o, c),
        this.wheelLoop && K(this.wheelLoop.playbackRate, 0.2 + a * 0.8, c),
        K(this.tramGain.gain, this.tramLevel, c));
    }
    preview() {
      !this.settings.muted &&
        this.settings.volume &&
        (this.init(),
        this.context &&
          (this.cancelPreview(),
          (this.previewing = !0),
          this.reconcile(),
          this.context
            .resume()
            .then(() => {
              this.previewing &&
                (this.playStep(`stone`, 0.03),
                this.playStep(`asphalt`, 0.35),
                this.playStep(`gravel`, 0.67));
            })
            .catch(() => {}),
          (this.previewTimer = window.setTimeout(() => {
            ((this.previewing = !1), this.reconcile(), this.statusChanged());
          }, 1100))));
    }
    cancelPreview() {
      (window.clearTimeout(this.previewTimer),
        (this.previewing = !1),
        this.reconcile());
    }
    snapshot() {
      let e = 0;
      if (this.mixer && this.context?.state === `running`) {
        this.mixer.analyser.getFloatTimeDomainData(this.peakArray);
        for (let t of this.peakArray) e = Math.max(e, Math.abs(t));
      }
      return {
        state: this.unavailable
          ? `unavailable`
          : (this.context?.state ?? `not-created`),
        playing: this.playing,
        muted: this.settings.muted,
        volume: this.settings.volume,
        masterGain: this.mixer?.master.gain.value ?? 0,
        contextTime: this.context?.currentTime ?? 0,
        activeSteps: this.voices.size,
        activeDoors: this.doorVoices.size,
        activeBells: this.bellVoices.size,
        bells: this.bellCount,
        doorSounds: { ...this.doorCounts },
        doorLevel: Number(this.doorLevel.toFixed(4)),
        wheelLevel: Number(this.wheelLevel.toFixed(4)),
        steps: this.steps,
        surfaces: { ...this.surfaces },
        lastSurface: this.lastSurface,
        riverDistance: Number.isFinite(this.riverDistance)
          ? Number(this.riverDistance.toFixed(2))
          : null,
        tramDistance: Number.isFinite(this.tramDistance)
          ? Number(this.tramDistance.toFixed(2))
          : null,
        riverLevel: Number(this.riverLevel.toFixed(3)),
        tramLevel: Number(this.tramLevel.toFixed(3)),
        peak: Number(e.toFixed(4)),
        continuousSources: this.context ? 5 : 0,
      };
    }
  },
  xn = [
    `zenith`,
    `middle`,
    `horizon`,
    `cloudLight`,
    `cloudShade`,
    `fog`,
    `sun`,
    `ambientSky`,
    `ambientGround`,
  ],
  Sn = class {
    renderer;
    scene;
    camera;
    ambient;
    sun;
    district;
    mode = `sunset`;
    sky;
    colors;
    targets;
    sunDirection = new A();
    night = 0.55;
    quality = `balanced`;
    skyTime = 0;
    reduceMotion = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    lamps;
    fills = [];
    streetSelection;
    tramSpot = new k(`#ffe0ab`, 0, 38, 0.3, 0.65, 2);
    composer = null;
    bloom = null;
    width = 1;
    height = 1;
    bloomActive = !1;
    temp = new te();
    lastLightX = 1 / 0;
    lastLightZ = 1 / 0;
    lightRefresh = 0;
    constructor(e, n, r, i, a, o) {
      ((this.renderer = e),
        (this.scene = n),
        (this.camera = r),
        (this.ambient = i),
        (this.sun = a),
        (this.district = o),
        (this.sky = new CitySky(n)),
        (this.colors = Object.fromEntries(
          xn.map((e) => [e, new S(U.presets.sunset[e])]),
        )),
        (this.targets = Object.fromEntries(
          xn.map((e) => [e, this.colors[e].clone()]),
        )),
        this.sunDirection.fromArray(U.presets.sunset.sunDirection).normalize(),
        (this.sun.shadow.camera.far = 300),
        (this.scene.background = null),
        (this.scene.fog = new y(this.colors.fog, 170, 390)),
        (this.lamps = o.manifest.urban.street.concat(o.promenade.lamps.map((v,k)=>({...v,id:"mira-lamp-"+k}))).filter(
          (e) => e.kind === `lamp`,
        )));
      let s = U.streetLighting;
      this.streetSelection = new H(
        this.lamps,
        U.budgets.streetLights,
        s.hysteresisMeters,
        s.selectionDistance,
        s.fadeSeconds,
      );
      for (let e = 0; e < U.budgets.streetLights; e++) {
        let t = new u(`#ffbf74`, 0, 18, 2);
        ((t.name = `district-lamp-fill-` + e), n.add(t), this.fills.push(t));
      }
      (n.add(this.tramSpot, this.tramSpot.target),
        (this.tramSpot.name = `tram-headlight`),
        (this.renderer.info.autoReset = !1));
      this.weather=new Weather(n,this.sky,o.promenade);
    }
    setMode(e) {
      this.mode = e;
      let t = U.presets[e];
      for (let e of xn) this.targets[e].set(t[e]);
    }
    setCamera(e) {
      if (((this.camera = e), this.composer))
        for (let t of this.composer.passes) t instanceof me && (t.camera = e);
    }
    get nightAmount() {
      return this.night;
    }
    setQuality(e) {
      this.district.promenade.lantern.material.uniforms.noBloom.value = Number(e === "low");
      if (
        ((this.quality = e),
        (this.lastLightX = 1 / 0),
        e === `low` && this.composer)
      ) {
        for (let e of this.composer.passes) e.dispose();
        (this.composer.dispose(), (this.composer = null), (this.bloom = null));
      }
      this.resize(this.width, this.height);
    }
    resize(e, t) {
      if (((this.width = e), (this.height = t), this.composer)) {
        let n = this.renderer.getPixelRatio();
        (this.composer.setPixelRatio(n), this.composer.setSize(e, t));
        let r = this.quality === `high` ? 1 : U.budgets.balancedBloomScale;
        this.bloom.setSize(e * n * r, t * n * r);
      }
    }
    postprocess() {
      if (this.composer) return;
      let e = new pe(1, 1, { type: i, samples: 2 });
      ((this.composer = new C(this.renderer, e)),
        (this.bloom = new we(new ue(1, 1), 0.15, 0.3, 1.15)),
        this.composer.addPass(new me(this.scene, this.camera)),
        this.composer.addPass(this.bloom),
        this.composer.addPass(new be()),
        this.resize(this.width, this.height));
    }
    update(e, t, n, r) {
      let i = getMiraPilotLight(U.presets[this.mode], this.mode, t),
        a = 1 - Math.exp(-Math.min(e, 0.1) * 4);
      this.weather.update(e,n,this.camera,t,this.quality,this.reduceMotion);
      const clouds=this.sky.uniforms.overcast.value;
      for (let e of xn)
        this.colors[e].lerp(i[e]?.isColor ? i[e] : this.targets[e], a);
      ((this.night = f.lerp(this.night, i.night, a)),
        this.sunDirection
          .lerp(new A().fromArray(i.sunDirection).normalize(), a)
          .normalize(),
        this.ambient.color.copy(this.colors.ambientSky),
        this.ambient.groundColor.copy(this.colors.ambientGround),
        (this.ambient.intensity = f.lerp(
          this.ambient.intensity,
          i.ambientPower*(1+clouds*.32),
          a,
        )),
        this.sun.color.copy(this.colors.sun),
        (this.sun.intensity = f.lerp(this.sun.intensity, i.sunPower*(1-clouds*.69), a)),
        this.sun.position
          .copy(this.sunDirection)
          .multiplyScalar(180)
          .add(new A(t.x, 0, t.z)),
        this.sun.target.position.set(t.x, 0, t.z),
        fitMiraPilotShadow(
          this.sun.shadow.camera,
          this.camera,
          i.pilotShadowRadius,
        ),
        (this.renderer.toneMappingExposure = f.lerp(
          this.renderer.toneMappingExposure,
          i.exposure,
          a,
        )),
        (this.scene.environmentIntensity = f.lerp(0.5, 0.06, this.night)));
      let o = this.scene.fog;
      (o.color.copy(this.colors.fog),
        (o.near = f.lerp(o.near, i.fogNear*(1-clouds*.81), a)),
        (o.far = f.lerp(o.far, i.fogFar*(1-clouds*.52), a)));
      for (let e of [`zenith`, `middle`, `horizon`, `cloudLight`, `cloudShade`])
        this.sky.uniforms[e].value.copy(this.colors[e]);
      (this.sky.uniforms.sunColor.value.copy(this.colors.sun),
        this.sky.uniforms.sunDirection.value.copy(this.sunDirection),
        (this.sky.uniforms.night.value = this.night),
        n && !this.reduceMotion && (this.skyTime += Math.min(e, 0.1)),
        this.sky.update(this.camera, this.skyTime, this.quality, this.mode),
        this.district.setVisualNight(this.night, this.skyTime),
        this.district.promenade.lawns.frame(t, this.skyTime, this.quality),
        (this.lightRefresh += e),
        (Math.hypot(t.x - this.lastLightX, t.z - this.lastLightZ) > 4 ||
          this.lightRefresh > 1) &&
          (this.streetSelection.select(
            t,
            this.quality === `low` ? 1 : this.fills.length,
            (e) => this.district.readyAt(e),
          ),
          (this.lastLightX = t.x),
          (this.lastLightZ = t.z),
          (this.lightRefresh = 0)),
        this.streetSelection.update(e),
        this.fills.forEach((e, t) => {
          let n = this.streetSelection.slots[t],
            r = n.current;
          ((e.visible =
            this.night > 0.02 && (this.quality !== `low` || t === 0)),
            r
              ? (e.position.set(r.x, 4.2, r.z),
                (e.intensity = this.night * 54 * n.gain))
              : (e.intensity = 0));
        }));
      let s = r.enabled && this.night > 0.02;
      if (
        (
        (this.tramSpot.visible = s && this.quality !== `low`),
        (this.tramSpot.intensity = s ? this.night * 90 : 0),
        s)
      ) {
        let e = Math.sin(r.yaw),
          t = Math.cos(r.yaw),
          n = r.direction * 5.824;
        (this.tramSpot.position.set(r.x + e * n, r.y + 1.21, r.z + t * n),
          this.tramSpot.target.position.set(
            r.x + e * (n + r.direction * 21),
            0.035,
            r.z + t * (n + r.direction * 21),
          ));
      }
      this.bloomActive = this.quality !== `low` && this.night > 0.035;
    }
    render(e) {
      this.weather.reflect(this.renderer,this.camera,this.quality);
      (this.renderer.info.reset(),
        this.bloomActive
          ? (this.postprocess(),
            (this.bloom.strength = 0.035 + this.night * 0.025),
            this.composer.render(e))
          : this.renderer.render(this.scene, this.camera));
    }
    snapshot() {
      return {
        mode: this.mode,
        weather:this.weather.mode,
        night: Number(this.night.toFixed(3)),
        cloudTime: Number(this.skyTime.toFixed(2)),
        reducedMotion: this.reduceMotion,
        bloom: this.bloomActive,
        streetFillLights: this.fills.filter(
          (e) => e.visible && e.intensity > 0.01,
        ).length,
        allocatedStreetLights: this.fills.length,
        streetAssignments: this.streetSelection.slots.map((e, t) => ({
          id: e.current?.id ?? null,
          target: e.target?.id ?? null,
          gain: Number(e.gain.toFixed(3)),
          intensity: Number(this.fills[t].intensity.toFixed(2)),
          x: e.current?.x,
          z: e.current?.z,
        })),
        tramSpot: this.tramSpot.visible,
        lightPools: this.lamps.length,
        lightmapBytes: U.budgets.lightmapSize ** 2,
        quality: this.quality,
        coverage: U.coverage.scope,
      };
    }
  },
  Cn = [`guide`, `museum`, `imperial`, `tram`, `return`, `complete`],
  wn = `vladikavkaz:stories-on-mira:v1`;
function Tn(e) {
  if (!e) return null;
  try {
    let t = JSON.parse(e);
    return t?.version === 1 &&
      typeof t.active == `boolean` &&
      Cn.includes(t.stage)
      ? { version: 1, active: t.active, stage: t.stage }
      : null;
  } catch {
    return null;
  }
}
var En = class {
    active = !1;
    stage = `guide`;
    storageAvailable;
    listeners = new Set();
    storage;
    constructor(e) {
      ((this.storage = e), (this.storageAvailable = !!e));
      try {
        let t = Tn(e?.getItem(`vladikavkaz:stories-on-mira:v1`) ?? null);
        t && Object.assign(this, t);
      } catch {
        this.storageAvailable = !1;
      }
    }
    subscribe(e) {
      return (this.listeners.add(e), () => this.listeners.delete(e));
    }
    snapshot() {
      return { version: 1, active: this.active, stage: this.stage };
    }
    changed() {
      try {
        this.storage?.setItem(wn, JSON.stringify(this.snapshot()));
      } catch {
        this.storageAvailable = !1;
      }
      this.listeners.forEach((e) => e());
    }
    start() {
      ((this.active = !0),
        this.stage === `complete` && (this.stage = `guide`),
        this.changed());
    }
    disable() {
      ((this.active = !1), this.changed());
    }
    advance(e) {
      return !this.active || this.stage !== e || e === `complete`
        ? !1
        : ((this.stage = Cn[Cn.indexOf(e) + 1]), this.changed(), !0);
    }
  },
  q = (e) => document.getElementById(e),
  Dn = {
    guide: `Познакомьтесь с Азаматом`,
    museum: `Рассмотрите фасад музея`,
    imperial: `Найдите гостиницу «Империал»`,
    tram: `Садитесь в прогулочный трамвай`,
    return: `Вернитесь к Азамату`,
    complete: `У города появилась ещё одна история`,
  },
  On = class {
    district;
    hooks;
    progress;
    guidePosition;
    startPosition;
    guide = new a();
    marker = new a();
    markerLabel;
    ring;
    labelTexture = null;
    tram = kt();
    tramBody;
    tramPath;
    boardDistance;
    endDistance;
    rideTime = 0;
    duration = 22;
    boarding;
    running = !1;
    startedThisSession = !1;
    camera = null;
    position;
    museum;
    imperial;
    dialog = q(`story-dialog`);
    hud = q(`story-hud`);
    prompt = q(`story-interact`);
    riding = !1;
    constructor(e, t, r, i, a) {
      ((this.district = e),
        (this.hooks = a),
        (this.progress = new En(i)),
        (this.museum = e.navigation.tour.stops.find((e) => e.id === `museum`)),
        (this.imperial = e.navigation.tour.stops.find(
          (e) => e.id === `imperial`,
        )),
        (this.startPosition = {
          ...this.museum.position,
          z: this.museum.position.z - 2,
        }),
        (this.position = { ...this.startPosition }),
        (this.guidePosition = {
          ...this.museum.position,
          z: this.museum.position.z - 8,
          x: this.museum.position.x - 0.7,
        }),
        this.createGuide(t, r),
        (this.tramPath = new Ct(
          e.activity.routes.find((e) => e.id === `tram-mira`),
        )),
        (this.boardDistance = this.project(this.imperial.position)),
        (this.endDistance = this.project(this.museum.position)));
      let o = this.tramPath.sample(this.boardDistance, 3.1);
      ((this.boarding = { x: o.x, y: 0.9, z: o.z }),
        (this.tram.root.name = `story-tram`),
        t.add(this.tram.root));
      let s = this.tramPose(this.boardDistance);
      ((this.tramBody = r.createRigidBody(
        I.RigidBodyDesc.kinematicPositionBased().setTranslation(
          s.x,
          s.y + 1.85,
          s.z,
        ),
      )),
        r.createCollider(I.ColliderDesc.cuboid(1.23, 1.4, 5.75), this.tramBody),
        this.placeTram(this.boardDistance),
        (this.ring = new F(
          new _(0.68, 0.77, 48),
          new n({
            color: `#f2cb7d`,
            side: 2,
            transparent: !0,
            opacity: 0.85,
            depthWrite: !1,
          }),
        )),
        (this.ring.rotation.x = -Math.PI / 2),
        (this.ring.position.y = 0.06),
        (this.markerLabel = new De(
          new se({ transparent: !0, depthTest: !1, depthWrite: !1 }),
        )),
        (this.markerLabel.position.y = 3),
        this.markerLabel.scale.set(3.2, 0.8, 1),
        (this.markerLabel.renderOrder = 15),
        this.marker.add(this.ring, this.markerLabel),
        t.add(this.marker),
        this.progress.subscribe(() => this.refresh()),
        q(`story-start`).addEventListener(`click`, () => {
          this.begin().catch((e) => {
            (console.error(e),
              this.hooks.toast(
                `Не удалось подготовить историю. Попробуйте ещё раз.`,
              ));
          });
        }),
        q(`story-dialog-close`).addEventListener(`click`, () => this.close(!1)),
        this.dialog.addEventListener(`cancel`, (e) => {
          (e.preventDefault(), this.close(!1));
        }),
        this.refresh());
    }
    project(e) {
      let t = 1 / 0,
        n = 0,
        r = this.tramPath.route.points;
      for (let i = 1; i < r.length; i++) {
        let a = r[i - 1],
          o = r[i],
          s = o[0] - a[0],
          c = o[2] - a[2],
          l = f.clamp(
            ((e.x - a[0]) * s + (e.z - a[2]) * c) / (s * s + c * c || 1),
            0,
            1,
          ),
          u = Math.hypot(e.x - a[0] - s * l, e.z - a[2] - c * l);
        u < t &&
          ((t = u),
          (n = this.tramPath.distances[i - 1] + Math.hypot(s, c) * l));
      }
      return n;
    }
    tramPose(e) {
      let t = this.tramPath.sample(e, 0, 3);
      return (this.endDistance < this.boardDistance && (t.yaw += Math.PI), t);
    }
    placeTram(e) {
      let t = this.tramPose(e);
      return (
        this.tram.root.position.set(t.x, t.y + 0.112, t.z),
        (this.tram.root.rotation.y = t.yaw),
        this.tram.updateWheels(e),
        this.tramBody.setTranslation({ x: t.x, y: t.y + 1.85, z: t.z }, !0),
        this.tramBody.setNextKinematicTranslation({
          x: t.x,
          y: t.y + 1.85,
          z: t.z,
        }),
        this.tramBody.setRotation(
          { x: 0, y: Math.sin(t.yaw / 2), z: 0, w: Math.cos(t.yaw / 2) },
          !0,
        ),
        t
      );
    }
    createGuide(e, t) {
      let n = (e) => new c({ color: e, roughness: 0.86 }),
        r = n(`#c99b77`),
        i = n(`#315e60`),
        a = n(`#34404b`),
        o = n(`#40372e`),
        s = (e, t, n, r, i) => {
          let a = new F(e, t);
          return (
            a.position.set(n, r, i),
            (a.castShadow = !0),
            this.guide.add(a),
            a
          );
        };
      s(new O(0.22, 0.4, 4, 10), i, 0, 1.03, 0);
      for (let e of [-1, 1]) {
        (s(new O(0.082, 0.51, 3, 8), a, e * 0.12, 0.42, 0),
          s(new M(0.19, 0.13, 0.32), o, e * 0.12, 0.075, 0.045));
        let t = s(new O(0.073, 0.4, 3, 8), i, e * 0.3, 1.03, 0);
        ((t.rotation.z = e * 0.12),
          s(new w(0.068, 8, 6), r, e * 0.34, 0.73, 0.03),
          s(new w(0.018, 8, 6), o, e * 0.065, 1.635, 0.153));
      }
      (s(new ae(0.075, 0.085, 0.13, 10), r, 0, 1.41, 0),
        s(new w(0.17, 12, 10), r, 0, 1.61, 0),
        s(
          new w(0.177, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.48),
          o,
          0,
          1.65,
          -0.012,
        ).scale.set(1, 0.65, 1),
        s(new M(0.19, 0.24, 0.022), n(`#d2a15c`), 0, 1.22, 0.218),
        this.guide.position.set(
          this.guidePosition.x,
          0.035,
          this.guidePosition.z,
        ),
        (this.guide.name = `azamat-guide`),
        e.add(this.guide),
        t.createCollider(
          I.ColliderDesc.capsule(0.55, 0.27).setTranslation(
            this.guidePosition.x,
            0.9,
            this.guidePosition.z,
          ),
        ));
    }
    get active() {
      return this.progress.active;
    }
    setIsometric(e) {
      this.guide.scale.setScalar(e ? 1.77 : 1);
    }
    get target() {
      if (!this.active || this.progress.stage === `complete`) return null;
      switch (this.progress.stage) {
        case `guide`:
        case `return`:
          return this.guidePosition;
        case `museum`:
          return this.museum.position;
        case `imperial`:
          return this.imperial.position;
        case `tram`:
          return this.boarding;
      }
    }
    get spawn() {
      return this.progress.stage === `tram`
        ? { ...this.imperial.position, z: this.imperial.position.z + 10 }
        : this.startPosition;
    }
    refresh() {
      let e = this.progress.stage,
        t = this.active;
      ((q(`story-start`).disabled = !1),
        (q(`story-start-label`).textContent =
          e === `complete`
            ? `Пройти историю ещё раз`
            : t
              ? `Продолжить историю`
              : `Начать историю`),
        (q(`story-menu-status`).textContent =
          e === `complete`
            ? `История пройдена · можно повторить`
            : t
              ? `Сохранено · ` + Dn[e]
              : `Одна улица. Два фасада. Ваша первая история.`),
        (q(`story-save-note`).textContent = this.progress.storageAvailable
          ? `Прогресс сохраняется в этом браузере`
          : `Прогресс доступен до закрытия страницы`),
        (q(`story-objective`).textContent = Dn[e]));
      let n = Cn.indexOf(e);
      ((q(`story-step`).textContent =
        e === `complete` ? `ГОТОВО` : `${n + 1} / 5`),
        (q(`story-progress`).value = n),
        this.hooks.changed(t));
      let r = this.target;
      if (
        ((this.marker.visible = !!r),
        (this.tram.root.visible =
          t && [`tram`, `return`, `complete`].includes(e)),
        this.tramBody.setEnabled(this.tram.root.visible),
        r)
      ) {
        this.marker.position.set(r.x, 0, r.z);
        let t =
            e === `guide` || e === `return`
              ? `АЗАМАТ`
              : e === `tram`
                ? `ТРАМВАЙ`
                : e === `museum`
                  ? `МУЗЕЙ`
                  : `ИМПЕРИАЛ`,
          n = document.createElement(`canvas`);
        ((n.width = 512), (n.height = 128));
        let i = n.getContext(`2d`);
        ((i.fillStyle = `#173b3a`),
          i.beginPath(),
          i.roundRect(8, 8, 496, 112, 22),
          i.fill(),
          (i.strokeStyle = `#dfbd77`),
          (i.lineWidth = 3),
          i.stroke(),
          (i.fillStyle = `#fff1d3`),
          (i.font = `600 32px Arial`),
          (i.textAlign = `center`),
          (i.textBaseline = `middle`),
          i.fillText(t, 256, 67),
          this.labelTexture?.dispose(),
          (this.labelTexture = new Ce(n)),
          (this.markerLabel.material.map = this.labelTexture),
          (this.markerLabel.material.needsUpdate = !0));
      }
      let i = r
        ? [
            [this.position.x, this.position.z],
            [r.x, r.z],
          ]
        : null;
      (e === `imperial` &&
        (i = this.district.navigation.tour.legs.find(
          (e) => e.from === `museum` && e.to === `imperial`,
        ).points),
        this.hooks.route(t ? i : null, r));
    }
    async begin() {
      this.startedThisSession &&
      this.active &&
      this.progress.stage !== `complete`
        ? this.hooks.close(!0)
        : (this.abortRide(),
          (this.startedThisSession = !0),
          (this.rideTime = 0),
          this.progress.start(),
          this.placeTram(this.boardDistance),
          await this.hooks.travel(this.spawn, 0));
    }
    disable() {
      (this.abortRide(), this.progress.disable());
    }
    async recover() {
      (this.abortRide(),
        await this.hooks.travel(this.spawn, 0),
        this.hooks.toast(`Вернулись к началу текущего шага`));
    }
    show(e, t, n, r, i) {
      (this.hooks.modal(),
        (q(`story-dialog-eyebrow`).textContent = e),
        (q(`story-dialog-title`).textContent = t),
        (q(`story-dialog-body`).textContent = n));
      let a = q(`story-dialog-source`);
      ((a.hidden = !i),
        i && ((a.href = i.sourceUrl), (a.textContent = i.sourceLabel + ` ↗`)));
      let o = q(`story-dialog-actions`);
      o.replaceChildren();
      for (let [e, t] of r.entries()) {
        let n = document.createElement(`button`);
        ((n.className = e === 0 ? `story-choice main-choice` : `story-choice`),
          (n.textContent = t.label),
          n.addEventListener(`click`, t.action),
          o.append(n));
      }
      (this.dialog.open || this.dialog.showModal(),
        o.querySelector(`button`)?.focus());
    }
    close(e = !0) {
      (this.dialog.open && this.dialog.close(), this.hooks.close(e));
    }
    interact(e) {
      if (!this.active) return !1;
      if (this.riding)
        return (
          this.abortRide(),
          this.hooks.toast(`Поездка прервана. Можно сесть снова.`),
          !0
        );
      let t = this.target;
      if (
        !t ||
        Math.hypot(t.x - e.x, t.z - e.z) >
          (this.progress.stage === `tram` ? 9 : 7)
      )
        return !1;
      let n = this.progress.stage;
      if (n === `guide`)
        this.show(
          `АЗАМАТ · ВАШ ПРОВОДНИК`,
          `Город узнают пешком.`,
          `Салам! Я Азамат. Пройдём немного по проспекту Мира? Здесь каждый фасад хранит свою историю. Посмотрим на музей, найдём «Империал», а обратно прокатимся на трамвае.`,
          [
            {
              label: `Давай, показывай город →`,
              action: () => {
                (this.progress.advance(`guide`), this.close());
              },
            },
            {
              label: `Что мне нужно сделать?`,
              action: () =>
                this.show(
                  `АЗАМАТ · НЕБОЛЬШАЯ ПРОГУЛКА`,
                  `Смотрите на детали.`,
                  `Подойдите к отмеченному месту и нажмите E. Сначала — музей, потом — гостиница «Империал». На остановке вас будет ждать прогулочный трамвай. И возвращайтесь: мне интересно, что вам запомнится.`,
                  [
                    {
                      label: `Начнём прогулку →`,
                      action: () => {
                        (this.progress.advance(`guide`), this.close());
                      },
                    },
                  ],
                ),
            },
          ],
        );
      else if (n === `museum` || n === `imperial`) {
        let e = n === `museum` ? this.museum : this.imperial;
        (this.camera?.rotation.set(e.pitch ?? 0.1, e.yaw, 0),
          this.show(
            n === `museum` ? `ПЕРВОЕ ОТКРЫТИЕ · 01` : `ВТОРОЕ ОТКРЫТИЕ · 02`,
            e.title,
            e.body +
              `

` +
              e.lookFor,
            [
              {
                label:
                  n === `museum`
                    ? `Нашёл. Дальше к «Империалу» →`
                    : `К прогулочному трамваю →`,
                action: () => {
                  (this.progress.advance(n), this.close());
                },
              },
            ],
            e,
          ));
      } else
        n === `tram`
          ? this.show(
              `ПРОГУЛОЧНЫЙ ТРАМВАЙ · ПРЯМОЙ ПУТЬ`,
              `Обратно — с другим видом.`,
              `Займите место в прогулочном трамвае. Он провезёт вас по проспекту обратно к музею. Поездка занимает около 22 секунд; мышью можно осматриваться. E прерывает поездку, Esc ставит её на паузу.`,
              [
                {
                  label: `Сесть в трамвай →`,
                  action: () => {
                    ((this.riding = !0),
                      (this.rideTime = 0),
                      this.hooks.beginRide(),
                      this.close());
                  },
                },
                { label: `Ещё немного погуляю`, action: () => this.close() },
              ],
            )
          : n === `return` &&
            this.show(
              `АЗАМАТ · С ВОЗВРАЩЕНИЕМ`,
              `Что запомнилось?`,
              `С одной улицы можно начать знакомство с целым городом. Что понравилось больше — детали музейного фасада или старая гостиница?`,
              [
                {
                  label: `Музей — хочется рассмотреть поближе`,
                  action: () =>
                    this.finish(
                      `Тогда в следующий раз задержитесь у балконов. Когда начинаешь замечать детали, город становится знакомым.`,
                    ),
                },
                {
                  label: `«Империал» и прогулка на трамвае`,
                  action: () =>
                    this.finish(
                      `У проспекта свой ритм. Теперь у вас есть повод вернуться и пройти дальше.`,
                    ),
                },
              ],
            );
      return !0;
    }
    finish(e) {
      (this.progress.advance(`return`),
        this.show(
          `ИСТОРИЯ ПРОЙДЕНА · ПРОСПЕКТ МИРА`,
          `Теперь вы немного местный.`,
          e +
            `

Вы познакомились с Азаматом, нашли два здания и прокатились по проспекту. Можно продолжить свободную прогулку: впереди парк, площадь и Терек.`,
          [
            { label: `Остаться в городе →`, action: () => this.close() },
            { label: `Вернуться в меню`, action: () => this.close(!1) },
          ],
        ));
    }
    abortRide() {
      this.riding &&
        ((this.riding = !1),
        this.hooks.endRide({ ...this.imperial.position }, 0),
        this.placeTram(this.boardDistance),
        (q(`ride-hud`).hidden = !0));
    }
    update(e, t, n, r, i) {
      ((this.position = { ...n }),
        (this.running = t),
        (this.camera = r),
        (this.hud.hidden = !t || !this.active || this.riding));
      let a = this.target,
        o = this.progress.stage;
      ((this.marker.visible = !!a && !this.riding && this.active),
        (this.markerLabel.position.y = 3 + Math.sin(i * 0.002) * 0.08));
      let s = a && Math.hypot(a.x - n.x, a.z - n.z) <= (o === `tram` ? 9 : 7);
      if (
        ((this.prompt.hidden = !t || !s || this.riding),
        (q(`story-interact-name`).textContent =
          o === `guide` || o === `return`
            ? `Поговорить с Азаматом`
            : o === `tram`
              ? `Сесть в трамвай`
              : `Рассмотреть здание`),
        (q(`story-distance`).textContent = a
          ? `${Math.round(Math.hypot(a.x - n.x, a.z - n.z))} м · следуйте отметке`
          : `Можно продолжить свободную прогулку`),
        a)
      ) {
        let e = Math.atan2(-(a.x - n.x), -(a.z - n.z));
        q(`story-direction`).style.transform = `rotate(${r.rotation.y - e}rad)`;
      }
      let c = q(`ride-hud`);
      if (((c.hidden = !this.riding || !t), this.riding && t)) {
        this.rideTime = Math.min(this.duration, this.rideTime + e);
        let t = this.rideTime / this.duration,
          i = t * t * (3 - 2 * t),
          a = f.lerp(this.boardDistance, this.endDistance, i),
          o = this.placeTram(a),
          s = {
            x: o.x + Math.sin(o.yaw) * 6.05,
            y: o.y + 1.56,
            z: o.z + Math.cos(o.yaw) * 6.05,
          };
        (Object.assign(n, s),
          r.position.set(s.x, s.y + 0.76, s.z),
          (q(`ride-progress`).value = t),
          (q(`ride-time`).textContent =
            `${Math.ceil(this.duration - this.rideTime)} с до остановки`),
          t >= 1 &&
            ((this.riding = !1),
            this.hooks.endRide(this.startPosition, 0),
            this.progress.advance(`tram`),
            (c.hidden = !0),
            this.hooks.toast(`Остановка «Музей». Азамат ждёт неподалёку.`)));
      }
    }
    get rideYaw() {
      return this.tram.root.rotation.y + Math.PI;
    }
    snapshot() {
      return {
        ...this.progress.snapshot(),
        riding: this.riding,
        rideSeconds: Number(this.rideTime.toFixed(2)),
        playing: this.running,
        target: this.target,
        guide: this.guidePosition,
        boarding: this.boarding,
        start: this.startPosition,
        storageAvailable: this.progress.storageAvailable,
      };
    }
  },
  kn = /^[a-z0-9][a-z0-9_.-]{0,79}$/i;
function An(e) {
  let t = /^(col|poi|biz|light)_(.+)$/i.exec(e);
  if (!t) return null;
  if (!kn.test(t[2])) throw Error(`Недопустимый ID объекта: ${e}`);
  return { kind: t[1].toLowerCase(), id: t[2] };
}
function jn(e, t, n) {
  if (typeof e != `string` || !e.trim() || e.length > n)
    throw Error(`Нужно заполнить ${t} (до ${n} символов)`);
  return e.trim();
}
function Mn(e, t, n, r, i) {
  if (e === void 0) return t;
  if (typeof e != `number` || !Number.isFinite(e) || e < n || e > r)
    throw Error(`Неверное ${i}: допустимо ${n}…${r}`);
  return e;
}
function Nn(e, t) {
  if (
    !Array.isArray(e) ||
    e.length !== 3 ||
    !e.every(
      (e) => typeof e == `number` && Number.isFinite(e) && Math.abs(e) < 1e6,
    )
  )
    throw Error(`Неверная позиция ${t}`);
  return [...e];
}
function Pn(e, t) {
  let n = {
    title: jn(e.title, `${t}.title`, 160),
    description: jn(e.description, `${t}.description`, 6e3),
    radius: Mn(e.radius, 4, 1, 12, `${t}.radius`),
  };
  if (
    (e.address !== void 0 && (n.address = jn(e.address, `${t}.address`, 240)),
    e.sourceUrl !== void 0)
  ) {
    let r = new URL(jn(e.sourceUrl, `${t}.sourceUrl`, 1500));
    if (![`https:`, `http:`].includes(r.protocol) || r.username || r.password)
      throw Error(`Нужна обычная ссылка http/https: ${t}`);
    n.sourceUrl = r.href;
  }
  return n;
}
function Fn(e, t) {
  let n = e.color ?? `#ffd7a3`;
  if (typeof n != `string` || !/^#[\da-f]{6}$/i.test(n))
    throw Error(`Нужен цвет #RRGGBB: ${t}`);
  return {
    color: n,
    intensity: Mn(e.intensity, 42, 0, 200, `${t}.intensity`),
    distance: Mn(e.distance, 13, 1, 40, `${t}.distance`),
  };
}
function In(e) {
  let t = e;
  if (t?.schemaVersion !== 1 || !Array.isArray(t.models))
    throw Error(`Нужен список моделей schemaVersion: 1`);
  let n = new Set(),
    r = new Set(),
    i = new Set();
  return t.models.map((e) => {
    if (!e || typeof e != `object`) throw Error(`Неверная запись модели`);
    let t = e,
      a = jn(t.id, `model.id`, 80),
      o = jn(t.file, `model.file`, 160);
    if (!kn.test(a) || n.has(a))
      throw Error(`Повторный или неверный ID модели: ${a}`);
    if (!/^[a-z0-9][a-z0-9_.-]*\.glb$/i.test(o) || r.has(o))
      throw Error(`Нужно уникальное имя GLB без пути: ${o}`);
    (n.add(a), r.add(o));
    let s = t.replaceFeatures ?? [];
    if (
      !Array.isArray(s) ||
      !s.every(
        (e) =>
          typeof e == `string` && /^(way|relation)\/\d+$/.test(e) && !i.has(e),
      )
    )
      throw Error(`Неверные или повторные replaceFeatures: ${a}`);
    for (let e of s) i.add(e);
    let c = {
      id: a,
      file: o,
      title: jn(t.title, `${a}.title`, 160),
      position: Nn(t.position, a),
      yaw: Mn(t.yaw, 0, -Math.PI * 2, Math.PI * 2, `${a}.yaw`),
      replaceFeatures: s,
    };
    if (t.view !== void 0) {
      let e = t.view;
      c.view = {
        label: jn(e.label, `${a}.view.label`, 160),
        position: Nn(e.position, `${a}.view`),
        yaw: Mn(e.yaw, 0, -Math.PI * 2, Math.PI * 2, `view.yaw`),
        pitch: Mn(e.pitch, 0, -1.3, 1.3, `view.pitch`),
      };
    }
    return c;
  });
}
function Ln(e) {
  let t = [],
    n = [];
  if (
    (e.traverse((r) => {
      if (!(r instanceof F)) return;
      if (r instanceof he)
        throw Error(`Коллизия должна быть статической: ${e.name}`);
      let i = r.geometry.getAttribute(`position`),
        a = r.geometry.index,
        o = t.length / 3;
      if (!i || (a?.count ?? i.count) % 3)
        throw Error(`Нужны треугольники: ${e.name}`);
      let s = new A(),
        c = r.matrixWorld.determinant() < 0;
      for (let n = 0; n < i.count; n++) {
        if (
          (s.set(i.getX(n), i.getY(n), i.getZ(n)).applyMatrix4(r.matrixWorld),
          ![s.x, s.y, s.z].every(Number.isFinite))
        )
          throw Error(`Неверный масштаб коллизии: ${e.name}`);
        t.push(s.x, s.y, s.z);
      }
      let l = a?.count ?? i.count;
      for (let e = 0; e < l; e += 3) {
        let t = a?.getX(e) ?? e,
          r = a?.getX(e + 1) ?? e + 1,
          i = a?.getX(e + 2) ?? e + 2;
        n.push(o + t, o + (c ? i : r), o + (c ? r : i));
      }
    }),
    !n.length || t.length > 9e5)
  )
    throw Error(`Нужен упрощённый меш col_: ${e.name}`);
  return { positions: new Float32Array(t), indices: new Uint32Array(n) };
}
function Rn(e, t, n) {
  let r = new a();
  ((r.name = `imported-${t.id}`),
    r.position.fromArray(t.position),
    (r.rotation.y = t.yaw),
    r.add(e),
    r.updateMatrixWorld(!0));
  let i = {
      spec: t,
      root: r,
      points: [],
      lights: [],
      colliders: [],
      triangles: 0,
      visibleMeshes: 0,
      materialNames: [],
      emissive: [],
    },
    o = new Set(),
    s = [],
    l = new Set(),
    u = new Set();
  (r.traverse((e) => {
    let n = An(e.name);
    if (!n) return;
    for (let t = e.parent; t && t !== r; t = t.parent) {
      let r = An(t.name);
      if (r?.kind === `col` && n.kind === `col`) return;
      if (r)
        throw Error(`Служебные узлы нельзя вкладывать друг в друга: ${e.name}`);
    }
    let a = `${t.id}:${n.kind}:${n.id}`;
    if (o.has(a)) throw Error(`Повторный ID: ${a}`);
    (o.add(a), l.add(e));
    let c = e.getWorldPosition(new A());
    n.kind === `col`
      ? s.push(Ln(e))
      : n.kind === `light`
        ? i.lights.push({ id: a, position: c, ...Fn(e.userData, e.name) })
        : i.points.push({
            id: a,
            kind: n.kind,
            modelId: t.id,
            position: c,
            ...Pn(e.userData, e.name),
          });
  }),
    r.traverse((e) => {
      if (!(e instanceof F)) return;
      for (let t = e; t && t !== r; t = t.parent) if (l.has(t)) return;
      let t = Array.isArray(e.material) ? e.material : [e.material];
      if (
        (t.forEach((e) => u.add(e.name)),
        (e.castShadow = !t.every((e) => e.transparent)),
        (e.receiveShadow = !0),
        (i.triangles +=
          (e.geometry.index?.count ??
            e.geometry.getAttribute(`position`).count) / 3),
        i.visibleMeshes++,
        e.userData.nightEmissive !== void 0)
      ) {
        let n = Mn(
            e.userData.nightEmissive,
            1,
            0,
            8,
            `${e.name}.nightEmissive`,
          ),
          r = t.map((t) => {
            if (!(t instanceof c))
              throw Error(`Для ночного свечения нужен PBR-материал: ${e.name}`);
            let r = t.clone();
            return (
              (r.emissiveIntensity = 0),
              i.emissive.push({ material: r, strength: n }),
              r
            );
          });
        e.material = Array.isArray(e.material) ? r : r[0];
      }
    }));
  for (let e of l) e.visible = !1;
  try {
    for (let e of s)
      i.colliders.push(
        n.createCollider(
          I.ColliderDesc.trimesh(
            e.positions,
            e.indices,
            I.TriMeshFlags.FIX_INTERNAL_EDGES,
          ),
        ),
      );
  } catch (e) {
    throw (i.colliders.forEach((e) => n.removeCollider(e, !0)), e);
  }
  return ((i.materialNames = [...u]), i);
}
var zn = class e {
    records = [];
    points = [];
    views = [];
    pool;
    assignments = [null, null, null, null];
    constructor(e) {
      this.pool = Array.from({ length: 4 }, (t, n) => {
        let r = new u(`#ffd7a3`, 0, 13, 2);
        return (
          (r.name = `imported-night-light-${n}`),
          (r.visible = !1),
          e.add(r),
          r
        );
      });
    }
    static async load(t, n) {
      let r = new URL(`models/`, document.baseURI),
        i = await fetch(new URL(`manifest.json`, r), { cache: `no-cache` });
      if (!i.ok)
        throw Error(`Нет манифеста моделей. Выполните npm run models:prepare`);
      let a = await i.json(),
        o = In(a),
        s = new e(t),
        c = new Se().setMeshoptDecoder(Oe);
      try {
        for (let e of o) {
          let i = a.models.find((t) => t.id === e.id)?.sha256 ?? ``,
            o = new URL(e.file, r);
          o.searchParams.set(`v`, i);
          let l = await fetch(o, { cache: `no-cache` });
          if (!l.ok) throw Error(`Не загрузилась модель ${e.file}`);
          let u = Rn(
            (await c.parseAsync(await l.arrayBuffer(), r.href)).scene,
            e,
            n,
          );
          // Keep the hotel's original helpers. The avenue now supplies its visible shell.
          if(e.id==='alexandrovsky' && avenueOwnsFacade('way/165504111')) u.root.children[0].visible=false;
          (s.records.push(u),
            s.points.push(...u.points),
            t.add(u.root),
            e.view &&
              s.views.push({
                id: `model-${e.id}`,
                label: e.view.label,
                position: {
                  x: e.view.position[0],
                  y: e.view.position[1],
                  z: e.view.position[2],
                },
                yaw: e.view.yaw,
                pitch: e.view.pitch,
                sourcePath: e.replaceFeatures[0] ?? e.id,
              }));
        }
      } catch (e) {
        for (let e of s.records)
          (e.colliders.forEach((e) => n.removeCollider(e, !0)),
            t.remove(e.root));
        throw (s.pool.forEach((e) => t.remove(e)), e);
      }
      return s;
    }
    update(e, t, n) {
      let r = n === `low` ? 1 : n === `balanced` ? 2 : 4;
      for (let n of this.records)
        ((n.root.visible =
          Math.hypot(e.x - n.root.position.x, e.z - n.root.position.z) < 460),
          n.emissive.forEach((e) => {
            e.material.emissiveIntensity = e.strength * t;
          }));
      let i = this.records
        .filter((e) => e.root.visible)
        .flatMap((e) => e.lights)
        .filter(
          (t) => t.position.distanceTo(new A(e.x, e.y, e.z)) < t.distance + 32,
        )
        .sort(
          (t, n) =>
            Math.hypot(t.position.x - e.x, t.position.z - e.z) -
            Math.hypot(n.position.x - e.x, n.position.z - e.z),
        )
        .slice(0, r);
      this.pool.forEach((e, n) => {
        let r = i[n];
        ((this.assignments[n] = r?.id ?? null),
          (e.visible = !!r && t > 0.025),
          r
            ? (e.position.copy(r.position),
              e.color.set(r.color),
              (e.distance = r.distance),
              (e.intensity = r.intensity * t))
            : (e.intensity = 0));
      });
    }
    snapshot() {
      return {
        models: this.records.map((e) => ({
          id: e.spec.id,
          file: e.spec.file,
          visible: e.root.visible,
          triangles: e.triangles,
          meshes: e.visibleMeshes,
          materials: e.materialNames,
          colliders: e.colliders.length,
          points: e.points.map((e) => ({
            id: e.id,
            kind: e.kind,
            title: e.title,
            radius: e.radius,
            position: { x: e.position.x, y: e.position.y, z: e.position.z },
          })),
          lightAnchors: e.lights.length,
        })),
        activeLights: this.pool.filter((e) => e.visible).length,
        lights: this.pool.map((e, t) => ({
          id: this.assignments[t],
          intensity: Number(e.intensity.toFixed(3)),
          visible: e.visible,
        })),
      };
    }
  },
  Bn = {
    "alexandrovsky:poi:architecture": [
      `Первый универмаг на этом месте открылся 1 мая 1939 года. По аудиогиду, для подъёма грузов на верхние этажи в нём установили лифт — впервые в Осетии. Проект выполнил архитектор Лев Наппельбаум.`,
      `Позднее здесь работал магазин «Детский мир». Перед строительством универмага на участке находился одноэтажный дом: в разное время в нём были кондитерская Василия Хасиева и кафе «Армхи». В 2012 году перестроенное здание открылось как гостиница «Александровский».`,
    ],
    "history:mira2": [
      `Свод описывает строительство комплекса в 1936–1937 годах. На участке прежде стояли здания ведомства путей сообщения; соседний дворец барона Штейнгеля позднее занимала городская управа.`,
      `Новый комплекс училища и Дом Советов образовали ансамбль у площади Свободы. Вдоль улицы Ленина располагался корпус, использовавшийся как общежитие.`,
    ],
    "history:mira4": [
      `В доме Сергея Киракозова размещались Владикавказский окружной суд, управление межевой частью и областная чертёжная. Киракозов был одним из основателей крупной торговой фирмы.`,
      `В сентябре 1888 года здесь открылась выставка произведений Коста Хетагурова и художника А. Г. Бабича. Свод относит постройку ко второй половине XIX века.`,
    ],
    "history:mira10": [
      `Сначала угловой дом занимала гостиница «Франция», которой управлял И. В. Прохоров; позднее владелец здания Аликпер Амир-Алиев открыл здесь гостиницу «Париж».`,
      `В трёхэтажном корпусе первый этаж предназначался для торговли, а два верхних — для гостиничных номеров. При гостинице работал ресторан. В источниках расходятся даты постройки этого корпуса: свод называет 1909 год, аудиогид — 1914-й.`,
    ],
    "history:mira11": [
      `Дом принадлежал семье предпринимателя Якова Ходякова. На фасаде свод отмечает характерные для модерна металлические вензеля, керамические вставки и растительные мотивы балконных решёток.`,
      `В разные годы здание занимали военные и партийные учреждения, издательство «Ир». С 1966 года в бывшем особняке работал республиканский краеведческий музей; позднее особняк вошёл в комплекс Национального музея.`,
    ],
    "history:mira12": [
      `Богдан Оганов был совладельцем торгового товарищества «Киракозов — Оганов». На первом этаже дома размещались торговые залы, ювелирные мастерские и фотоателье; второй этаж занимали жилые помещения.`,
      `Интерьеры украшены росписями и лепниной. В 1918–1919 годах на втором этаже работал Совет народных комиссаров Терской республики. С 1956 года здание занимает художественный музей, которому позднее присвоили имя Махарбека Туганова.`,
    ],
    "history:mira15": [
      `До появления собственного дома Общество взаимного кредита собиралось в гостинице «Париж» на другом углу. Новое здание спроектировал Павел Шмидт; общество занимало второй этаж.`,
      `Помещения внизу сдавали в аренду: здесь работали магазины и типография. В советское время в здании размещались учреждения, редакции и затем аэроклуб.`,
    ],
    "history:mira17": [
      `В 1895 году на первом этаже открылась аптека Дуговского и Шварца; в 1904 году её приобрёл А. К. Кнапп. При аптеке были лаборатория и помещения для приготовления лекарств.`,
      `В 1916 году дом купил фотограф Григорий Квитон. Аптека продолжила работать внизу, а на втором этаже разместились его квартира и фотостудия. Свод описывает дом между «Империалом» и зданием Общества взаимного кредита.`,
    ],
    "history:mira19": [
      `В рекламе начала XX века гостиница предлагала меблированные номера, читальню, ванны и ресторан. При ней был сад с летним рестораном и беседками.`,
      `Позже гостиница меняла названия: «Палас», «Кавказ», затем «Интурист». Аудиогид сообщает, что первоначальное имя «Империал» впоследствии вернулось.`,
    ],
    "history:mira23": [
      `Первый зал «Пате» открылся в апреле 1908 года в доме Александры Аксёновой и, согласно аудиогиду, вмещал 250 зрителей. После расширения в 1911 году количество мест увеличилось.`,
      `Здесь проходили киносеансы, выступления артистов и музыкальные представления; в здании работала и гостиница «Пате». В советские годы кинотеатр последовательно назывался также «Горец» и «Комсомолец».`,
    ],
    "history:mira24": [
      `Дом на углу нынешней улицы Куйбышева построил купец Егор Зипалов; затем им владели его сыновья. Кроме гостиницы здесь работали мануфактурные, галантерейные и другие магазины.`,
      `В 1882 году в «Европе» останавливался военный топограф и альпинист Андрей Пастухов. Его работа на Кавказе была связана с созданием топографических карт горных районов.`,
    ],
    "history:mira26": [
      `Иван Уланов более тридцати лет был гласным городской думы и занимался вопросами образования и здравоохранения. Один из своих домов он передал для устройства бесплатной Михайловской лечебницы.`,
      `В начале XX века дом на углу проспекта и нынешней улицы Куйбышева перешёл Ризе Асанову и Аликперу Нагиеву. Верхний этаж сдавали под жильё, первый — под торговые заведения, в том числе ювелирный магазин.`,
    ],
    "history:mira31-35": [
      `В этих торгово-жилых домах первые этажи занимали магазины, вторые использовались для жилья. Свод выделяет двухэтажные дома Колесникова и братьев Тушмаловых вдоль проспекта и угловой дом Туганова.`,
      `У дома № 31 был балкон с ажурным навесом; у № 33 свод описывает несколько балконов и декоративные завершения фасада. Границы отдельных домов в игровой модели пока приблизительны.`,
    ],
    "history:mira34": [
      `В особняке размещалась публичная библиотека, а в начале XX века — Коммерческое собрание со своей библиотекой. В зале проводили музыкальные вечера, спектакли и другие встречи; помещения первого этажа сдавали в аренду.`,
      `В 1920–1921 годах здесь работал отдел народного образования; в его подотделе искусств служил Михаил Булгаков. Позднее в здании находились библиотеки, в том числе республиканская юношеская библиотека.`,
    ],
    "history:mira36": [
      `Свод описывает торговые помещения на первом этаже и жильё на втором; двор был доступен через проезд в южной части дома. Семья Кацияна поселилась здесь в 1893 году.`,
      `Артур Кациян занимался живописью и авиацией. В гимназические годы он делал декорации для постановок Евгения Вахтангова, позднее учился в Мюнхене и выступал с показательными полётами.`,
    ],
    "history:mira38": [
      `В комплекс входили магазин на проспекте, склады и два двора; корпуса различались архитектурой, но составляли единый ансамбль. Магазин возвели в 1910 году по проекту Павла Шмидта.`,
      `Фирма «Киракозов — Оганов» занималась торговлей мануфактурой. Два двухэтажных крыла соединяли магазин с дворовыми складскими объёмами.`,
    ],
    "history:mira40": [
      `Свод описывает угловой дом с башенкой и корпус, соединённый с ним пониженной вставкой с аркой во двор. На первом этаже размещались разные торговые заведения.`,
      `Среди них в источнике названы аптекарский магазин, магазин модного платья и книжный магазин с библиотекой и читальным залом. Электротеатр «Модерн» в 1907 году, вероятно, находился в восточном корпусе.`,
    ],
    "history:mira53": [
      `Кинематограф построили в 1913 году по проекту архитекторов Ф. Ф. Гута, П. П. Шмидта и А. А. Навроцкого. Первый показ, согласно своду, состоялся 6 октября 1913 года.`,
      `Посетители входили со стороны проспекта через главное здание, а зрительный зал был вытянут в глубину квартала. В аудиогиде говорится, что в 1953 году кинотеатр переименовали в «Родину».`,
    ],
    "history:mira42": [
      `Сергей Маркович Киракозов был купцом и домовладельцем. В региональном реестре дом указан по двум адресам: проспект Мира, 42 и улица Джанаева, 19.`,
      `В 2023 году сообщалось о согласованном проекте восстановления фасадного декора и балконных ограждений. Это описание проекта на момент публикации; состояние и выполнение работ требуют отдельной проверки.`,
    ],
    "history:mira44": [
      `В акте экспертизы дом Марандовых указан как выявленный объект культурного наследия по адресу проспект Мира, 44 / улица Маяковского, 22.`,
      `В названии объекта зафиксировано, что в феврале 1919 года здесь скрывались участники борьбы за советскую власть в Северной Осетии. Фасад в игре стилизован по фотографии и не является обмером здания.`,
    ],
    "history:mira54": [
      `Основное здание гостиницы стояло на углу нынешних проспекта Мира и улицы Кирова. Гостиничные номера располагались на втором этаже, а на первом работали администрация и ресторан.`,
      `Свод и аудиогид приводят разные даты открытия гостиницы — соответственно 1879 и 1891 годы. В начале XX века через гостиницу продавали билеты на автомобильные рейсы во Владикавказ и Тифлис.`,
    ],
    "history:mira55": [
      `Отделение гостиницы открыли на противоположном углу в 1910 году. Оба корпуса «Гранд-Отеля» вместе формировали перспективу проспекта у пересечения с нынешней улицей Кирова.`,
      `Аудиогид сообщает, что в августе 1918 года здание филиала сгорело во время боёв и долго оставалось полуразрушенным.`,
    ],
    "history:theatre": [
      `Инициатором создания театра был начальник Терской области Михаил Лорис-Меликов. Комитет по устройству театра создали в 1869 году; летом началось строительство здания.`,
      `Театр открылся в апреле 1871 года спектаклем «Маскарад» по пьесе Лермонтова. Здание впоследствии перестраивали и расширяли; имя Евгения Вахтангова театру присвоили в 1996 году.`,
    ],
  },
  J = (e) => document.getElementById(e),
  Vn = class {
    profile;
    points;
    markers = new Map();
    camera;
    hooks;
    dialog = J(`import-dialog`);
    prompt = J(`import-interact`);
    favorite = J(`import-favorite`);
    raycaster = new ie();
    enabled = !1;
    nearest = null;
    openedId = null;
    constructor(t, n, r, i, a) {
      ((this.profile = a),
        (this.points = t),
        (this.camera = r),
        (this.hooks = i));
      for (let r of t) {
        let t = document.createElement(`canvas`);
        t.width = t.height = 128;
        let i = t.getContext(`2d`);
        ((i.fillStyle = `#19383a`),
          (i.strokeStyle = `#e8c78c`),
          (i.lineWidth = 5),
          i.beginPath(),
          i.roundRect(7, 7, 114, 114, r.kind === `poi` ? 57 : 22),
          i.fill(),
          i.stroke(),
          (i.fillStyle = `#f4ead7`),
          (i.textAlign = `center`),
          (i.textBaseline = `middle`),
          (i.font = r.kind === `poi` ? `italic 80px Georgia` : `64px Arial`),
          i.fillText(r.kind === `poi` ? `i` : `⌂`, 64, 68));
        let a = new Ce(t);
        a.colorSpace = e;
        let o = new De(new se({ map: a, transparent: !0, depthWrite: !1 }));
        ((o.name = `place-marker-` + r.id),
          o.position.copy(r.position),
          o.scale.setScalar(0.65),
          (o.visible = !1),
          (o.userData.pointId = r.id),
          n.add(o),
          this.markers.set(r.id, o));
      }
      (J(`import-continue`).addEventListener(`click`, () => this.close(!0)),
        J(`import-menu`).addEventListener(`click`, () => this.close(!1)),
        J(`import-close`).addEventListener(`click`, () => this.close(!1)),
        this.favorite.addEventListener(`click`, () => {
          this.openedId &&
            this.dialog.open &&
            (this.profile.toggleFavorite(this.openedId),
            this.updateFavorite(this.openedId));
        }),
        this.dialog.addEventListener(`cancel`, (e) => {
          (e.preventDefault(), this.close(!1));
        }));
    }
    update(e, t) {
      ((this.enabled = t), (this.nearest = null));
      let n = 1 / 0;
      for (let r of this.points) {
        let i = Math.hypot(e.x - r.position.x, e.z - r.position.z),
          a = this.markers.get(r.id);
        ((a.visible = t && i < 65),
          t &&
            i <= r.radius &&
            Math.abs(e.y + 0.76 - r.position.y) < 2.5 &&
            i < n &&
            ((n = i), (this.nearest = r)),
          (a.material.opacity = i < 18 ? 1 : 0.7));
      }
      ((this.prompt.hidden = !this.nearest || !t),
        this.nearest &&
          (J(`import-interact-name`).textContent = this.nearest.title));
    }
    setCamera(e, t = !1) {
      ((this.camera = e),
        this.markers.forEach((e) => {
          e.scale.setScalar(t ? 1.5 : 0.65);
        }));
    }
    interact(e, t = !1, n = new ue(0, 0)) {
      if (!this.enabled || this.dialog.open) return !1;
      let r = this.nearest;
      if (t) {
        this.raycaster.setFromCamera(n, this.camera);
        let e = this.raycaster.intersectObjects(
          [...this.markers.values()].filter((e) => e.visible),
        );
        r = e.length
          ? (this.points.find((t) => t.id === e[0].object.userData.pointId) ??
            null)
          : null;
      }
      if (!r || Math.hypot(e.x - r.position.x, e.z - r.position.z) > r.radius)
        return !1;
      ((this.openedId = r.id),
        (this.prompt.hidden = !0),
        (this.enabled = !1),
        this.markers.forEach((e) => {
          e.visible = !1;
        }),
        (J(`import-eyebrow`).textContent =
          r.kind === `poi` ? `МЕСТО · АРХИТЕКТУРА` : `ВИТРИНА`),
        (J(`import-title`).textContent = r.title),
        (J(`import-description`).textContent = r.description));
      let i = J(`import-details`),
        a = J(`import-details-content`),
        o = Bn[r.id] ?? [];
      ((i.open = !1), (i.hidden = o.length === 0), a.replaceChildren());
      for (let e of o) {
        let t = document.createElement(`p`);
        ((t.textContent = e), a.append(t));
      }
      let s = J(`import-reference`);
      ((s.textContent = r.attribution ? `Источник: ` + r.attribution : ``),
        (s.hidden = !r.attribution),
        (J(`import-address`).textContent = r.address ?? ``),
        (J(`import-address`).hidden = !r.address));
      let c = J(`import-reference-links`);
      c.replaceChildren();
      for (let e of r.referenceLinks ?? []) {
        let t = new URL(e.url);
        if (t.protocol !== `https:` || t.username || t.password) continue;
        let n = document.createElement(`a`);
        ((n.className = `story-dialog-source`),
          (n.href = t.href),
          (n.target = `_blank`),
          (n.rel = `noopener noreferrer`),
          (n.textContent = e.title + ` ↗`),
          c.append(n));
      }
      c.hidden = !c.childElementCount;
      let l = J(`import-source`);
      return (
        (l.hidden = !r.sourceUrl),
        r.sourceUrl
          ? ((l.href = r.sourceUrl), (l.textContent = `Место на карте ↗`))
          : l.removeAttribute(`href`),
        frameSubject(this.dialog,r.position),this.profile.visit(r.id),
        this.updateFavorite(r.id),
        this.hooks.open(),
        this.dialog.showModal(),
        J(`import-continue`).focus(),
        !0
      );
    }
    updateFavorite(e) {
      let t = this.profile.value.favorites.includes(e);
      this.favorite.setAttribute(`aria-pressed`, String(t));
    }
    close(e) {
      this.dialog.open &&
        (this.dialog.close(), (this.openedId = null), this.hooks.close(e));
    }
    hide() {
      ((this.enabled = !1),
        (this.nearest = null),
        (this.prompt.hidden = !0),
        this.markers.forEach((e) => {
          e.visible = !1;
        }),
        this.dialog.open && (this.dialog.close(), (this.openedId = null)));
    }
    snapshot() {
      return {
        nearest: this.nearest?.id ?? null,
        open: this.openedId,
        dialogOpen: this.dialog.open,
      };
    }
  },
  Hn = {
    man: { label: `Мужчина`, coat: `#385d79` },
    young: { label: `Парень`, coat: `#d7983f` },
    woman: { label: `Девушка`, coat: `#a35767` },
  },
  Un = {
    preset: { label: `Как у персонажа`, color: null },
    ochre: { label: `Охристый`, color: `#d7983f` },
    teal: { label: `Бирюзовый`, color: `#33867b` },
    blue: { label: `Синий`, color: `#385d79` },
    burgundy: { label: `Бордовый`, color: `#a35767` },
  },
  Wn = {
    preset: { label: `Как у персонажа`, color: null },
    black: { label: `Чёрный`, color: `#262125` },
    brown: { label: `Каштановый`, color: `#664034` },
    blond: { label: `Светлый`, color: `#cda15b` },
    red: { label: `Рыжий`, color: `#a25031` },
    gray: { label: `Седой`, color: `#abaaad` },
  },
  Gn = {
    preset: { label: `Как у персонажа` },
    short: { label: `Короткие` },
    long: { label: `Длинные` },
  },
  Kn = {
    jacket: { label: `Куртка` },
    hoodie: { label: `Толстовка` },
    sweater: { label: `Свитер` },
  },
  qn = `vladikavkaz:visitor:v1`,
  Jn = {
    avatar: `young`,
    coat: `preset`,
    hairColor: `preset`,
    hairstyle: `preset`,
    outfit: `jacket`,
  },
  Yn = 256;
function Xn(e) {
  let t = e,
    n = (e, t, n) => (typeof t == `string` && Object.hasOwn(e, t) ? t : n);
  return {
    avatar: n(Hn, t?.avatar, Jn.avatar),
    coat: n(Un, t?.coat, Jn.coat),
    hairColor: n(Wn, t?.hairColor, Jn.hairColor),
    hairstyle: n(Gn, t?.hairstyle, Jn.hairstyle),
    outfit: n(Kn, t?.outfit, Jn.outfit),
  };
}
function Zn(e) {
  return typeof e == `string` ? e.trim().slice(0, 32).trimEnd() : ``;
}
function Qn(e) {
  return Array.isArray(e)
    ? [
        ...new Set(
          e.filter(
            (e) =>
              typeof e == `string` && /^[a-z0-9][a-z0-9:_-]{0,95}$/i.test(e),
          ),
        ),
      ].slice(0, Yn)
    : [];
}
function $n() {
  return { version: 1, ...Jn, name: ``, visited: [], favorites: [] };
}
function er(e) {
  if (!e) return null;
  try {
    let t = JSON.parse(e);
    return t?.version === 1
      ? {
          version: 1,
          ...Xn(t),
          name: Zn(t.name),
          visited: Qn(t.visited),
          favorites: Qn(t.favorites),
        }
      : null;
  } catch {
    return null;
  }
}
var tr = class {
    current = $n();
    persistent;
    storage;
    constructor(e) {
      ((this.storage = e), (this.persistent = e !== null), this.refresh());
    }
    get value() {
      return this.current;
    }
    get available() {
      return this.persistent;
    }
    refresh() {
      if (this.persistent && this.storage)
        try {
          this.current =
            er(this.storage.getItem(`vladikavkaz:visitor:v1`)) ?? this.current;
        } catch {
          this.persistent = !1;
        }
    }
    saveIdentity(e, t) {
      (this.refresh(), this.save({ ...this.current, ...Xn(e), name: Zn(t) }));
    }
    visit(e) {
      (this.refresh(),
        this.current.visited.includes(e) ||
          this.save({
            ...this.current,
            visited: Qn([e, ...this.current.visited]),
          }));
    }
    toggleFavorite(e) {
      this.refresh();
      let t = this.current.favorites.includes(e)
        ? this.current.favorites.filter((t) => t !== e)
        : Qn([e, ...this.current.favorites]);
      this.save({ ...this.current, favorites: t });
    }
    save(e) {
      if (((this.current = e), this.storage))
        try {
          (this.storage.setItem(qn, JSON.stringify(e)), (this.persistent = !0));
        } catch {
          this.persistent = !1;
        }
    }
  },
  nr = class {
    root = new a();
    torso = new a();
    legs = [];
    arms = [];
    beard = new a();
    longHair = new a();
    jacket = new a();
    hoodie = new a();
    sweater = new a();
    coat = new c({ roughness: 0.82 });
    hair = new c({ roughness: 0.82 });
    constructor(e = !1) {
      let t = (e) => new c({ color: e, roughness: 0.82 }),
        r = t(`#fff0cc`),
        i = t(`#dcab82`),
        o = t(`#273c43`),
        s = t(`#267879`),
        l = e
          ? new n({
              color: `#ffe7a0`,
              transparent: !0,
              opacity: 0.48,
              depthFunc: 6,
              depthWrite: !1,
              toneMapped: !1,
            })
          : null,
        u = (e, t, n, r, i, a) => {
          let o = new F(t, n);
          if (
            (o.position.set(r, i, a),
            (o.castShadow = !0),
            (o.receiveShadow = !0),
            e.add(o),
            l)
          ) {
            let n = new F(t, l);
            (n.position.copy(o.position), (n.renderOrder = 50), e.add(n));
          }
        };
      (this.root.add(this.torso),
        this.torso.add(
          this.beard,
          this.longHair,
          this.jacket,
          this.hoodie,
          this.sweater,
        ),
        u(this.torso, new O(0.25, 0.38, 3, 8), this.coat, 0, 1.04, 0),
        u(this.torso, new ae(0.08, 0.09, 0.15, 8), i, 0, 1.44, 0.02),
        u(this.torso, new w(0.26, 12, 10), i, 0, 1.71, 0.02),
        u(
          this.torso,
          new w(0.27, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.49),
          this.hair,
          0,
          1.76,
          -0.025,
        ),
        u(this.torso, new M(0.3, 0.36, 0.16), s, 0, 1.1, -0.27),
        u(this.torso, new M(0.22, 0.12, 0.06), r, 0, 1.02, -0.365),
        u(this.jacket, new w(0.24, 10, 8), r, 0, 1.32, -0.035),
        u(this.jacket, new M(0.035, 0.45, 0.03), r, 0, 1.07, 0.245),
        u(this.hoodie, new w(0.26, 10, 8), this.coat, 0, 1.32, -0.13),
        u(this.hoodie, new M(0.23, 0.1, 0.052), r, 0, 0.96, 0.232),
        u(this.sweater, new M(0.4, 0.12, 0.23), r, 0, 1.08, 0.14),
        u(
          this.beard,
          new w(0.163, 10, 7, 0, Math.PI * 2, Math.PI * 0.51, Math.PI * 0.49),
          this.hair,
          0,
          1.58,
          0.13,
        ),
        u(this.longHair, new O(0.14, 0.26, 4, 8), this.hair, 0, 1.55, -0.195));
      for (let e of [-1, 1]) {
        (u(this.torso, new w(0.025, 6, 5), o, e * 0.09, 1.73, 0.254),
          u(
            this.longHair,
            new O(0.067, 0.28, 4, 7),
            this.hair,
            e * 0.205,
            1.52,
            -0.092,
          ));
        let t = new a();
        (t.position.set(e * 0.14, 0.72, 0),
          this.root.add(t),
          this.legs.push(t),
          u(t, new O(0.105, 0.4, 3, 8), o, 0, -0.29, 0),
          u(t, new M(0.24, 0.14, 0.34), r, 0, -0.65, 0.065));
        let n = new a();
        (n.position.set(e * 0.32, 1.25, 0),
          this.torso.add(n),
          this.arms.push(n),
          u(n, new O(0.085, 0.32, 3, 8), this.coat, e * 0.02, -0.21, 0),
          u(n, new w(0.09, 8, 6), i, e * 0.02, -0.46, 0.02));
      }
      this.setLook(Jn);
    }
    setLook({ avatar: e, coat: t, hairColor: n, hairstyle: r, outfit: i }) {
      (this.coat.color.set(Un[t].color ?? Hn[e].coat),
        this.hair.color.set(
          Wn[n].color ?? (e === `woman` ? `#322527` : `#473127`),
        ),
        (this.beard.visible = e === `man`),
        (this.longHair.visible =
          r === `long` || (r === `preset` && e === `woman`)),
        (this.jacket.visible = i === `jacket`),
        (this.hoodie.visible = i === `hoodie`),
        (this.sweater.visible = i === `sweater`),
        this.root.scale.set(
          e === `man` ? 1.13 : e === `woman` ? 0.93 : 1,
          e === `man` ? 1.06 : e === `woman` ? 0.97 : 1,
          1,
        ));
    }
    pose(e, t) {
      (this.legs.forEach((t, n) => {
        t.rotation.x = (n ? -1 : 1) * e;
      }),
        this.arms.forEach((t, n) => {
          t.rotation.x = (n ? 1 : -1) * e * 0.8;
        }),
        (this.torso.position.y = t));
    }
    dispose() {
      let e = new Set(),
        t = new Set();
      (this.root.traverse((n) => {
        if (n instanceof F) {
          e.add(n.geometry);
          for (let e of Array.isArray(n.material) ? n.material : [n.material])
            t.add(e);
        }
      }),
        e.forEach((e) => e.dispose()),
        t.forEach((e) => e.dispose()),
        this.root.removeFromParent());
    }
  },
  rr = location.hash === "#mira1210" ? {x:-49.47,y:.9,z:-492.8} : location.hash === "#mira129" ? {x:-43.6,y:.9,z:-396.7} : location.hash === "#park128" ? {x:-18.2,y:.9,z:-180.7} : location.hash === "#square127" ? {x:38.2,y:.9,z:17.44} : location.hash === "#muztorg" ? {x:-6.72,y:.9,z:-246.71} : location.hash === "#museum" ? {x:-38.9,y:.9,z:-476.65} : location.hash === "#artbar" ? {x:-44.52,y:.9,z:-525.59} : location.hash === "#mira20" ? {x:-49.8,y:.9,z:-561.2} : { x: -123.538, y: 0.9, z: -1128.976 },
  ir = { x: -78.2, y: 0.9, z: -618 },
  ar = class {
    camera = new SoftCamera(58,1,.12,1250);
    avatar = new a();
    yaw = Math.PI / 4;
    focus = new A();
    desiredFocus = new A();
    position = new A();
    previous = new A();
    visitor = new nr(false);
    phase = 0;
    stride = 0;
    facing = Math.PI;
    elevation = .145;
    viewHeight = 10;
    targetHeight = 10;
    aspect = 1;
    initialized = !1;
    reducedMotion = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    halo;
    constructor(t) {
      ((this.camera.name = `walk-isometric-camera`),
        (this.avatar.name = `isometric-visitor`),
        (this.avatar.visible = !1),
        this.avatar.add(this.visitor.root),
        this.avatar.scale.setScalar(1.02),traveller(this));
      let r = document.createElement(`canvas`);
      ((r.width = 128), (r.height = 64));
      let i = r.getContext(`2d`);
      ((i.fillStyle = `#23443d`),
        i.beginPath(),
        i.roundRect(4, 4, 120, 45, 12),
        i.fill(),
        (i.fillStyle = `#f7d291`),
        (i.font = `bold 28px Arial`),
        (i.textAlign = `center`),
        i.fillText(`ВЫ`, 64, 36),
        i.beginPath(),
        i.moveTo(55, 50),
        i.lineTo(73, 50),
        i.lineTo(64, 62),
        i.fill());
      let a = new Ce(r);
      a.colorSpace = e;
      let o = new De(
        new se({ map: a, depthTest: !1, depthWrite: !1, toneMapped: !1 }),
      );
      ((o.position.y = 2.7),
        o.scale.set(2.5, 1.25, 1),
        (o.renderOrder = 52),
        o.visible=false,this.avatar.add(o),
        (this.halo = new F(
          new _(0.65, 0.84, 40),
          new n({
            color: `#ffe5a4`,
            transparent: !0,
            opacity: 0.9,
            depthTest: !1,
            depthWrite: !1,
            side: 2,
            toneMapped: !1,
          }),
        )),
        (this.halo.rotation.x = -Math.PI / 2),
        (this.halo.position.y = 0.07),
        (this.halo.renderOrder = 51),
        this.halo.visible=false,this.avatar.add(this.halo),
        t.add(this.avatar),
        this.reset(rr));
    }
    setLook(e) {
      this.visitor.setLook(e);
    }
    setEnabled(e) {
      this.avatar.visible = e;document.body.classList.toggle("mira-orbit",e);
    }
    reset(e, t = Math.PI / 4) {
      ((this.yaw = t,this.facing=t+Math.PI,this.avatar.rotation.y=this.facing),
        this.position.set(e.x, e.y, e.z),
        this.previous.copy(this.position),
        this.follow=this.position.clone(),this.pull=0,this.blend=0,this.focus.set(e.x, 1, e.z),
        this.desiredFocus.copy(this.focus),
        (this.initialized = !0),
        (this.stride = 0),
        (this.phase = 0),
        this.placeCamera());
    }
    resize(e, t) {
      ((this.aspect = e / Math.max(t, 1)), this.project());
    }
    zoom(e) {
      this.targetHeight = f.clamp(this.targetHeight * Math.exp(e), 5.3, 85);
    }
    orbit(dx,dy){
      this.elevation=f.clamp(this.elevation+dy,.085,1.505);
      this.rotate(dx);
    }
    behind(){
      this.elevation=.145;
      this.rotate(this.avatar.rotation.y + Math.PI - this.yaw);
    }
    rotate(e) {
      Number.isFinite(e) &&
        ((this.yaw = Math.atan2(
          Math.sin(this.yaw + e),
          Math.cos(this.yaw + e),
        )),
        this.placeCamera());
    }
    resetZoom() {
      this.targetHeight = 10;
    }
    get height() {
      return this.targetHeight;
    }
    project() {
      this.camera.aspect=this.aspect; this.camera.updateProjectionMatrix();
    }
    placeCamera(){
      const b=this.blend||0, y=this.yaw+b*(this.shotAngle||0), dx=Math.sin(y), dz=Math.cos(y);
      const dist=f.lerp(this.viewHeight+Math.min(this.viewHeight*.105,1.45)*(this.pull||0),this.shotHeight||10,b);
      const anchor=(this.follow||this.position).clone();
      if(b)anchor.lerp(this.shotCenter,b);
      const elev=f.lerp(this.elevation,this.shotPitch||.6,b);
      const radius=dist*Math.hypot(.70,.57), arm=radius*Math.cos(elev);
      const pitch=elev-Math.atan2(.57,.70)+.453+b*.115;
      // Preserve the original framing and leave headroom even at maximum tilt.
      this.camera.near=Math.max(radius*.48,radius-14);
      this.camera.updateProjectionMatrix();
      this.camera.position.set(anchor.x+dx*arm,anchor.y+radius*Math.sin(elev),anchor.z+dz*arm);
      this.camera.lookAt(this.camera.position.x-dx,this.camera.position.y-Math.tan(pitch),this.camera.position.z-dz);
      if(b){
        if(innerWidth>=850)this.camera.rotateY(-b*Math.atan(Math.min(innerWidth*.45,550)/innerHeight*.404));
        else this.camera.rotateX(-b*.18);
      }
      this.camera.updateMatrixWorld();
    }
    update(e, t, n, r, i) {
      (this.initialized || this.reset(t),
        this.position.set(
          f.lerp(n.x, t.x, r),
          f.lerp(n.y, t.y, r),
          f.lerp(n.z, t.z, r),
        ));
      let a = this.position.x - this.previous.x,
        o = this.position.z - this.previous.z,
        s = Math.hypot(a, o),
        c = i && s > 5e-4 && s < 2;
      c && ((this.facing = Math.atan2(a, o)), (this.phase += s * 5));
      cameraMove(this,e,c?s/Math.max(.001,e):0,i);
      let l = 1 - Math.exp(-12 * e);
      this.stride = f.lerp(this.stride, +!!c, l);
      let u = Math.atan2(
        Math.sin(this.facing - this.avatar.rotation.y),
        Math.cos(this.facing - this.avatar.rotation.y),
      );
      ((this.avatar.rotation.y += u * l),
        this.avatar.position.set(
          this.position.x,
          this.position.y - 0.87,
          this.position.z,
        ));
      let d = Math.sin(this.phase) * 0.65 * this.stride;
      (this.visitor.pose(
        d,
        this.reducedMotion
          ? 0
          : Math.abs(Math.sin(this.phase)) * 0.045 * this.stride,
      ),
        this.previous.copy(this.position));
      for (let e of [`x`, `z`]) {
        let t = this.position[e] - this.desiredFocus[e];
        Math.abs(t) > 3 && (this.desiredFocus[e] += t - Math.sign(t) * 3);
      }
      (this.focus.lerp(
        this.desiredFocus,
        this.reducedMotion ? 1 : 1 - Math.exp(-5 * e),
      ),
        (this.viewHeight = f.lerp(
          this.viewHeight,
          this.targetHeight,
          1 - Math.exp(-10 * e),
        )),
        this.project(),
        this.placeCamera());
    }
    snapshot() {
      return {
        projection: `perspective`, elevation:this.elevation,
        yaw: this.yaw,
        cameraPosition: this.camera.position.toArray(),
        viewHeight: this.viewHeight,
        zoomTarget: this.targetHeight,
        focus: this.focus.toArray(),
        avatarPosition: this.avatar.position.toArray(),
        avatarVisible: this.avatar.visible,
        facing: this.avatar.rotation.y,
        stride: this.stride,
        phase: this.phase,
      };
    }
  },
  Y = (e) => document.getElementById(e),
  or = class {
    renderer;
    context;
    model = new nr();
    scene = new ce();
    camera;
    target;
    pixels;
    frame;
    constructor(t, n) {
      ((this.renderer = t), (this.context = n));
      let { width: r, height: i } = n.canvas,
        a = (1.24 * r) / i;
      ((this.camera = new s(-a, a, 1.24, -1.24, 0.1, 20)),
        this.camera.position.set(2.8, 2.45, 5),
        this.camera.lookAt(0, 1, 0),
        (this.target = new pe(r, i, { colorSpace: e })),
        (this.pixels = new Uint8Array(r * i * 4)),
        (this.frame = n.createImageData(r, i)),
        (this.scene.background = new S(`#24464a`)));
      let o = new ee(`#fff2d6`, 2);
      (o.position.set(-2, 4, 4),
        this.scene.add(this.model.root, o, new h(`#fff0d4`, `#78a2ab`, 1.65)));
    }
    draw(e) {
      this.model.setLook(e);
      let t = this.renderer.getRenderTarget(),
        { width: n, height: r } = this.target;
      try {
        (this.renderer.setRenderTarget(this.target),
          this.renderer.render(this.scene, this.camera),
          this.renderer.readRenderTargetPixels(
            this.target,
            0,
            0,
            n,
            r,
            this.pixels,
          ));
      } finally {
        this.renderer.setRenderTarget(t);
      }
      let i = n * 4;
      for (let e = 0; e < r; e++) {
        let t = (r - 1 - e) * i;
        this.frame.data.set(this.pixels.subarray(t, t + i), e * i);
      }
      this.context.putImageData(this.frame, 0, 0);
    }
  },
  sr = class {
    store;
    renderer;
    applyLook;
    online;
    dialog = Y(`visitor-dialog`);
    form = Y(`visitor-form`);
    coat = Y(`visitor-coat`);
    hair = Y(`visitor-hair`);
    hairstyle = Y(`visitor-hairstyle`);
    outfit = Y(`visitor-outfit`);
    name = Y(`visitor-name`);
    save = Y(`visitor-save`);
    filter = Y(`visitor-place-filter`);
    list = Y(`visitor-places`);
    previewCanvas = Y(`visitor-preview`);
    pointById;
    preview;
    previewFrame = 0;
    constructor(e, t, n, r, i) {
      ((this.store = e),
        (this.renderer = t),
        (this.applyLook = r),
        (this.online = i),
        (this.pointById = new Map(n.map((e) => [e.id, e]))),
        (this.name.maxLength = 32));
      let a = Y(`visitor-avatars`);
      for (let [e, t] of Object.entries(Hn)) {
        let n = document.createElement(`label`),
          r = document.createElement(`input`);
        ((r.type = `radio`), (r.name = `avatar`), (r.value = e));
        let i = document.createElement(`span`);
        ((i.textContent = t.label), n.append(r, i), a.append(n));
      }
      let o = [
        [this.coat, Un],
        [this.hair, Wn],
        [this.hairstyle, Gn],
        [this.outfit, Kn],
      ];
      for (let [e, t] of o)
        for (let [n, r] of Object.entries(t)) e.add(new Option(r.label, n));
      (Y(`visitor-close`).addEventListener(`click`, () => this.dialog.close()),
        Y(`visitor-cancel`).addEventListener(`click`, () =>
          this.dialog.close(),
        ),
        this.form.addEventListener(`change`, (e) => {
          e.target !== this.name && this.drawPreview();
        }),
        this.form.addEventListener(`submit`, async (e) => {
          if ((e.preventDefault(), this.save.disabled)) return;
          let t = this.readLook();
          this.save.disabled = !0;
          try {
            (this.online.account
              ? await this.online.saveLook(t)
              : this.store.saveIdentity(t, this.name.value),
              this.refreshLook(),
              this.dialog.open && this.dialog.close());
          } catch {
            Y(`visitor-storage`).textContent = this.online.account
              ? `Не удалось сохранить внешность в аккаунте. Попробуйте ещё раз.`
              : `Сессия истекла. Чтобы сохранить внешность в аккаунте, войдите снова.`;
          } finally {
            this.save.disabled = !1;
          }
        }),
        this.filter.addEventListener(`change`, () => this.renderPlaces()),
        this.refreshLook());
    }
    show() {
      if (this.dialog.open) return;
      (this.store.refresh(), this.refreshLook());
      let e = this.store.value,
        t = this.online.account,
        n = t?.look ?? e,
        r = this.form.elements.namedItem(`avatar`);
      ((r.value = n.avatar),
        (this.coat.value = n.coat),
        (this.hair.value = n.hairColor),
        (this.hairstyle.value = n.hairstyle),
        (this.outfit.value = n.outfit),
        (this.name.value = t?.nickname ?? e.name),
        (this.name.readOnly = !!t),
        (Y(`visitor-name-label`).textContent = t ? `Ник` : `Имя (по желанию)`),
        (Y(`visitor-storage`).textContent = t
          ? `Внешность сохраняется в аккаунте. Мои места доступны в этом браузере.`
          : this.store.available
            ? `Профиль и места сохраняются в этом браузере.`
            : `Хранилище недоступно. Изменения действуют до закрытия страницы.`),
        (this.filter.value = `all`));
      let i = e.visited.some((e) => this.pointById.has(e));
      ((this.filter.hidden = !i),
        (Y(`visitor-filter-label`).hidden = !i),
        this.renderPlaces(),
        this.dialog.showModal(),
        this.drawPreview(),
        this.form.querySelector(`input:checked`)?.focus({ preventScroll: !0 }));
    }
    refreshLook() {
      this.applyLook(this.online.account?.look ?? this.store.value);
    }
    readLook() {
      return Xn(Object.fromEntries(new FormData(this.form)));
    }
    drawPreview() {
      this.previewFrame ||= requestAnimationFrame(() => {
        if (((this.previewFrame = 0), !this.dialog.open)) return;
        let e = this.previewCanvas.getContext(`2d`);
        if (!e) return;
        this.preview ??= new or(this.renderer, e);
        let t = this.readLook();
        (this.preview.draw(t),
          this.previewCanvas.setAttribute(
            `aria-label`,
            `Предпросмотр персонажа в 3D. ` + Hn[t.avatar].label,
          ));
      });
    }
    renderPlaces() {
      let { visited: e, favorites: t } = this.store.value,
        n = this.filter.value === `favorites`;
      this.list.replaceChildren();
      for (let r of n ? t : e) {
        let e = this.pointById.get(r);
        if (!e) continue;
        let n = document.createElement(`details`),
          i = document.createElement(`summary`),
          a = document.createElement(`p`);
        if (
          ((i.textContent = e.title + (t.includes(r) ? ` · В избранном` : ``)),
          (a.textContent = e.description),
          n.append(i),
          e.address)
        ) {
          let t = document.createElement(`p`);
          ((t.textContent = e.address), n.append(t));
        }
        if ((n.append(a), e.attribution)) {
          let t = document.createElement(`small`);
          ((t.textContent = e.attribution), n.append(t));
        }
        this.list.append(n);
      }
      let r = Y(`visitor-journal-empty`);
      ((r.hidden = this.list.childElementCount > 0),
        (r.textContent = n
          ? `Добавьте место в избранное из его карточки.`
          : `Здесь появятся карточки мест, которые вы откроете на прогулке.`));
    }
  },
  cr = class {
    available = !1;
    account = null;
    room = { players: [] };
    onChange = () => {};
    onDisconnect = (e) => {};
    socket = null;
    lastUpdate = -1 / 0;
    base = new URL(`./online/`, window.location.href);
    get connected() {
      return this.socket?.readyState === WebSocket.OPEN;
    }
    async check() {
      try {
        let { account: e } = await this.request(`session`);
        ((this.available = !0), this.setAccount(e));
      } catch {}
    }
    async signIn(e, t, n, r) {
      let i = await this.request(e, `POST`, {
        nickname: t,
        password: n,
        ...(e === `register` && { look: r }),
      });
      this.setAccount(i.account);
    }
    async signOut() {
      (await this.request(`logout`, `POST`),
        this.leave(),
        this.setAccount(null));
    }
    async saveLook(e) {
      let t = await this.request(`appearance`, `PATCH`, { look: e });
      this.setAccount(t.account);
    }
    async join() {
      if (!this.account)
        throw Error(`Войдите в аккаунт, чтобы начать онлайн-прогулку.`);
      if (this.connected) return;
      this.leave();
      let e = new URL(`room`, this.base);
      e.protocol = e.protocol === `https:` ? `wss:` : `ws:`;
      let t = new WebSocket(e);
      ((this.socket = t),
        await new Promise((e, n) => {
          let r = window.setTimeout(() => {
            (t.close(), n(Error(`Сервер не ответил. Попробуйте ещё раз.`)));
          }, 7e3);
          (t.addEventListener(
            `open`,
            () => {
              (window.clearTimeout(r),
                (this.lastUpdate = -1 / 0),
                this.onChange(),
                e());
            },
            { once: !0 },
          ),
            t.addEventListener(`message`, (e) => {
              if (this.socket === t)
                try {
                  let t = JSON.parse(e.data);
                  Array.isArray(t.players) && (this.room = t);
                } catch {}
            }),
            t.addEventListener(
              `close`,
              (e) => {
                (window.clearTimeout(r),
                  n(
                    Error(
                      `Не удалось войти в общую прогулку. Попробуйте ещё раз.`,
                    ),
                  ),
                  this.socket === t &&
                    ((this.socket = null),
                    (this.room = { players: [] }),
                    this.onChange(),
                    e.code === 4001
                      ? this.onDisconnect(
                          `Онлайн-прогулка открыта в другой вкладке.`,
                        )
                      : e.code !== 1e3 &&
                        this.onDisconnect(
                          `Связь прервалась. Чтобы вернуться, откройте «Онлайн-прогулку» в меню.`,
                        )));
              },
              { once: !0 },
            ));
        }));
    }
    send(e, t, n, r, i) {
      let a = this.socket;
      if (
        a?.readyState !== WebSocket.OPEN ||
        e - this.lastUpdate < 100 ||
        a.bufferedAmount > 8192
      )
        return;
      this.lastUpdate = e;
      let o = [t, n, r, i];
      a.send(JSON.stringify(o));
    }
    leave() {
      let e = this.socket;
      ((this.socket = null),
        (this.room = { players: [] }),
        e && e.close(1e3),
        this.onChange());
    }
    setAccount(e) {
      ((this.account = e), this.onChange());
    }
    async request(e, t = `GET`, n) {
      let r = await fetch(new URL(e, this.base), {
        method: t,
        signal: AbortSignal.timeout(t === `GET` ? 3500 : 1e4),
        ...(n && {
          body: JSON.stringify(n),
          headers: { "Content-Type": `application/json` },
        }),
      });
      if (!r.headers.get(`content-type`)?.includes(`application/json`))
        throw Error(`Сервер недоступен.`);
      let i = await r.json();
      if (!r.ok)
        throw (
          e === `appearance` &&
            r.status === 401 &&
            (this.leave(), this.setAccount(null)),
          Error(i.error ?? `Сервер временно недоступен.`)
        );
      if (!i || !(`account` in i)) throw Error(`Сервер недоступен.`);
      return i;
    }
  },
  X = (e) => document.getElementById(e),
  lr = class {
    online;
    dialog = X(`online-dialog`);
    trigger = X(`online-open`);
    login = X(`online-login`);
    title = X(`online-title`);
    form = X(`online-form`);
    nickname = X(`online-nickname`);
    password = X(`online-password`);
    note = X(`online-note`);
    submit = X(`online-submit`);
    switchMode = X(`online-switch`);
    join = X(`online-join`);
    edit = X(`online-edit`);
    logout = X(`online-logout`);
    status = X(`online-status`);
    mode = `login`;
    busy = !1;
    lastCount = -1;
    constructor(e, t, n, r) {
      ((this.online = e),
        this.trigger.addEventListener(`click`, () =>
          this.show(e.account ? `login` : `register`),
        ),
        this.login.addEventListener(`click`, () => this.show(`login`)),
        X(`online-close`).addEventListener(`click`, () => this.dialog.close()),
        this.dialog.addEventListener(`close`, () => {
          this.password.value = ``;
        }),
        this.switchMode.addEventListener(`click`, () => {
          (this.setMode(this.mode === `login` ? `register` : `login`),
            this.nickname.focus());
        }),
        this.form.addEventListener(`submit`, async (n) => {
          n.preventDefault();
          let r = this.password.value;
          ((this.password.value = ``),
            await this.run(() =>
              e.signIn(this.mode, this.nickname.value, r, t()),
            ),
            this.dialog.open && e.account && this.join.focus());
        }),
        this.join.addEventListener(`click`, () => {
          e.connected
            ? e.leave()
            : this.run(async () => {
                (await e.join(),
                  this.dialog.open ? (this.dialog.close(), n()) : e.leave());
              });
        }),
        this.edit.addEventListener(`click`, () => {
          (this.dialog.close(), r());
        }),
        this.logout.addEventListener(`click`, () => {
          this.run(() => e.signOut());
        }));
    }
    show(e) {
      (this.setMode(e),
        this.dialog.showModal(),
        (this.online.account ? this.join : this.nickname).focus());
    }
    setMode(e) {
      ((this.mode = e),
        (this.password.value = ``),
        (this.password.autocomplete =
          e === `login` ? `current-password` : `new-password`),
        (this.note.textContent =
          e === `register` ? `Придумайте пароль от 10 символов.` : ``),
        this.render());
    }
    render() {
      let e = this.online.account;
      ((this.trigger.hidden = !this.online.available),
        (this.trigger.textContent = e
          ? `Онлайн-прогулка`
          : `Зарегистрироваться`),
        (this.login.hidden = !this.online.available || !!e),
        (this.form.hidden = !!e),
        (X(`online-account`).hidden = !e),
        (X(`online-nickname-display`).textContent = e?.nickname ?? ``),
        (this.title.textContent = e
          ? `Онлайн-прогулка`
          : this.mode === `login`
            ? `Вход`
            : `Регистрация`),
        (this.submit.textContent =
          this.mode === `login` ? `Войти` : `Зарегистрироваться`),
        (this.switchMode.textContent =
          this.mode === `login`
            ? `Создать аккаунт`
            : `Уже есть аккаунт? Войти`),
        (this.join.textContent = this.online.connected
          ? `Покинуть онлайн-прогулку`
          : `Начать онлайн-прогулку`));
      for (let e of [
        this.submit,
        this.switchMode,
        this.join,
        this.edit,
        this.logout,
      ])
        e.disabled = this.busy;
    }
    updateStatus(e) {
      this.status.hidden = !e || !this.online.connected;
      let t = this.online.room.players.length + 1;
      t !== this.lastCount &&
        ((this.lastCount = t), (this.status.textContent = `Онлайн · ${t}`));
    }
    async run(e) {
      if (!this.busy) {
        ((this.busy = !0),
          (this.note.textContent = `Подождите…`),
          this.render());
        try {
          (await e(), (this.note.textContent = ``));
        } catch (e) {
          this.note.textContent =
            e instanceof Error ? e.message : `Не удалось связаться с сервером.`;
        } finally {
          ((this.busy = !1), this.render());
        }
      }
    }
  };
function ur(t) {
  let n = document.createElement(`canvas`);
  ((n.width = 460), (n.height = 72));
  let r = n.getContext(`2d`);
  r.font = `bold 34px Arial`;
  let i = Math.min(452, r.measureText(t).width + 36),
    a = (n.width - i) / 2;
  ((r.fillStyle = `#352945`),
    r.beginPath(),
    r.roundRect(a, 4, i, 54, 14),
    r.moveTo(222, 56),
    r.lineTo(230, 69),
    r.lineTo(238, 56),
    r.fill(),
    (r.fillStyle = `#f9e9ff`),
    (r.textAlign = `center`),
    r.fillText(t, 230, 43, i - 18));
  let o = new Ce(n);
  o.colorSpace = e;
  let s = new De(new se({ map: o, depthWrite: !1, toneMapped: !1 }));
  return (s.scale.set(8.7, 1.36, 1), (s.position.y = 4.1), s);
}
var dr = class {
    root = new a();
    model = new nr();
    label;
    target = new A();
    phase = 0;
    stride = 0;
    targetAngle = 0;
    look = null;
    constructor(e, t) {
      ((this.label = ur(e.nickname)),
        this.root.add(this.model.root, this.label),
        (this.root.visible = !1),
        this.follow(e),
        this.root.position.copy(this.target),
        (this.model.root.rotation.y = this.targetAngle),
        t.add(this.root));
    }
    follow(e) {
      let [t, n, r, i] = e.pose;
      (this.target.set(t, n - 0.87, r), (this.targetAngle = i));
      let a = e.look;
      (this.look &&
        Object.entries(a).every(([e, t]) => this.look?.[e] === t)) ||
        ((this.look = a),
        this.model.setLook(a),
        this.model.root.scale.multiplyScalar(1.6));
    }
    tick(e, t, n, r) {
      let i = this.root.position.distanceTo(this.target),
        a = 1 - Math.exp(-13 * e);
      i > 12
        ? this.root.position.copy(this.target)
        : this.root.position.lerp(this.target, a);
      let o = this.root.position.x - t,
        s = this.root.position.z - n;
      ((this.root.visible = o * o + s * s < 19600),
        this.root.scale.setScalar(r ? 1 : 1 / 1.6));
      let c = this.targetAngle - this.model.root.rotation.y;
      ((this.model.root.rotation.y += Math.atan2(Math.sin(c), Math.cos(c)) * a),
        (this.stride = f.lerp(this.stride, +(i > 0.025 && i < 12), a)),
        i < 12 && (this.phase += i * a * 4),
        this.model.pose(Math.sin(this.phase) * 0.65 * this.stride, 0));
    }
    dispose() {
      (this.model.dispose(),
        this.label.material.map?.dispose(),
        this.label.material.dispose(),
        this.root.removeFromParent());
    }
  },
  fr = class {
    scene;
    visitors = new Map();
    previous = null;
    constructor(e) {
      this.scene = e;
    }
    update(e, t, n, r, i) {
      if (e !== this.previous) {
        this.previous = e;
        let t = new Set(e.players.map((e) => e.id));
        for (let [e, n] of this.visitors)
          t.has(e) || (n.dispose(), this.visitors.delete(e));
        for (let t of e.players) {
          let e = this.visitors.get(t.id);
          e ? e.follow(t) : this.visitors.set(t.id, new dr(t, this.scene));
        }
      }
      for (let e of this.visitors.values()) e.tick(t, n, r, i);
    }
    visibleCount() {
      return [...this.visitors.values()].filter((e) => e.root.visible).length;
    }
  },
  Z = (e) => document.getElementById(e),
  Q = Z(`world`),
  pr = Z(`menu`),
  mr = Z(`start`),
  hr = Z(`start-label`),
  gr = Z(`notice`),
  _r = Z(`diagnostics`),
  vr = Z(`menu-title`),
  yr = Z(`menu-description`),
  $ = `loading`;
document.body.dataset.state = $;
var br = null;
function xr(e) {
  document.documentElement.removeAttribute('data-await')
  const noGL=/webgl|gl context/i.test(String(e))
  const box=document.createElement('main')
  box.id='preview187'
  box.innerHTML=`<style>
  #preview187{display:block;position:fixed;inset:0;z-index:2147483647;overflow:auto;background:#201c2b;color:#fff4e3;font:16px/1.48 manrope,system-ui,sans-serif;padding:clamp(16px,4vh,46px) 5vw;text-align:left}
  #preview187 section{width:min(100%,890px,max(590px,94vh));margin:auto}#preview187 h1{font:500 clamp(26px,4vw,48px)/1.17 playfair-display,Georgia,serif;color:#fff4e3;margin:10px 0}
  #preview187 img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;object-position:center;background:#120c47;image-rendering:pixelated;border-radius:8px}
  #preview187 p{margin:8px 0 16px;max-width:780px;font:inherit;color:#e3d3cc}
  #preview187 .cap{font:700 12px/1.5 manrope,system-ui;letter-spacing:.13em;color:#ffc495}
  #preview187 div{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px auto}
  #preview187 button{appearance:none;display:inline-block;width:auto;cursor:pointer;background:#3a3045;color:#fff2df;border:1px solid #73627c;padding:9px 16px;font:600 14px/1.25 manrope,system-ui;border-radius:8px}
  #preview187 button[aria-pressed=true]{background:#ffcf9c;color:#292235}
  #preview187 button:hover{border-color:#ffcf9c}
  </style><section><span class="cap">ВЛАДИКАВКАЗ · ПРОСПЕКТ МИРА · v18.18</span>
  <h1>${noGL?'Для прогулки нужен WebGL 2':'Не удалось загрузить квартал'}</h1>
  <p>${noGL?'Откройте ссылку на компьютере в Chrome или Edge с включённым аппаратным ускорением. Если вы уже в браузере, проверьте настройки графики и перезапустите его.':'Проверьте подключение к интернету и повторите загрузку в актуальном браузере.'}</p>
  <span class="cap">КАДРЫ ИЗ ИГРЫ · ВИД С НАЛЬЧИКСКОЙ</span>
  <div><button data-frame="day">День</button><button data-frame="sun">Закат</button><button data-frame="night">Ночь</button><button id="restart187">Повторить запуск</button></div>
  <img alt="Квартал между Нальчикской и Алагирской" width="896" height="504">
  </section>`
  document.body.replaceChildren(box)
  const select=key=>{
   for(const btn of box.querySelectorAll('[data-frame]'))btn.setAttribute('aria-pressed',String(btn.dataset.frame===key))
   box.querySelector('img').src='./preview/'+key+'.png?v=1818.1'
  }
  for(const btn of box.querySelectorAll('[data-frame]'))btn.onclick=()=>select(btn.dataset.frame)
  box.querySelector('#restart187').onclick=()=>location.reload()
  select('sun')
  console.error('District initialization failed',e)
}
Sr().catch(xr);
async function Sr() {
  let e = new ve({
    canvas: Q,
    antialias: false,
    powerPreference: `high-performance`,
  });
  (e.setPixelRatio(Math.min(devicePixelRatio, 1.5)),
    (e.shadowMap.enabled = !0),
    (e.shadowMap.type = 1),
    (e.toneMapping = 4),
    (e.toneMappingExposure = 1.1));
  let t = new ce();
  ((t.background = new S(`#bed5dc`)), (t.fog = new y(`#bed5dc`, 170, 340)));
  let n = new d(68, 1, 0.2, 1400);
  n.rotation.order = `YXZ`;
  let r = new ar(t),
    i = !1,
    a = new h(`#e1eff2`, `#a59d82`, 2);
  t.add(a);
  let o = new ee(`#fff0d0`, 2.6);
  ((o.castShadow = !0),
    o.shadow.mapSize.set(2048, 2048),
    (o.shadow.camera.left = o.shadow.camera.bottom = -95),
    (o.shadow.camera.right = o.shadow.camera.top = 95),
    (o.shadow.camera.near = 0.5),
    (o.shadow.camera.far = 230),
    (o.shadow.normalBias = 0.08),
    (o.shadow.bias = -1e-4),
    t.add(o, o.target));
  let s = () => {
    let t = Q.clientWidth,
      i = Q.clientHeight;
    (e.setSize(t, i, !1),
      (n.aspect = t / i),
      n.updateProjectionMatrix(),
      r.resize(t, i));
  };
  (window.addEventListener(`resize`, s), s());
  let c = ot.load((e, t) => {
      ((hr.textContent = `Готовим кварталы…`),
        (gr.textContent = `Загружаем центр города · ${e} из ${t} секторов`));
    }, rr),
    [l] = await Promise.all([c, I.init()]);
  t.add(l.root);
  new qe(l.data,l.manifest,t,l.materials.paving.map);
  const city = await import('./geo/city.js');
  await city.start(e,t,n,o,l,Q,updateMiraAvenue);
}
