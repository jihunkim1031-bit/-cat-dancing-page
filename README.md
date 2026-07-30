# 춤추는 고양이 🐱

CSS `@keyframes`만으로 구현한 고양이 댄싱 애니메이션 웹페이지입니다.
이미지 파일 없이 인라인 SVG로 고양이를 그리고, 파츠별로 애니메이션을 적용했습니다.

**데모**: https://jihunkim1031-bit.github.io/-cat-dancing-page/

## 기능

- **춤 동작 4종** — 흔들기 / 점프 / 회전 / 스텝
- **속도 조절** — 0.5배 ~ 2배 슬라이더
- **재생 / 정지** — 고양이 클릭, 버튼, 스페이스바 모두 지원
- **파츠 애니메이션** — 머리 끄덕임, 귀 씰룩, 눈 깜빡임, 꼬리·팔·다리 움직임
- **무대 연출** — 좌우 조명 스윙, 떠오르는 음표, 바닥 글로우

## 구현 메모

속도 조절은 JS 타이머 없이 CSS 변수 하나로 처리합니다.

```js
// 슬라이더 값 → 한 박자 길이
beat: `${(1 / speed).toFixed(3)}s`
```

```css
/* 모든 애니메이션이 --beat의 배수로 정의됨 */
.cat-tail-group { animation: tailWag calc(var(--beat) * 0.5) ...; }  /* 반박자 */
.cat-head-group { animation: headBob var(--beat) ...; }              /* 한박자 */
.cat-eyes       { animation: blink   calc(var(--beat) * 4) ...; }    /* 네박자 */
```

변수 하나만 바뀌면 15개 애니메이션이 박자 비율을 유지한 채 함께 빨라지고 느려집니다.
정지는 `animation-play-state: paused`라 현재 자세 그대로 멈췄다가 그 지점에서 이어집니다.

애니메이션은 `transform`과 `opacity`만 사용해 레이아웃 리플로우가 발생하지 않습니다.

## 접근성

- `prefers-reduced-motion: reduce` 사용자는 정지 상태로 시작
- `aria-pressed`로 토글 상태 노출, `aria-live`로 현재 동작·속도 안내
- 장식 요소는 `aria-hidden`, 포커스 링 유지

## 개발

```bash
npm install
npm run dev      # http://localhost:5173/
npm run build
```

## 기술 스택

Vite · React 18 · CSS3 (keyframes) · 인라인 SVG
