// sidoyu-design v0.28.0 — 모양 정본 = base.css 의 sd-* 클래스 (이 줄은 빌드가 갱신)
"use client";

import { useId } from "react";
import { cx } from "./cx";

/**
 * 값 선택 줄 — 같은 내용의 보기·정렬·모드 하나를 고르는 단추 묶음(모양 = base.css .sd-tabs·.sd-tab, 탭과 같은 밑줄). v0.6.0 신설.
 * 선택 = 잉크 2px 밑줄 + 굵게(브랜드로 선택을 표시하지 않는다). 토글 버튼(aria-pressed) 묶음이라 Tab·Enter·Space 로 조작하고 방향키를 만들지 않는다.
 * 쓰지 않는 곳(DESIGN §6 「하려는 일로 찾기」): 저장되어 남는 기록·설정 = 라디오 묶음(fieldset.sd-fieldset) · 켜고 끄며 바로 적용 = 스위치(목록 거르기·[저장] 폼 안은 체크박스) ·
 * 다른 주소로 이동 = 링크 · 같은 화면의 내용 구획 = 탭(role="tablist" + 방향키, 호출부 소유 — 모양은 같고 계약이 다르다).
 * 그룹 라벨 필수. hideLabel(화면에서만 숨김 · 화면낭독기에는 읽힌다)은 선택지 글자나 바로 앞 보이는 제목만으로 무엇을 고르는지 말할 수 있을 때만 쓰고,
 * 같은 화면에서 같은 낱말이 다른 역할(거르기와 기록 등)로 나오면 쓰지 않는다(v0.24.0).
 * 선택지는 7개 상한(5개를 넘거나 한 줄에 들어가지 않으면 선택 상자(select.sd-field · 단추 모양 select.sd-btn)를 먼저 검토한다).
 */
type SegmentedProps<T extends string> = {
  label: string;
  hideLabel?: boolean;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  className?: string;
};

export function Segmented<T extends string>({ label, hideLabel = false, value, options, onChange, className }: SegmentedProps<T>) {
  const labelId = useId();
  return (
    <div className={className}>
      <p id={labelId} className={hideLabel ? "sd-vh" : "sd-label"}>
        {label}
      </p>
      <div role="group" aria-labelledby={labelId} className={cx("sd-tabs", !hideLabel && "mt-1")}>
        {options.map((o) => (
          <button key={o.value} type="button" className="sd-tab" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
