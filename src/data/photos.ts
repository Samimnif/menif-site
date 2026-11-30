// Photos of the monuments built or restored by the Menif master builders, in Sfax.
// Originals copied from www.menif.com ("صور" section). Files live in src/assets/photos/<id>.jpg.
// To add a photo: put the file in src/assets/photos/ and add an entry below with a caption per language.
import type { Lang } from '../i18n/ui';

type Caption = Record<Lang, string>;
export interface Photo { id: number; caption: Caption }
export interface PhotoGroup { title: Caption; anchor: string; photos: Photo[] }

export const photoGroups: PhotoGroup[] = [
  {
    anchor: 'great-mosque',
    title: { ar: 'الجامع الكبير', fr: 'La Grande Mosquée', en: 'The Great Mosque' },
    photos: [
      { id: 75, caption: { ar: 'المحراب الذي بناه المعلم طاهر بن احمد المنيف', fr: 'Le mihrab bâti par le maître Taher ibn Ahmed al-Menif', en: 'The mihrab built by the master Taher ibn Ahmed al-Menif' } },
      { id: 79, caption: { ar: 'الأبيات المنقوشة بالخط الكوفي على المحراب', fr: 'Les vers gravés en coufique sur le mihrab', en: 'The verses carved in Kufic script on the mihrab' } },
      { id: 80, caption: { ar: 'تفصيل من الزخرفة المنقوشة على المحراب', fr: 'Détail du décor gravé du mihrab', en: 'Detail of the carved decoration of the mihrab' } },
      { id: 77, caption: { ar: 'باب من أبواب الجامع', fr: "Une des portes de la mosquée", en: 'One of the mosque doors' } },
      { id: 81, caption: { ar: 'جدار الجامع وشبابيكه', fr: 'Le mur de la mosquée et ses fenêtres', en: "The mosque's wall and windows" } },
      { id: 82, caption: { ar: 'لوحة منقوشة على جدار الجامع', fr: 'Plaque gravée sur le mur de la mosquée', en: "Carved plaque on the mosque's wall" } },
      { id: 74, caption: { ar: 'لوحة تعريفية بالجامع الكبير', fr: "Panneau d'information sur la Grande Mosquée", en: 'Information panel about the Great Mosque' } },
      { id: 78, caption: { ar: 'لوحة تعريفية مع مخطط الجامع', fr: 'Panneau avec le plan de la mosquée', en: 'Panel showing the plan of the mosque' } },
    ],
  },
  {
    anchor: 'omar-kammoun',
    title: { ar: 'مئذنة عمر كمون', fr: "Le minaret d'Omar Kammoun", en: 'The minaret of Omar Kammoun' },
    photos: [
      { id: 70, caption: { ar: 'المئذنة التي شيدها المعلم محمد المنيف وأخوه قاسم', fr: 'Le minaret élevé par le maître Mohamed al-Menif et son frère Kacem', en: 'The minaret built by the master Mohamed al-Menif and his brother Kacem' } },
      { id: 72, caption: { ar: 'المئذنة بنهج برج النار', fr: 'Le minaret, rue Borj Ennar', en: 'The minaret on Rue Borj Ennar' } },
      { id: 71, caption: { ar: 'الواجهة الشمالية للمئذنة', fr: 'La façade nord du minaret', en: "The minaret's north face" } },
      { id: 73, caption: { ar: 'القوسان المتجاوران على الواجهة الشمالية', fr: 'Les deux arcs voisins de la façade nord', en: 'The two neighbouring arches on the north face' } },
      { id: 69, caption: { ar: 'مدخل الجامع', fr: "L'entrée de la mosquée", en: 'The entrance of the mosque' } },
    ],
  },
  {
    anchor: 'bab-diwan',
    title: { ar: 'باب الديوان', fr: 'Bab Diwan', en: 'Bab Diwan' },
    photos: [
      { id: 98, caption: { ar: 'باب الديوان والسور من الساحة', fr: 'Bab Diwan et les remparts vus de la place', en: 'Bab Diwan and the walls seen from the square' } },
      { id: 99, caption: { ar: 'باب الديوان', fr: 'Bab Diwan', en: 'Bab Diwan' } },
      { id: 97, caption: { ar: 'أبواب باب الديوان', fr: 'Les portes de Bab Diwan', en: 'The gates of Bab Diwan' } },
      { id: 51, caption: { ar: 'باب من أبواب باب الديوان', fr: 'Une des portes de Bab Diwan', en: 'One of the gates of Bab Diwan' } },
      { id: 52, caption: { ar: 'قوس الباب', fr: "L'arc de la porte", en: 'The arch of the gate' } },
      { id: 58, caption: { ar: 'الباب الداخلي', fr: 'La porte intérieure', en: 'The inner gate' } },
      { id: 56, caption: { ar: 'قوس الباب من الداخل', fr: "L'arc de la porte, vu de l'intérieur", en: 'The arch of the gate, from inside' } },
      { id: 54, caption: { ar: 'لوحة فوق الباب', fr: 'Plaque au-dessus de la porte', en: 'Plaque above the gate' } },
      { id: 57, caption: { ar: 'لوحة منقوشة', fr: 'Plaque gravée', en: 'Carved plaque' } },
      { id: 59, caption: { ar: 'لوحة منقوشة', fr: 'Plaque gravée', en: 'Carved plaque' } },
    ],
  },
  {
    anchor: 'bab-jebli',
    title: { ar: 'باب الجبلي', fr: 'Bab Jebli', en: 'Bab Jebli' },
    photos: [
      { id: 60, caption: { ar: 'باب الجبلي من جهة الأسواق', fr: 'Bab Jebli, côté souks', en: 'Bab Jebli from the souks' } },
      { id: 67, caption: { ar: 'باب الجبلي', fr: 'Bab Jebli', en: 'Bab Jebli' } },
      { id: 63, caption: { ar: 'الرخامة المنقوشة التي تؤرخ تجديد الباب سنة 1224هـ', fr: 'Le marbre gravé qui date la restauration de 1224 H', en: 'The carved marble dating the restoration of 1224 AH' } },
      { id: 68, caption: { ar: 'لوحة منقوشة داخل القوس', fr: "Plaque gravée sous l'arc", en: 'Carved plaque inside the arch' } },
    ],
  },
];
