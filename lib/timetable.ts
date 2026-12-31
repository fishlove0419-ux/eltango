/**
 * 엘땅고 강남본점 — 월별 전체 시간표 (단일 출처)
 *
 * 홈 화면(#schedule)의 인터랙티브 시간표 보드와 llms.txt / llms-full.txt 가 같은 값을 씁니다.
 * 학원 공지 시간표(다음카페 [엘땅고])가 바뀌면 이 파일만 고치면 됩니다.
 * 시각은 수업 **시작 시간**입니다.
 *
 * 2027년 1월 전체 시간표 이미지(public/images/schedule.png — 럭셔리 v2, 2026-12-31)와 같은 내용입니다.
 *  · 초급 4개 반: 웰니스탱고_Lv.1(월 AM 11:30) · 크루즈 낮 초급반(수 AM 11:30 · 유미&겐샤이) ·
 *    평일 직장인반(수 PM 7:00) · 초급주말반(일 PM 5:00)
 *  · 불꽃쁘락은 토요일 낮(PM 12:00~2:30), 토요일 저녁은 첫 주 Milonga ON (온밀) / 2주~ 매주 Una Vez (우나베즈)
 */

export type TimetableTone = "green" | "sage" | "beige" | "plain";

export type TimetableItem = {
  /** 선택 상태·React key용 안정 id */
  id: string;
  /** 시작 시각 — 24시간제(정렬·llms 용) */
  t: string;
  /** 카드에 보이는 시각 — 시간표 이미지 표기 그대로 */
  clock: string;
  name: string;
  /** llms.txt 한 줄 괄호 설명 */
  note?: string;
  /** 기간이 정해진 반 — 예: "1/3~1/24" */
  date?: string;
  /** 수업 길이 — 예: "50분" */
  mins?: string;
  /** 길게 이어지는 수업 오른쪽 배지 — 예: "3시간" */
  span?: string;
  /** 카드 맨 위 작은 라벨 — "Práctica" · "Milonga" · "매달 마지막주" */
  label?: string;
  /** 강사 */
  who?: string;
  /** 카드 색 — green: 초급 4개 반 · sage: 엘도라도·엘프·쁘락·스페인어 · beige: 밀롱가 · plain: 그 외 */
  tone?: TimetableTone;
  /** 초급 4개 반 표시 */
  beginner?: boolean;
  /** 낮 / 저녁 밴드 */
  band: "day" | "evening";
  /** 밀롱가 카드 두 줄 — 첫 주 / 2주~ 매주 */
  lines?: { when: string; title: string }[];
};

export type TimetableDay = { day: string; en: string; items: TimetableItem[] };

/** 화면 상단에 노출하는 기준 월 */
export const TIMETABLE_LABEL = "2027년 1월";

export const TIMETABLE: TimetableDay[] = [
  {
    day: "월",
    en: "MON",
    items: [
      {
        id: "mon-well1",
        t: "11:30",
        clock: "AM 11:30",
        mins: "50분",
        name: "웰니스탱고_Lv.1",
        who: "LEO",
        tone: "green",
        beginner: true,
        band: "day",
        note: "50분 · LEO",
      },
      {
        id: "mon-training",
        t: "11:30",
        clock: "AM 11:30",
        mins: "50분",
        name: "웰니스탱고 트레이닝",
        who: "둘째",
        band: "day",
        note: "50분 · 둘째",
      },
      {
        id: "mon-well2",
        t: "12:30",
        clock: "PM 12:30",
        mins: "50분",
        name: "웰니스탱고_Lv.2",
        who: "LEO y 둘째",
        band: "day",
        note: "50분 · LEO y 둘째",
      },
      {
        id: "mon-well3",
        t: "13:30",
        clock: "PM 1:30",
        mins: "50분",
        name: "웰니스탱고_Lv.3",
        who: "LEO y 둘째",
        band: "day",
        note: "50분 · LEO y 둘째",
      },
    ],
  },
  {
    day: "화",
    en: "TUE",
    items: [
      {
        id: "tue-walk",
        t: "19:30",
        clock: "PM 7:30",
        mins: "55분",
        date: "1/5~1/26",
        name: "걷기안기",
        who: "MK",
        band: "evening",
        note: "1/5~1/26 · 55분 · MK",
      },
      {
        id: "tue-eldorado20",
        t: "19:30",
        clock: "PM 7:30",
        mins: "80분",
        name: "엘도라도 20기",
        who: "태봉",
        tone: "sage",
        band: "evening",
        note: "80분 · 태봉",
      },
      {
        id: "tue-lv3",
        t: "20:30",
        clock: "PM 8:30",
        mins: "55분",
        date: "1/5~1/26",
        name: "Lv.3_아브라소 쎄라도",
        who: "MK y 조",
        band: "evening",
        note: "1/5~1/26 · 55분 · MK y 조",
      },
    ],
  },
  {
    day: "수",
    en: "WED",
    items: [
      {
        id: "wed-choreo",
        t: "10:30",
        clock: "AM 10:30",
        mins: "60분",
        name: "크루즈_안무반",
        who: "LEO y 유미",
        band: "day",
        note: "AM 10:30/60분 · LEO y 유미",
      },
      {
        id: "wed-intensive",
        t: "11:30",
        clock: "AM 11:30",
        mins: "80분",
        name: "크루즈_인텐시브",
        who: "Fish",
        band: "day",
        note: "AM 11:30/80분 · Fish",
      },
      {
        id: "wed-cruise-beginner",
        t: "11:30",
        clock: "AM 11:30",
        mins: "60분",
        name: "크루즈 낮 초급반",
        who: "유미&겐샤이",
        tone: "green",
        beginner: true,
        band: "day",
        note: "AM 11:30/60분 · 유미&겐샤이 · 크루즈_인텐시브와 A·B홀 병행 운영(홀 배정은 상황에 따라)",
      },
      {
        id: "wed-milonga-tarde",
        t: "13:00",
        clock: "PM 1:00~4:00",
        label: "매달 마지막주",
        span: "3시간",
        name: "낮밀롱가_Tarde",
        who: "Org_유미",
        tone: "beige",
        band: "day",
        note: "매달 마지막주 · PM 1:00~4:00 · Org_유미",
      },
      {
        id: "wed-weekday-beginner",
        t: "19:00",
        clock: "PM 7:00",
        mins: "90분",
        date: "1/6~1/27",
        name: "평일 직장인반",
        who: "태봉",
        tone: "green",
        beginner: true,
        band: "evening",
        note: "1/6~1/27 · 90분 · 태봉",
      },
      {
        id: "wed-lv2",
        t: "20:00",
        clock: "PM 8:00",
        mins: "90분",
        date: "1/6~1/27",
        name: "Lv.2_기초피구라",
        who: "헬렌 y 곤",
        band: "evening",
        note: "1/6~1/27 · 90분 · 헬렌 y 곤",
      },
      {
        id: "wed-eldorado21",
        t: "20:30",
        clock: "PM 8:30",
        mins: "80분",
        name: "엘도라도 21기",
        who: "Fish",
        tone: "sage",
        band: "evening",
        note: "80분 · Fish",
      },
    ],
  },
  {
    day: "목",
    en: "THU",
    items: [
      {
        id: "thu-wellness-prac",
        t: "11:30",
        clock: "AM 11:30",
        mins: "180분",
        label: "Práctica",
        span: "3시간",
        name: "웰니스 쁘락",
        who: "둘째 y LEO",
        tone: "sage",
        band: "day",
        note: "AM 11:30/180분 · 둘째 y LEO",
      },
      {
        id: "thu-tangera2",
        t: "19:30",
        clock: "PM 7:30",
        mins: "55분",
        date: "1/7~1/28",
        name: "땅게라Lv.2 땅게로",
        who: "Fish/태봉",
        band: "evening",
        note: "1/7~1/28 · 55분 · Fish/태봉",
      },
      {
        id: "thu-lv5",
        t: "20:30",
        clock: "PM 8:30",
        mins: "60분",
        date: "1/7~1/28",
        name: "Lv.5_상급 고도이 워크샵 리뷰",
        who: "Fish y 태봉",
        band: "evening",
        note: "1/7~1/28 · 60분 · Fish y 태봉",
      },
      {
        id: "thu-eldorado-intensive",
        t: "21:30",
        clock: "PM 9:30",
        mins: "80분",
        name: "엘도라도 인텐시브",
        who: "Fish",
        tone: "sage",
        band: "evening",
        note: "80분 · Fish",
      },
    ],
  },
  {
    day: "금",
    en: "FRI",
    items: [
      {
        id: "fri-lv4-vals",
        t: "19:30",
        clock: "PM 7:30",
        mins: "60분",
        date: "1/8~1/29",
        name: "Lv.4_발스 기초2",
        who: "Fish y 태봉",
        band: "evening",
        note: "1/8~1/29 · 60분 · Fish y 태봉",
      },
      {
        id: "fri-elf37",
        t: "20:40",
        clock: "PM 8:40",
        mins: "80분",
        name: "엘프 37기",
        who: "태봉",
        tone: "sage",
        band: "evening",
        note: "80분 · 태봉",
      },
      {
        id: "fri-elf36",
        t: "20:40",
        clock: "PM 8:40",
        mins: "80분",
        name: "엘프 36기",
        who: "Fish",
        tone: "sage",
        band: "evening",
        note: "80분 · Fish",
      },
    ],
  },
  {
    day: "토",
    en: "SAT",
    items: [
      {
        id: "sat-fire",
        t: "12:00",
        clock: "PM 12:00~2:30",
        label: "Práctica",
        span: "2.5시간",
        name: "불꽃쁘락",
        who: "후안 y 조&MK",
        tone: "sage",
        band: "day",
        note: "PM 12:00~2:30 · 후안 y 조&MK",
      },
      {
        id: "sat-eldorado22",
        t: "15:00",
        clock: "PM 3:00",
        mins: "80분",
        name: "엘도라도 22기",
        who: "태봉",
        tone: "sage",
        band: "day",
        note: "80분 · 태봉",
      },
      {
        id: "sat-lv2",
        t: "15:00",
        clock: "PM 3:00",
        mins: "55분",
        date: "1/2~1/23",
        name: "Lv.2_기초피구라",
        who: "라파엘 y 네니아",
        band: "day",
        note: "1/2~1/23 · 55분 · 라파엘 y 네니아",
      },
      {
        id: "sat-eldorado-intensive",
        t: "16:00",
        clock: "PM 4:00",
        mins: "80분",
        name: "엘도라도 인텐시브",
        who: "Fish",
        tone: "sage",
        band: "day",
        note: "80분 · Fish",
      },
      {
        id: "sat-walk",
        t: "16:30",
        clock: "PM 4:30",
        mins: "55분",
        date: "1/2~1/23",
        name: "걷기안기",
        who: "태봉",
        band: "day",
        note: "1/2~1/23 · 55분 · 태봉",
      },
      {
        id: "sat-lv3",
        t: "17:30",
        clock: "PM 5:30",
        mins: "55분",
        date: "1/2~1/23",
        name: "Lv.3_아브라소 쎄라도",
        who: "Fish",
        band: "day",
        note: "1/2~1/23 · 55분 · Fish",
      },
      {
        id: "sat-lv4",
        t: "17:30",
        clock: "PM 5:30",
        mins: "55분",
        date: "1/2~1/23",
        name: "Lv.4_실전피구라 깨브라다 기초",
        who: "태봉 y 네니아",
        band: "day",
        note: "1/2~1/23 · 55분 · 태봉 y 네니아",
      },
      {
        id: "sat-milonga",
        t: "19:00",
        clock: "PM 7:00~11:00",
        label: "Milonga",
        span: "4시간",
        name: "Milonga ON (온밀) · Una Vez (우나베즈)",
        who: "매주 토요일",
        tone: "beige",
        band: "evening",
        lines: [
          { when: "첫주", title: "Milonga ON (온밀)" },
          { when: "2주~ 매주", title: "Una Vez (우나베즈)" },
        ],
        note: "첫 주 Milonga ON (온밀) · 2주~ 매주 Una Vez (우나베즈) · PM 7:00~11:00",
      },
    ],
  },
  {
    day: "일",
    en: "SUN",
    items: [
      {
        id: "sun-dulce",
        t: "11:00",
        clock: "AM 11:00",
        mins: "180분",
        span: "3시간",
        date: "1/3~1/24",
        name: "둘리쁘락 〈둘째 나 리오〉",
        who: "둘째 y LEO",
        tone: "sage",
        band: "day",
        note: "1/3~1/24 · 180분 · 둘째 y LEO",
      },
      {
        id: "sun-spanish",
        t: "14:00",
        clock: "PM 2:00",
        mins: "55분",
        date: "1/3~1/24",
        name: "탱고 스페인어",
        who: "미카",
        tone: "sage",
        band: "day",
        note: "1/3~1/24 · 55분 · 미카",
      },
      {
        id: "sun-tangera1",
        t: "15:00",
        clock: "PM 3:00",
        mins: "55분",
        date: "1/3~1/24",
        name: "땅게라 Lv.1",
        who: "둘째",
        band: "day",
        note: "1/3~1/24 · 55분 · 둘째",
      },
      {
        id: "sun-lv4-boleo",
        t: "16:00",
        clock: "PM 4:00",
        mins: "60분",
        date: "1/3~1/24",
        name: "Lv.4_실전피구라 볼레오&빠따다2",
        who: "태봉 y 둘째",
        band: "day",
        note: "1/3~1/24 · 60분 · 태봉 y 둘째",
      },
      {
        id: "sun-beginner-weekend",
        t: "17:00",
        clock: "PM 5:00",
        mins: "90분",
        date: "1/3~1/24",
        name: "초급주말반",
        who: "태봉",
        tone: "green",
        beginner: true,
        band: "evening",
        note: "1/3~1/24 · 90분 · 태봉",
      },
    ],
  },
];

/** llms.txt 용 한 줄 요약 */
export function timetablePlainLines(): string[] {
  return TIMETABLE.map(
    (d) =>
      `- ${d.day}요일: ` +
      d.items
        .map((it) => `${it.t} ${it.name}${it.note ? ` (${it.note})` : ""}`)
        .join(" / "),
  );
}
