# my-new-project

Next.js (App Router, TypeScript, Tailwind) + FastAPI 모노레포 스타터.

## 구조

```
my-new-project/
├── frontend/              # Next.js
│   ├── src/app/           # App Router
│   ├── next.config.mjs    # /api/* 를 backend 로 rewrite
│   └── ...
└── backend/               # FastAPI
    ├── app/
    │   ├── main.py        # 앱 진입점 (CORS, 라우터 등록)
    │   ├── api/routes.py  # /api/health, /api/hello
    │   └── core/config.py # pydantic-settings 기반 설정
    └── requirements.txt
```

## 실행

### 1. 백엔드 (FastAPI)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- API: <http://localhost:8000/api/health>
- Swagger UI: <http://localhost:8000/docs>

### 2. 프론트엔드 (Next.js)

새 터미널에서:

```powershell
cd frontend
copy .env.local.example .env.local
npm install
npm run dev
```

- 앱: <http://localhost:3000>
- `/api/*` 호출은 `next.config.mjs` 의 rewrite 로 백엔드(`:8000`)로 프록시됩니다.

## 다음 단계 (제안)

- `frontend` 에 ESLint/Prettier, 컴포넌트 디렉터리 추가
- `backend` 에 `tests/` 와 pytest, ruff 설정
- DB 가 필요하면 `backend/app/db/` 추가 (SQLAlchemy + Alembic 권장)
- 배포: 프론트는 Vercel, 백엔드는 Fly.io / Render / Docker 등
