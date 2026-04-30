# Seongan Metal Agency (초보자용 가이드)

"그 다음은 뭘 해야 하지?"를 기준으로 만든 **처음부터 끝까지 실행 가이드**입니다.

## 1) 지금 당장 해야 할 것 (3단계)

```bash
npm install
npm run dev
```

- 브라우저에서 보통 `http://localhost:5173` 로 접속됩니다.
- 화면이 보이면 성공입니다.

## 2) 수정은 어디서 하나요?

- 화면 구조/문구 수정: `src/App.tsx`
- 멤버/플랜 데이터 수정: `src/data.ts`
- 색상/레이아웃/폰트 수정: `styles.css`

## 3) 수정 후 확인하는 방법

필수 이미지 파일:
- ASTRAEON 포스터 이미지: `public/images/astraeon-poster.jpg`


개발 중 실시간 확인:
```bash
npm run dev
```

배포 전 오류 체크 + 빌드:
```bash
npm run build
```

## 4) 진짜 다음 단계 (추천 순서)

1. **멤버 실데이터로 교체**
   - `src/data.ts`의 `members`, `activations`, `sprints`를 실제 팀 계획으로 바꾸기
2. **연락처 교체**
   - `src/App.tsx` 하단 이메일을 실제 메일로 변경
3. **이미지 추가**
   - 추후 `public/images`에 멤버/커버 이미지 넣고 `App.tsx`에서 연결
4. **도메인 배포**
   - Vercel 또는 Netlify에 연결해 공개 링크 만들기

## 5) 자주 막히는 문제

- `npm install` 오류:
  - Node.js 버전이 너무 낮을 수 있습니다. (권장: Node 18+)
- 페이지가 하얗게 나옴:
  - 터미널 오류 확인 후, 타입 오류가 있으면 `npm run build`로 원인 확인
- 포트 충돌:
  - 다른 앱이 5173을 쓰는 경우, 터미널에 표시된 새 포트로 접속

## 6) 용어를 몰라도 괜찮아요

- **App.tsx**: 화면 본문 파일
- **data.ts**: 멤버/계획 같은 텍스트 데이터 파일
- **styles.css**: 디자인 파일

---

원하면 다음 단계로,
- "가상 5인 데뷔 4주 콘텐츠 캘린더"
- "SNS 업로드 문구 30개"
- "공연/MD 수익 시뮬레이션"
까지 바로 만들어드릴 수 있어요.


## 빠른 진행표

- 바로 따라하기: `docs/NEXT_STEPS.md`

- 승인/배포 직전 확인: `docs/HANDOFF.md`

- 승인 상태 확인: `docs/APPROVAL.md`
