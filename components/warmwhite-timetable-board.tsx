"use client";

import { useMemo, useState } from "react";
import { TIMETABLE, TIMETABLE_LABEL, type TimetableItem } from "@/lib/timetable";
import "./warmwhite-timetable-board.css";

/**
 * 2027년 1월 전체 시간표 — 럭셔리 v2 인터랙티브 보드 (2026-12-31).
 *
 * 원장님 지시: “/웰니스처럼 칸 클릭하면 수강신청 선택되도록 해줘봐. 정규과정 신청링크”
 *  · /wellness 의 3열 보드처럼 수업 칸(카드) 전체가 누르는 면이다. 누르면 선택(딥 그린 →
 *    골드 테두리 + 체크), 다시 누르거나 위 선택 바의 칸을 누르면 해제된다. 여러 개 선택 가능.
 *  · 선택한 뒤 ‘정규과정 신청하기’를 누르면 네이버 예약(초급 정규반, items/7711384)으로
 *    새 탭에서 이동한다 — 홈 ‘초급반 신청하기’·lib/oneday.ts BOOKING_URLS.regular 와 같은 주소.
 *  · 시간표 값은 lib/timetable.ts 하나에서 나온다(public/images/schedule.png 럭셔리 v2 와 같은 내용).
 *  · 데스크톱(≥1000px): 월~일 7열 보드, 낮(DAY) · 저녁(EVENING) 두 밴드, 토요일은 2열(PM 3:00 정렬).
 *  · 모바일(<1000px): 요일 탭 → 고른 요일의 수업만 세로로 크게. 손가락으로 누르기 쉽게.
 */

/** 정규과정 신청 — 홈 ‘초급반 신청하기’ 버튼과 같은 네이버 예약(초급 정규반) 주소. */
const BOOK_REGULAR = "https://m.booking.naver.com/booking/6/bizes/1663050/items/7711384";
const TEL_TEXT = "0507-1404-9899";

/** 시간표 이미지처럼 요일 앞에 붙는 번호 — 01 MON 월 … 07 SUN 일 */
const DAY_NO: Record<string, string> = {
  월: "01",
  화: "02",
  수: "03",
  목: "04",
  금: "05",
  토: "06",
  일: "07",
};

/**
 * 토요일 낮 2열 배치 — 럭셔리 v2 이미지 정렬 그대로.
 *  · 왼쪽 위 한 칸은 불꽃쁘락, 그 아래 PM 3:00 짝(엘도라도 22기 · Lv.2 기초피구라)부터 두 열이 나란히 선다.
 *  · 값은 CSS grid-area(row-start / column-start / row-end / column-end).
 */
const SAT_DAY_AREA: Record<string, string> = {
  "sat-fire": "1 / 1 / 2 / 2",
  "sat-eldorado22": "2 / 1 / 3 / 2",
  "sat-lv2": "2 / 2 / 3 / 3",
  "sat-walk": "3 / 1 / 4 / 2",
  "sat-eldorado-intensive": "3 / 2 / 4 / 3",
  "sat-lv3": "4 / 1 / 5 / 2",
  "sat-lv4": "4 / 2 / 5 / 3",
};

type FlatItem = TimetableItem & { day: string; dayEn: string };

/** 34개 수업 전부 — 선택 순서·요약 칩에 쓴다. */
const ALL_ITEMS: FlatItem[] = TIMETABLE.flatMap((d) =>
  d.items.map((it) => ({ ...it, day: d.day, dayEn: d.en })),
);

const isSat = (day: string) => day === "토";

function BoardCard({
  it,
  on,
  onToggle,
  satArea,
}: {
  it: FlatItem;
  on: boolean;
  onToggle: () => void;
  satArea?: string;
}) {
  const tone = it.tone ?? "plain";
  return (
    <button
      type="button"
      className={`ww-tb-card ww-tb-card--${tone}${on ? " is-on" : ""}`}
      style={satArea ? { gridArea: satArea } : undefined}
      aria-pressed={on}
      aria-label={`${it.day}요일 ${it.clock} ${it.name} 선택`}
      onClick={onToggle}
    >
      <span className="ww-tb-cardtop">
        {it.label ? (
          <span
            className={`ww-tb-tag${/^[A-Za-z]/.test(it.label) ? " ww-tb-tag--serif" : ""}`}
          >
            {it.label}
          </span>
        ) : it.date ? (
          <span className="ww-tb-date">{it.date}</span>
        ) : (
          <span className="ww-tb-date" aria-hidden="true" />
        )}
        {it.span ? <span className="ww-tb-span">{it.span}</span> : null}
        <span className="ww-tb-check" aria-hidden="true">
          ✓
        </span>
      </span>

      {it.lines ? (
        <>
          <span className="ww-tb-clock ww-tb-clock--big">{it.clock}</span>
          {it.lines.map((ln) => (
            <span className="ww-tb-mrow" key={ln.title}>
              <em>{ln.when}</em>
              <b>{ln.title}</b>
            </span>
          ))}
          {it.who ? <span className="ww-tb-who">{it.who}</span> : null}
        </>
      ) : (
        <>
          <span className="ww-tb-clock">
            {it.clock}
            {it.mins ? <em> · {it.mins}</em> : null}
          </span>
          <span className="ww-tb-name">{it.name}</span>
          <span className="ww-tb-foot">
            {it.who ? <span className="ww-tb-who">{it.who}</span> : null}
            {it.beginner ? <span className="ww-tb-badge">초급</span> : null}
          </span>
        </>
      )}
    </button>
  );
}

export function TimetableBoard() {
  const [picked, setPicked] = useState<string[]>([]);
  const [tab, setTab] = useState<string>(TIMETABLE[0].day);

  const pickedSet = useMemo(() => new Set(picked), [picked]);
  const selected = useMemo(() => ALL_ITEMS.filter((it) => pickedSet.has(it.id)), [pickedSet]);

  const toggle = (id: string) =>
    setPicked((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));

  const currentDay = TIMETABLE.find((d) => d.day === tab) ?? TIMETABLE[0];
  const currentHasDay = currentDay.items.some((it) => it.band === "day");
  const currentHasEvening = currentDay.items.some((it) => it.band === "evening");

  const pickedByDay = (day: string) =>
    TIMETABLE.find((d) => d.day === day)?.items.filter((it) => pickedSet.has(it.id)).length ?? 0;

  return (
    <div className="ww-tb">
      {/* ── 보드 머리 — 포스터 윗면의 딥 그린 띠 ── */}
      <div className="ww-tb-head">
        <div className="ww-tb-head-l">
          <b className="ww-tb-brand">EL TANGO</b>
          <span className="ww-tb-month">{TIMETABLE_LABEL} 시간표</span>
        </div>
        <a className="ww-tb-tel" href="tel:0507-1404-9899">
          {TEL_TEXT}
        </a>
      </div>

      {/* ── 선택 바 — 스크롤해도 위에 붙어 있다 (/wellness 의 pick-bar 와 같은 자리) ── */}
      <div className="ww-tb-bar" role="region" aria-label="선택한 수업">
        <div className="ww-tb-bar-row">
          <p className="ww-tb-count" aria-live="polite">
            선택한 수업 <b>{picked.length}</b>개<em>/ 전체 {ALL_ITEMS.length}개</em>
          </p>
          <div className="ww-tb-bar-act">
            {picked.length > 0 && (
              <button type="button" className="ww-tb-clear" onClick={() => setPicked([])}>
                전체 해제
              </button>
            )}
            {picked.length > 0 ? (
              <a
                className="ww-tb-apply"
                href={BOOK_REGULAR}
                target="_blank"
                rel="noopener noreferrer"
              >
                정규과정 신청하기 <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="ww-tb-apply is-off" aria-disabled="true">
                정규과정 신청하기
              </span>
            )}
          </div>
        </div>

        {selected.length > 0 ? (
          <ul className="ww-tb-chips" aria-label="선택한 수업 목록">
            {selected.map((it) => (
              <li key={it.id}>
                <button
                  type="button"
                  onClick={() => toggle(it.id)}
                  aria-label={`${it.day}요일 ${it.clock} ${it.name} 선택 해제`}
                >
                  <b>
                    {it.day} {it.clock}
                  </b>
                  {it.name}
                  <span aria-hidden="true">×</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="ww-tb-hint">
            듣고 싶은 수업 칸을 그대로 누르세요. 여러 개를 한 번에 담아도 되고, 하나만 담아도
            됩니다. 누르고 나면 ‘정규과정 신청하기’가 열립니다.
          </p>
        )}
      </div>

      {/* ── 보드 본문 ── */}
      <div className="ww-tb-board">
        {/* 데스크톱 요일 머리 (01 MON 월 … 07 SUN 일) */}
        <div className="ww-tb-headrow" aria-hidden="true">
          {TIMETABLE.map((d) => (
            <div
              key={d.day}
              className={`ww-tb-colhead${isSat(d.day) ? " ww-tb-colhead--wide" : ""}`}
            >
              <span className="ww-tb-no">{DAY_NO[d.day]}</span>
              <span className="ww-tb-en">{d.en}</span>
              <span className="ww-tb-day">{d.day}</span>
            </div>
          ))}
        </div>

        {/* 모바일 요일 탭 */}
        <div className="ww-tb-tabs" role="tablist" aria-label="시간표 요일 선택">
          {TIMETABLE.map((d) => {
            const n = pickedByDay(d.day);
            const on = tab === d.day;
            return (
              <button
                key={d.day}
                type="button"
                role="tab"
                aria-selected={on}
                className={`ww-tb-tab${on ? " is-on" : ""}`}
                onClick={() => setTab(d.day)}
              >
                <span className="ww-tb-no">{DAY_NO[d.day]}</span>
                <b>{d.day}</b>
                <span className="ww-tb-en">{d.en}</span>
                {n > 0 && (
                  <i className="ww-tb-tabdot" aria-label={`${n}개 선택됨`}>
                    {n}
                  </i>
                )}
              </button>
            );
          })}
        </div>

        {(["day", "evening"] as const).map((band) => {
          const blank = band === "day" ? !currentHasDay : !currentHasEvening;
          return (
            <section
              key={band}
              className={`ww-tb-band ww-tb-band--${band}${blank ? " is-blank" : ""}`}
              aria-label={band === "day" ? "낮 수업" : "저녁 수업"}
            >
              <p className="ww-tb-bandhead" aria-hidden="true">
                <span>{band === "day" ? "DAY" : "EVENING"}</span>
                {band === "day" ? "낮" : "저녁"}
                <i />
              </p>

              <div className="ww-tb-grid">
                {TIMETABLE.map((d) => {
                  const items = d.items.filter((it) => it.band === band);
                  const sat = isSat(d.day);
                  return (
                    <div
                      key={d.day}
                      className={`ww-tb-col${sat ? " ww-tb-col--wide" : ""}${
                        tab === d.day ? " is-current" : ""
                      }`}
                    >
                      <div
                        className={`ww-tb-list${sat && band === "day" ? " ww-tb-list--sat" : ""}`}
                      >
                        {items.map((it) => (
                          <BoardCard
                            key={it.id}
                            it={{ ...it, day: d.day, dayEn: d.en }}
                            on={pickedSet.has(it.id)}
                            onToggle={() => toggle(it.id)}
                            satArea={
                              sat && band === "day" ? SAT_DAY_AREA[it.id] : undefined
                            }
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* ── 포스터 아래 띠 — 색 범례와 주소 ── */}
      <div className="ww-tb-legend">
        <span className="ww-tb-lg">
          <i className="ww-tb-dot ww-tb-dot--green" aria-hidden="true" />초급 4개 반
        </span>
        <span className="ww-tb-lg">
          <i className="ww-tb-dot ww-tb-dot--sage" aria-hidden="true" />
          엘도라도 · 엘프 · 쁘락 · 스페인어
        </span>
        <span className="ww-tb-lg">
          <i className="ww-tb-dot ww-tb-dot--beige" aria-hidden="true" />
          밀롱가
        </span>
        <span className="ww-tb-addr">
          서초구 주흥길 12 2층 · 신논현역 1번 출구 | 수 11:30 A·B홀 병행
        </span>
      </div>
    </div>
  );
}
