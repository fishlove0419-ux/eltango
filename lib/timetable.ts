/**
 * 엘땅고 강남본점 — 월별 전체 시간표 (단일 출처)
 *
 * 홈 화면(#schedule)과 llms.txt / llms-full.txt 가 같은 값을 씁니다.
 * 학원 공지 시간표(다음카페 [엘땅고])가 바뀌면 이 파일만 고치면 됩니다.
 * 시각은 수업 **시작 시간**입니다.
 * 2027년 1월 전체 시간표 이미지(public/images/schedule.png)와 같은 내용입니다.
 */

export type TimetableItem = { t: string; name: string; note?: string };

export type TimetableDay = { day: string; en: string; items: TimetableItem[] };

/** 화면 상단에 노출하는 기준 월 */
export const TIMETABLE_LABEL = "2027년 1월";

export const TIMETABLE: TimetableDay[] = [
  {
    day: "월",
    en: "MON",
    items: [
      { t: "11:30", name: "웰니스탱고_Lv.1", note: "50분 · LEO" },
      { t: "11:30", name: "웰니스탱고 트레이닝", note: "50분 · 둘째" },
      { t: "12:30", name: "웰니스탱고_Lv.2", note: "50분 · LEO y 둘째" },
      { t: "13:30", name: "웰니스탱고_Lv.3", note: "50분 · LEO y 둘째" },
    ],
  },
  {
    day: "화",
    en: "TUE",
    items: [
      { t: "19:30", name: "걷기안기", note: "1/5~1/26 · 55분 · MK" },
      { t: "19:30", name: "엘도라도 20기", note: "80분 · 태봉" },
      { t: "20:30", name: "Lv.3_아브라소 쎄라도", note: "1/5~1/26 · 55분 · MK y 조" },
    ],
  },
  {
    day: "수",
    en: "WED",
    items: [
      { t: "10:30", name: "크루즈_안무반", note: "AM 10:30/60분 · LEO y 유미" },
      { t: "11:30", name: "크루즈_인텐시브", note: "AM 11:30/80분 · Fish" },
      { t: "11:30", name: "크루즈_초급", note: "AM 11:30/60분 · 겐샤이 · 크루즈_인텐시브와 A·B홀 병행 운영(홀 배정은 상황에 따라)" },
      { t: "13:00", name: "낮밀롱가_Tarde", note: "매달 마지막주 · PM 1:00~4:00 · Org_유미" },
      { t: "19:00", name: "Lv.1_초급 평일", note: "1/6~1/27 · 90분 · 태봉" },
      { t: "20:00", name: "Lv.2_기초피구라", note: "1/6~1/27 · 90분 · 헬렌 y 곤" },
      { t: "20:30", name: "엘도라도 21기", note: "80분 · Fish" },
    ],
  },
  {
    day: "목",
    en: "THU",
    items: [
      { t: "11:30", name: "웰니스 쁘락", note: "180분 · 둘째 y LEO" },
      { t: "19:30", name: "땅게라Lv.2 땅게로", note: "1/7~1/28 · 55분 · Fish/태봉" },
      { t: "20:30", name: "Lv.5_상급 고도이 워크샵 리뷰", note: "1/7~1/28 · 60분 · Fish y 태봉" },
      { t: "21:30", name: "엘도라도 인텐시브", note: "80분 · Fish" },
    ],
  },
  {
    day: "금",
    en: "FRI",
    items: [
      { t: "19:30", name: "Lv.4_발스 기초2", note: "1/8~1/29 · 60분 · Fish y 태봉" },
      { t: "20:40", name: "엘프 37기", note: "80분 · 태봉" },
      { t: "20:40", name: "엘프 36기", note: "80분 · Fish" },
    ],
  },
  {
    day: "토",
    en: "SAT",
    items: [
      { t: "15:00", name: "Lv.2_기초피구라", note: "1/2~1/23 · 55분 · 라파엘 y 네니아" },
      { t: "15:00", name: "엘도라도 22기", note: "80분 · 태봉" },
      { t: "16:00", name: "엘도라도 인텐시브", note: "80분 · Fish" },
      { t: "16:30", name: "걷기안기", note: "1/2~1/23 · 55분 · 태봉" },
      { t: "17:30", name: "Lv.3_아브라소 쎄라도", note: "1/2~1/23 · 55분 · Fish" },
      { t: "17:30", name: "Lv.4_실전피구라 깨브라다 기초", note: "1/2~1/23 · 55분 · 태봉 y 네니아" },
      { t: "19:00", name: "MILONGA ON (매달 첫째주)", note: "MILONGA UNA VEZ · PM 7:00~11:00" },
    ],
  },
  {
    day: "일",
    en: "SUN",
    items: [
      { t: "11:00", name: "둘리쁘락 〈둘째 나 리오〉", note: "1/3~1/24 · 180분 · 둘째 y LEO" },
      { t: "14:00", name: "탱고 스페인어", note: "1/3~1/24 · 55분 · 미카" },
      { t: "15:00", name: "땅게라 Lv.1", note: "1/3~1/24 · 55분 · 둘째" },
      { t: "16:00", name: "Lv.4_실전피구라 볼레오&빠따다2", note: "1/3~1/24 · 60분 · 태봉 y 둘째" },
      { t: "17:00", name: "Lv.1_초급 주말", note: "1/3~1/24 · 90분 · 태봉" },
      { t: "18:00", name: "불꽃쁘락", note: "PM 6:00~8:00 · 후안 y 조&MK" },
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
