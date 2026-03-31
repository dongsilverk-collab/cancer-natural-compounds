# CLAUDE.md

## Project
암 기전 기반 천연물 추천 플랫폼 — 암 환자 맞춤형 천연 보충제 추천

## Commands
```bash
npm run dev       # 개발 서버 (http://localhost:3000)
npm run build     # 프로덕션 빌드
npx tsc --noEmit  # 타입 체크
```

## Architecture
**Next.js 14 App Router** + TypeScript + Tailwind CSS v3 + shadcn/ui

- `lib/data/` — 시드 데이터 (기전, 천연물, 암종류, 관계매핑)
- `lib/pubmed.ts` — PubMed E-utilities 클라이언트
- `lib/claude.ts` — Claude API 추천 엔진
- `app/api/` — search, pubmed, recommend API 라우트

## 환경변수 (.env.local)
```
ANTHROPIC_API_KEY=  # AI 추천용
PUBMED_EMAIL=       # NCBI 권장
```
