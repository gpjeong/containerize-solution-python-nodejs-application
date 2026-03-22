# Node.js Express Demo - Task Management API

간단한 작업 관리 REST API 데모 애플리케이션입니다.

## 기능

- ✅ 작업 목록 조회 (필터링 지원)
- ✅ 작업 상세 조회
- ✅ 작업 생성
- ✅ 작업 수정
- ✅ 작업 삭제
- ✅ 통계 조회
- ✅ Health Check

## 로컬 실행 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 애플리케이션 실행

```bash
npm start
```

개발 모드 (자동 재시작):

```bash
npm run dev
```

### 3. 브라우저에서 확인

- 🎨 **Web UI**: http://localhost:3000
- ❤️ Health Check: http://localhost:3000/health
- 📋 작업 API: http://localhost:3000/api/tasks
- 📊 통계: http://localhost:3000/api/stats

## API 엔드포인트

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|--------------|
| GET | `/` | API 정보 | - |
| GET | `/health` | Health check | - |
| GET | `/api/tasks` | 모든 작업 조회 | status, priority |
| GET | `/api/tasks/{id}` | 특정 작업 조회 | - |
| POST | `/api/tasks` | 새 작업 생성 | - |
| PUT | `/api/tasks/{id}` | 작업 수정 | - |
| DELETE | `/api/tasks/{id}` | 작업 삭제 | - |
| GET | `/api/stats` | 통계 조회 | - |

## 작업 상태 (Status)

- `pending` - 대기 중
- `in-progress` - 진행 중
- `completed` - 완료

## 우선순위 (Priority)

- `high` - 높음
- `medium` - 보통
- `low` - 낮음

## Containerization Solution으로 Dockerfile 생성하기

1. 언어 선택: **Node.js**
2. 설정 입력:
   - Base Image: `node:20-alpine`
   - 포트: `3000`
   - 서비스 URL: `/health`
   - 실행 명령어: `node server.js`
3. Dockerfile 생성 및 다운로드
4. (선택) Jenkins 빌드 설정

## 테스트 명령어

```bash
# Health Check
curl http://localhost:3000/health

# 작업 목록 조회
curl http://localhost:3000/api/tasks

# 상태별 필터링 (완료된 작업만)
curl http://localhost:3000/api/tasks?status=completed

# 우선순위별 필터링 (높은 우선순위만)
curl http://localhost:3000/api/tasks?status=pending&priority=high

# 통계 조회
curl http://localhost:3000/api/stats

# 새 작업 생성
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Docker build","description":"Build and test Docker image","priority":"high"}'

# 작업 수정
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

# 작업 삭제
curl -X DELETE http://localhost:3000/api/tasks/1
```

## Web UI 기능

브라우저에서 http://localhost:3000 접속 시:

- ✅ 실시간 통계 대시보드 (총 작업, 완료, 진행 중, 대기 중)
- ✅ 작업 목록 조회 및 필터링
- ✅ 새 작업 추가 폼 (제목, 설명, 우선순위)
- ✅ 작업 상태 변경 (Pending → In Progress → Completed)
- ✅ 작업 삭제 기능
- ✅ API 엔드포인트 링크

## 프로젝트 구조

```
nodejs-express-demo/
├── server.js          # 메인 애플리케이션 파일
├── package.json       # 프로젝트 메타데이터 및 의존성
├── static/
│   └── index.html     # Web UI
├── README.md          # 프로젝트 문서
└── .gitignore         # Git 제외 파일
```
