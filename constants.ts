
import { Category } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'vesi',
    title: 'Puhas vesi (SDG 6)',
    questions: [
      { id: 'v1', points: 100, question: 'Mis on vee keemiline valem ja millised on selle agregaatolekud maapealsetes tingimustes?', answer: 'H₂O; tahke (jää), vedel (vesi), gaasiline (veeaur).', difficulty: '8. klass', isAnswered: false },
      { id: 'v2', points: 200, question: 'Millist füüsikalist suurust kasutatakse vee "raskuse" iseloomustamiseks mahuühiku kohta (puhas vesi u 1000 kg/m³)?', answer: 'Tihedus.', difficulty: '8. klass', isAnswered: false },
      { id: 'v3', points: 300, question: 'Kuidas nimetatakse nähtust, kus seep ei vahuta hästi kaltsiumi- ja magneesiumisoolade sisalduse tõttu vees?', answer: 'Vee karedus.', difficulty: '9. klass', isAnswered: false },
      { id: 'v4', points: 400, question: 'Millise keemilise indikaatoriga saab kindlaks teha, kas vesi on happeline, aluseline või neutraalne?', answer: 'Universaalindikaator (või lakmus).', difficulty: '9. klass', isAnswered: false },
      { id: 'v5', points: 500, question: 'Mida näitab vee pH-tase ja milline on puhta joogivee ligikaudne neutraalne väärtus?', answer: 'Vesinikioonide kontsentratsiooni (happelisust); neutraalne on 7.', difficulty: '10. klass', isAnswered: false },
    ]
  },
  {
    id: 'energia',
    title: 'Säästev energia (SDG 7)',
    questions: [
      { id: 'e1', points: 100, question: 'Nimeta kaks taastuvat ja kaks taastumatat energiaallikat.', answer: 'Taastuvad: Päike, tuul; Taastumatud: Põlevkivi, nafta.', difficulty: '8. klass', isAnswered: false },
      { id: 'e2', points: 200, question: 'Mis juhtub energiaga energia jäävuse seaduse kohaselt?', answer: 'Energia ei teki ega kao, vaid muundub ühest liigist teise.', difficulty: '8. klass', isAnswered: false },
      { id: 'e3', points: 300, question: 'Kuidas nimetatakse seadet, mis muudab mehaanilise energia (nt tuuliku tiirlemise) elektrienergiaks?', answer: 'Generaator.', difficulty: '9. klass', isAnswered: false },
      { id: 'e4', points: 400, question: 'HÕBEVILLAK: Millise füüsikalise seaduse abil arvutatakse elektritarbi võimsust (P = U · I)?', answer: 'Võimsuse valem (seotud Ohmi seadusega).', difficulty: '9. klass', isAnswered: false, isHobe: true },
      { id: 'e5', points: 500, question: 'Mida tähendab seadme kasutegur ja miks ei saa see kunagi olla 100%?', answer: 'Kasuliku töö suhe kogu tehtud töösse; osa energiast muundub alati soojuseks (hõõrdumise vms tõttu).', difficulty: '10. klass', isAnswered: false },
    ]
  },
  {
    id: 'kliima',
    title: 'Kliimameetmed (SDG 13)',
    questions: [
      { id: 'k1', points: 100, question: 'Milline gaas atmosfääris on peamine "süüdlane" kliimasoojenemises ja millise protsessi käigus taimed seda tarbivad?', answer: 'Süsihappegaas (CO₂); fotosüntees.', difficulty: '8. klass', isAnswered: false },
      { id: 'k2', points: 200, question: 'Kuidas nimetatakse atmosfääri kihti, mis kaitseb meid liigse UV-kiirguse eest?', answer: 'Osoonikiht.', difficulty: '8. klass', isAnswered: false },
      { id: 'k3', points: 300, question: 'Miks on valge lumi ja jää kliimale kasulikumad kui tume avavesi (vihje: peegeldus)?', answer: 'Valge pind peegeldab rohkem päikesekiirgust tagasi (suurem albeedo).', difficulty: '9. klass', isAnswered: false },
      { id: 'k4', points: 400, question: 'Mis on peamine füüsikaline põhjus, miks maailmamere tase tõuseb (lisaks jää sulamisele)?', answer: 'Vee soojuspaisumine (soe vesi võtab rohkem ruumi).', difficulty: '9. klass', isAnswered: false },
      { id: 'k5', points: 500, question: 'Kuidas mõjutab CO₂ liig ookeanivett keemiliselt?', answer: 'Muudab vee happelisemaks (pH langeb), moodustades süsihapet.', difficulty: '10. klass', isAnswered: false },
    ]
  },
  {
    id: 'tarbimine',
    title: 'Säästev tarbimine (SDG 12)',
    questions: [
      { id: 't1', points: 100, question: 'Mida tähendab materjali biolagunemine?', answer: 'Materjali lagunemine looduslikeks aineteks mikroorganismide abil.', difficulty: '8. klass', isAnswered: false },
      { id: 't2', points: 200, question: 'Nimeta kolm materjali, mida saab kodus eraldi sorteerida.', answer: 'Paber/papp, klaas, plast, metall, biojäätmed.', difficulty: '8. klass', isAnswered: false },
      { id: 't3', points: 300, question: 'Millist füüsikalist omadust (erinevust) kasutatakse plastpudelite ja korkide eraldamiseks veevannis?', answer: 'Tihedus (ühed ujuvad, teised upuvad).', difficulty: '9. klass', isAnswered: false },
      { id: 't4', points: 400, question: 'Miks on alumiiniumist joogipurkide taaskasutus energiasäästlikum kui uue alumiiniumi tootmine maagist?', answer: 'Sulatamine nõuab palju vähem energiat kui keemiline eraldamine maagist.', difficulty: '9. klass', isAnswered: false },
      { id: 't5', points: 500, question: 'Mis on polümeer ja too üks näide looduslikust polümeerist.', answer: 'Hiidmolekul, mis koosneb korduvatest lülidest; nt tselluloos, tärklis, valk.', difficulty: '10. klass', isAnswered: false },
    ]
  },
  {
    id: 'innovatsioon',
    title: 'Innovatsioon (SDG 9)',
    questions: [
      { id: 'i1', points: 100, question: 'Miks on LED-lambid säästlikumad kui vanad hõõglambid?', answer: 'Nad eraldavad vähem soojust ja muudavad rohkem energiat valguseks.', difficulty: '8. klass', isAnswered: false },
      { id: 'i2', points: 200, question: 'Milline magnetiline jõud paneb elektrimootori pöörlema ja miks see on säästvas transpordis oluline?', answer: 'Elektromagnetism; see võimaldab saastevaba liikumist (elektriautod).', difficulty: '8. klass', isAnswered: false },
      { id: 'i3', points: 300, question: 'HÕBEVILLAK: Millist seadet kasutatakse valguse muutmiseks otse elektrienergiaks?', answer: 'Päikesepaneel (või fotoelement).', difficulty: '9. klass', isAnswered: false, isHobe: true },
      { id: 'i4', points: 400, question: 'Kuidas aitab aerodünaamika (õhutakistuse vähendamine) säästa kütust transpordis?', answer: 'Vähendab liikumiseks vajalikku jõudu ja seeläbi energiakulu.', difficulty: '9. klass', isAnswered: false },
      { id: 'i5', points: 500, question: 'Mida tähendab "nanotehnoloogia" lihtsustatult ja kuidas see aitab vee puhastamisel?', answer: 'Materjalide töötlemine aatomi/molekuli tasandil; võimaldab luua ülitõhusaid filtreid.', difficulty: '10. klass', isAnswered: false },
    ]
  }
];
