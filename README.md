# 게시판 웹 애플리케이션

Express, PostgreSQL, React를 사용한 풀스택 게시판 웹 애플리케이션입니다.

## 기능

- 게시글 목록 조회 (페이지네이션 지원)
- 게시글 상세 조회 (조회수 자동 증가)
- 게시글 작성
- 게시글 수정
- 게시글 삭제
- 반응형 웹 UI

## 기술 스택

### Backend

- Node.js
- Express
- PostgreSQL
- Sequelize (ORM)

### Frontend

- React
- React Router
- Axios
- Vite

### DevOps

- Docker & Docker Compose
- Nginx

## 프로젝트 구조

```
.
├── config/
│   └── database.js       # 데이터베이스 설정
├── models/
│   └── Post.js           # 게시글 모델
├── controllers/
│   └── postController.js # 게시글 컨트롤러
├── routes/
│   └── postRoutes.js     # 게시글 라우트
├── server.js             # 서버 진입점
├── frontend/             # React 프론트엔드
│   ├── src/
│   │   ├── components/   # React 컴포넌트
│   │   ├── api/          # API 통신 로직
│   │   └── App.jsx       # 메인 앱 컴포넌트
│   ├── Dockerfile        # 프론트엔드 Docker 이미지
│   └── package.json
├── Dockerfile            # 백엔드 Docker 이미지 설정
├── docker-compose.yml    # Docker Compose 설정
└── package.json
```

## 시작하기

### Docker를 사용한 실행 (권장)

1. 환경 변수 파일 생성

```bash
cp env.example .env
```

2. Docker Compose로 실행 (백엔드 + 프론트엔드 + 데이터베이스)

```bash
docker-compose up -d
```

3. 접속
   - 프론트엔드: `http://localhost:5173`
   - 백엔드 API: `http://localhost:3000`
   - API 문서: `http://localhost:3000`

### 로컬 환경에서 실행

#### 백엔드 실행

1. PostgreSQL 설치 및 실행

2. 백엔드 의존성 설치

```bash
npm install
```

3. 환경 변수 파일 생성 및 설정

```bash
cp env.example .env
# .env 파일을 로컬 환경에 맞게 수정
```

4. 백엔드 서버 실행

```bash
# 개발 모드
npm run dev

# 프로덕션 모드
npm start
```

#### 프론트엔드 실행

1. 프론트엔드 디렉토리로 이동

```bash
cd frontend
```

2. 프론트엔드 의존성 설치

```bash
npm install
```

3. 개발 서버 실행

```bash
npm run dev
```

프론트엔드가 `http://localhost:5173`에서 실행됩니다.

> **참고**: 로컬 개발 시 Vite의 프록시 설정으로 `/api` 요청이 자동으로 `http://localhost:3000`으로 전달됩니다.

## API 엔드포인트

### 게시글 목록 조회

```
GET /api/posts?page=1&limit=10
```

응답:

```json
{
  "success": true,
  "data": {
    "posts": [...],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 10,
      "totalPages": 10
    }
  }
}
```

### 게시글 상세 조회

```
GET /api/posts/:id
```

### 게시글 작성

```
POST /api/posts
Content-Type: application/json

{
  "title": "게시글 제목",
  "content": "게시글 내용",
  "author": "작성자명 (선택, 기본값: 익명)"
}
```

### 게시글 수정

```
PUT /api/posts/:id
Content-Type: application/json

{
  "title": "수정된 제목",
  "content": "수정된 내용"
}
```

### 게시글 삭제

```
DELETE /api/posts/:id
```

## 환경 변수

- `DB_HOST`: 데이터베이스 호스트 (기본값: localhost)
- `DB_PORT`: 데이터베이스 포트 (기본값: 5432)
- `DB_NAME`: 데이터베이스 이름 (기본값: board_db)
- `DB_USER`: 데이터베이스 사용자 (기본값: postgres)
- `DB_PASSWORD`: 데이터베이스 비밀번호 (기본값: postgres)
- `PORT`: 서버 포트 (기본값: 3000)
- `NODE_ENV`: 환경 설정 (development/production)

## Docker 명령어

```bash
# 서비스 시작
docker-compose up -d

# 서비스 중지
docker-compose down

# 로그 확인
docker-compose logs -f

# 컨테이너 재빌드
docker-compose up -d --build

# 볼륨 포함 완전 삭제
docker-compose down -v
```
