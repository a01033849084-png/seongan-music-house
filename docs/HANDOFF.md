# 승인 전 최종 확인 (Handoff)

아래 3가지만 확인하면 바로 승인/배포 가능합니다.

1. 로컬 실행 확인
   - `npm install`
   - `npm run dev`
2. 빌드 확인
   - `npm run build`
3. 실제 값 교체
   - `src/data.ts`의 멤버/플랜
   - `src/App.tsx`의 연락처 이메일

승인 후에는 Vercel/Netlify에 연결해서 URL만 공유하면 됩니다.
