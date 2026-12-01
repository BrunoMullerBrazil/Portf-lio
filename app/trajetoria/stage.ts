// Generated from the Figma frame "Minha Trajetória" (1279 × 16181).
// Coordinates are Figma px inside the frame; the page scales them to the
// stage width. Order = stacking order (first is at the back), as in Figma.
// Images are the layer exports already in the repo (assets/png3, root),
// converted to WebP in public/assets/trajetoria/figma/.

export const FRAME_W = 1279;
export const FRAME_H = 16181;

// type = digitado letra a letra · drop = cai e quica · zoom = vem do close · drive = entra rodando pela direita
export type Anim = "fade" | "rise" | "pop" | "wipe" | "type" | "drop" | "zoom" | "drive" | "none";
type Base = { i: number; x: number; y: number; w: number; anim?: Anim; blend?: string; z?: number };
export type ImgItem = Base & { kind: "img"; src: string; h: number };
export type RectItem = Base & { kind: "rect"; h: number; color: string };
export type TextItem = Base & {
  kind: "text";
  tag?: "h1" | "p";
  rot: number; // CSS degrees (Figma rotation inverted)
  font: "poppins" | "syne" | "montserrat";
  weight: number;
  size: number;
  lh: number;
  ls: number; // em
  color: string;
  align: "left" | "center";
  opacity?: number;
  shadow?: boolean;
  text?: string;
  html?: string;
  items?: [string, number][]; // checklist lines with their own y
};
export type StageItem = ImgItem | RectItem | TextItem;

export const STAGE: StageItem[] = [
  { kind: "img", i: 1, src: "l01.webp", x: 0, y: 0, w: 1279, h: 2633, anim: "fade" },
  { kind: "img", i: 2, src: "l02.webp", x: 2, y: 1179, w: 1277, h: 2218, anim: "fade" },
  { kind: "img", i: 3, src: "l03.webp", x: 0, y: 5651, w: 1279, h: 2848, anim: "fade" },
  { i: 4, kind: "text", x: 2, y: 2499, w: 1280, rot: 0, font: "poppins", weight: 800, size: 508, lh: 1.1396, ls: -0.08, color: "#4f79ad", align: "center", opacity: 0.9, blend: "multiply", shadow: true, anim: "fade", text: "2020" },
  { kind: "img", i: 5, src: "l05.webp", x: 992, y: 0, w: 287, h: 849, anim: "rise" },
  { kind: "img", i: 6, src: "l06.webp", x: 0, y: 0, w: 370, h: 404, anim: "rise" },
  { kind: "img", i: 7, src: "l07.webp", x: 0, y: 3295, w: 1279, h: 1413, anim: "fade" },
  { kind: "img", i: 8, src: "l08.webp", x: 774, y: 0, w: 506, h: 528, anim: "rise" },
  { kind: "img", i: 9, src: "l09.webp", x: 774, y: 0, w: 505, h: 612, anim: "rise" },
  { kind: "img", i: 10, src: "l10.webp", x: 0, y: 0, w: 667, h: 628, anim: "rise" },
  { kind: "img", i: 11, src: "l11.webp", x: 311, y: 0, w: 869, h: 435, anim: "rise" },
  { kind: "img", i: 12, src: "l12.webp", x: 568, y: 918, w: 711, h: 736, anim: "rise" },
  { kind: "img", i: 13, src: "l13.webp", x: 0, y: 2674, w: 1279, h: 895, anim: "fade" },
  { i: 14, kind: "rect", x: 2, y: 8963, w: 1277, h: 2732, color: "#efefef", anim: "none" },
  { kind: "img", i: 15, src: "l15.webp", x: 0, y: 2762, w: 1279, h: 720, anim: "fade" },
  { kind: "img", i: 16, src: "l16.webp", x: 847, y: 361, w: 333, h: 368, anim: "rise" },
  { kind: "img", i: 17, src: "l17.webp", x: 147, y: 523, w: 338, h: 385, anim: "rise" },
  { i: 18, kind: "text", tag: "h1", x: 363, y: 514, w: 588, rot: -3.1, font: "montserrat", weight: 900, size: 112, lh: 0.898, ls: -0.03, color: "#ffffff", align: "center", opacity: 0.96, text: "Minha Trajetória", z: 2 },
  { i: 19, kind: "text", x: 543, y: 729, w: 525, rot: -1.4, font: "montserrat", weight: 900, size: 45, lh: 0.898, ls: -0.03, color: "#ffffff", align: "center", text: "PROFISSIONAL", z: 2 },
  { kind: "img", i: 20, src: "l20.webp", x: 568, y: 506, w: 473, h: 473, blend: "overlay", anim: "rise" },
  { kind: "img", i: 21, src: "l21.webp", x: 0, y: 6207, w: 784, h: 952, anim: "rise" },
  { i: 22, kind: "text", x: 129, y: 1102, w: 542, rot: 0, font: "syne", weight: 400, size: 34, lh: 1.1396, ls: 0, color: "#ffffff", align: "left", text: "Comecei a editar MUITO CEDO.\nVídeo de jogo, porque era o que dava pra fazer com o computador de casa. Aos catorze abri o After Effects pela primeira vez e não fechei mais. Aos 23, isso vira uma conta estranha...", anim: "type" },
  { kind: "img", i: 23, src: "l23.webp", x: 855, y: 1133, w: 49, h: 49, anim: "pop" },
  { kind: "img", i: 24, src: "l24.webp", x: 929, y: 1102, w: 57, h: 57, anim: "pop" },
  { kind: "img", i: 25, src: "l25.webp", x: 988, y: 1129, w: 84, h: 53, anim: "pop" },
  { kind: "img", i: 26, src: "l26.webp", x: 353, y: 2752, w: 452, h: 507, anim: "zoom" },
  { kind: "img", i: 27, src: "l27.webp", x: 384, y: 2991, w: 357, h: 427, anim: "rise" },
  { kind: "img", i: 28, src: "l28.webp", x: 0, y: 412, w: 1030, h: 1096, anim: "fade" },
  { kind: "img", i: 29, src: "l29.webp", x: 0, y: 400, w: 969, h: 1056, anim: "rise" },
  { kind: "img", i: 30, src: "l30.webp", x: 279, y: 6683, w: 573, h: 573, anim: "rise" },
  { kind: "img", i: 31, src: "l31.webp", x: 0, y: 0, w: 1279, h: 2448, blend: "color-burn", anim: "fade" },
  { kind: "img", i: 32, src: "l32.webp", x: 508, y: 446, w: 557, h: 535, anim: "rise", z: 1 },
  { kind: "img", i: 33, src: "l33.webp", x: 0, y: 3208, w: 622, h: 295, anim: "rise", z: 2 },
  { kind: "img", i: 34, src: "l34.webp", x: 444, y: 3067, w: 835, h: 466, anim: "rise", z: 2 },
  { kind: "img", i: 35, src: "l35.webp", x: 647, y: 6452, w: 632, h: 654, anim: "rise" },
  { kind: "img", i: 36, src: "l36.webp", x: 107, y: 1477, w: 1073, h: 1073, anim: "fade" },
  { kind: "img", i: 37, src: "l37.webp", x: 549, y: 3661, w: 471, h: 475, anim: "rise" },
  { kind: "img", i: 38, src: "l38.webp", x: 444, y: 3599, w: 653, h: 661, anim: "rise" },
  { kind: "img", i: 39, src: "l39.webp", x: 747, y: 3984, w: 413, h: 439, anim: "rise" },
  { kind: "img", i: 40, src: "l40.webp", x: 660, y: 3936, w: 585, h: 596, anim: "rise" },
  { kind: "img", i: 41, src: "l41.webp", x: 241, y: 6247, w: 673, h: 673, anim: "drop" },
  { kind: "img", i: 42, src: "l42.webp", x: 201, y: 2045, w: 871, h: 490, anim: "rise" },
  { i: 43, kind: "text", x: 348, y: 1962, w: 602, rot: 0, font: "poppins", weight: 400, size: 43, lh: 1.1396, ls: 0, color: "#000000", align: "center", html: "Tenho mais horas dentro dessas ferramentas do que <b>muita</b> gente com o <b>dobro</b> da minha idade" },
  { kind: "img", i: 44, src: "l44.webp", x: 781, y: 1987, w: 171, h: 192, blend: "darken", anim: "rise" },
  { i: 45, kind: "text", x: 235, y: 2479, w: 808, rot: 0, font: "poppins", weight: 800, size: 80, lh: 1.1396, ls: 0, color: "#4f79ad", align: "center", blend: "multiply", shadow: true, text: "A câmera veio em" },
  { kind: "img", i: 46, src: "l46.webp", x: 89, y: 3511, w: 603, h: 867, anim: "rise", z: 3 },
  { kind: "img", i: 47, src: "l47.webp", x: 104, y: 3535, w: 538, h: 802, anim: "rise", z: 3 },
  { kind: "img", i: 48, src: "l48.webp", x: 173, y: 3906, w: 39, h: 39, anim: "pop", z: 3 },
  { kind: "img", i: 49, src: "l49.webp", x: 173, y: 3961, w: 39, h: 39, anim: "pop", z: 3 },
  { kind: "img", i: 50, src: "l50.webp", x: 173, y: 4019, w: 39, h: 39, anim: "pop", z: 3 },
  { kind: "img", i: 51, src: "l51.webp", x: 173, y: 4077, w: 39, h: 39, anim: "pop", z: 3 },
  { i: 52, kind: "text", x: 184, y: 3846, w: 379, rot: 0, font: "syne", weight: 400, size: 31, lh: 1.1396, ls: -0.08, color: "#362183", align: "center", text: "Antes dela veio o resto:", anim: "type", z: 3 },
  { i: 53, kind: "text", x: 212, y: 3902, w: 379, rot: 0, font: "syne", weight: 400, size: 31, lh: 1.1396, ls: -0.08, color: "#362183", align: "left", items: [["colar adesivo", 3902], ["separar material", 3957], ["comprovar mídia", 4015], ["chegar em casa de madrugada depois de meta de evento batida.", 4073]], anim: "type", z: 3 },
  { i: 54, kind: "text", x: 202, y: 4912, w: 921, rot: 3.6, font: "poppins", weight: 700, size: 59, lh: 0.87, ls: -0.11, color: "#568293", align: "left", text: "Fiz a cadeia inteira\nde baixo pra cima" },
  { i: 55, kind: "text", x: 193, y: 5078, w: 921, rot: 3.6, font: "poppins", weight: 700, size: 59, lh: 0.87, ls: -0.11, color: "#568293", align: "left", text: "e isso muda\no que eu escuto\nquando alguém\nexplica" },
  { i: 56, kind: "text", x: 146, y: 5823, w: 1017, rot: 1, font: "poppins", weight: 700, size: 55, lh: 0.87, ls: -0.11, color: "#568293", align: "left", text: "No meio disso passei um tempo estudando" },
  { i: 58, kind: "text", x: 145, y: 6140, w: 1017, rot: 1, font: "poppins", weight: 700, size: 55, lh: 0.87, ls: -0.11, color: "#568293", align: "left", text: "O que ficou não foi só o conteúdo, mas um jeito de olhar, e ele tem nome..." },
  { i: 59, kind: "text", x: 784, y: 6376, w: 1017, rot: 1, font: "syne", weight: 400, size: 128, lh: 0.87, ls: -0.11, color: "#000000", align: "left", text: "Marc\nBloch" },
  { i: 60, kind: "text", x: 790, y: 6627, w: 415, rot: 1, font: "syne", weight: 400, size: 40, lh: 1.22, ls: -0.11, color: "#000000", align: "left", text: "escreveu sobre o ofício do historiador enquanto estava na resistência francesa; foi morto antes de terminar o livro." },
  { kind: "img", i: 61, src: "l61.webp", x: 408, y: 4638, w: 871, h: 904, anim: "rise" },
  { kind: "img", i: 62, src: "l62.webp", x: 354, y: 5174, w: 626, h: 626, anim: "rise" },
  { i: 63, kind: "text", x: 188, y: 5398, w: 921, rot: -6.7, font: "poppins", weight: 300, size: 59, lh: 0.87, ls: -0.11, color: "#4c4c4c", align: "center", text: "por que\num projeto\nnão\ndeu certo." },
  { kind: "img", i: 64, src: "l64.webp", x: 262, y: 5355, w: 771, h: 1327, anim: "pop" },
  { kind: "img", i: 65, src: "l65.webp", x: 0, y: 7070, w: 1279, h: 1756, anim: "fade" },
  { i: 66, kind: "text", x: 283, y: 7327, w: 718, rot: 0.3, font: "syne", weight: 400, size: 64, lh: 1.22, ls: -0.11, color: "#000000", align: "left", text: "A ideia dele que eu carrego é que os documentos mais reveladores são os que testemunham sem querer. Ninguém escreve um recibo pensando em contar como se vivia. Mas é o recibo que conta.", anim: "type" },
  { kind: "img", i: 67, src: "l67.webp", x: 0, y: 8585, w: 822, h: 577, anim: "rise" },
  { kind: "img", i: 68, src: "l68.webp", x: 411, y: 8554, w: 868, h: 608, anim: "rise" },
  { kind: "img", i: 69, src: "l69.webp", x: 411, y: 8677, w: 459, h: 514, anim: "rise" },
  { i: 70, kind: "text", x: 501, y: 8795, w: 278, rot: 0, font: "syne", weight: 400, size: 56, lh: 1.2, ls: 0, color: "#000000", align: "center", text: "Eu leio empresa assim.", anim: "type" },
  { kind: "img", i: 71, src: "l71.webp", x: 272, y: 9211, w: 736, h: 1308, anim: "rise" },
  { kind: "img", i: 72, src: "l72.webp", x: 361, y: 9546, w: 559, h: 567, anim: "rise" },
  { i: 73, kind: "text", x: 102, y: 9281, w: 1096, rot: 0, font: "poppins", weight: 400, size: 31, lh: 1.5, ls: 0, color: "#000000", align: "center", text: "O filme institucional é o que a empresa quer dizer sobre si." },
  { i: 74, kind: "rect", x: 118, y: 9276, w: 1043, h: 58, color: "#4f79ad", blend: "color-burn", anim: "wipe" },
  { i: 75, kind: "text", x: 381, y: 10200, w: 513, rot: 0, font: "poppins", weight: 400, size: 24, lh: 1.5, ls: 0, color: "#000000", align: "left", text: "O que ela é aparece na legenda escrita às pressas" },
  { kind: "img", i: 76, src: "l76.webp", x: 0, y: 10441, w: 1279, h: 3076, blend: "luminosity", anim: "fade" },
  { kind: "img", i: 77, src: "l77.webp", x: 473, y: 11428, w: 534, h: 535, anim: "rise" },
  { kind: "img", i: 78, src: "l78.webp", x: 336, y: 10297, w: 623, h: 468, anim: "rise" },
  { i: 79, kind: "text", x: 352, y: 10651, w: 596, rot: 0, font: "poppins", weight: 400, size: 32, lh: 1.5, ls: 0, color: "#000000", align: "center", text: "ou na foto que não foi auditada" },
  { kind: "img", i: 80, src: "l80.webp", x: 270, y: 10506, w: 735, h: 341, blend: "multiply", anim: "rise" },
  { kind: "img", i: 81, src: "l81.webp", x: 2, y: 14080, w: 1277, h: 2101, anim: "fade" },
  { kind: "img", i: 82, src: "l82.webp", x: 0, y: 11695, w: 1279, h: 2480, anim: "fade" },
  { kind: "img", i: 83, src: "l83.webp", x: 101, y: 10996, w: 1080, h: 1350, anim: "fade" },
  { kind: "img", i: 84, src: "l84.webp", x: 101, y: 13524, w: 1080, h: 1350, anim: "fade" },
  { i: 85, kind: "text", x: 135, y: 10967, w: 1012, rot: 0, font: "poppins", weight: 400, size: 32, lh: 1.5, ls: 0, color: "#000000", align: "center", text: "É ali que aparece o tamanho que a empresa acha que tem. Quase sempre é menor do que o tamanho REAL dela" },
  { kind: "img", i: 86, src: "l86.webp", x: 0, y: 11809, w: 1279, h: 2396, anim: "fade" },
  { kind: "img", i: 87, src: "l87.webp", x: 0, y: 11905, w: 1276, h: 2270, anim: "drive" },
  { kind: "img", i: 88, src: "l88.webp", x: 0, y: 13735, w: 962, h: 1406, anim: "rise" },
  { kind: "img", i: 89, src: "l89.webp", x: 0, y: 11525, w: 1279, h: 1646, anim: "fade" },
  { i: 90, kind: "text", x: 217, y: 11983, w: 837, rot: 0, font: "poppins", weight: 400, size: 35, lh: 1.5, ls: 0, color: "#000000", align: "center", text: "Passei três anos dentro do marketing de uma concessionária Toyota, assistente e depois analista. Campanha, evento, mídia, métrica, conversão, respondendo por resultado em vez de entregar arquivo.", anim: "type" },
  { kind: "img", i: 91, src: "l91.webp", x: 148, y: 12844, w: 978, h: 978, anim: "rise" },
  { i: 92, kind: "text", x: 222, y: 13277, w: 837, rot: 0, font: "poppins", weight: 400, size: 35, lh: 1.5, ls: 0, color: "#000000", align: "center", text: "deixaram de ser a mesma\npergunta pra mim." },
  { i: 93, kind: "text", x: 133, y: 12547, w: 837, rot: 0, font: "poppins", weight: 400, size: 35, lh: 1.5, ls: 0, color: "#000000", align: "center", text: "peça bonita" },
  { i: 94, kind: "text", x: 515, y: 12625, w: 837, rot: 0, font: "poppins", weight: 400, size: 35, lh: 1.5, ls: 0, color: "#000000", align: "center", text: "peça que move alguma coisa" },
  { i: 95, kind: "text", x: 292, y: 12586, w: 837, rot: 0, font: "poppins", weight: 400, size: 35, lh: 1.5, ls: 0, color: "#000000", align: "center", text: "e" },
  { i: 96, kind: "text", x: -81, y: 12562, w: 837, rot: 0, font: "poppins", weight: 400, size: 35, lh: 1.5, ls: 0, color: "#000000", align: "center", text: "Foi ali que" },
  { kind: "img", i: 97, src: "l97.webp", x: 456, y: 13730, w: 823, h: 1141, anim: "rise" },
  { kind: "img", i: 98, src: "l98.webp", x: 794, y: 12233, w: 352, h: 305, anim: "rise" },
];
