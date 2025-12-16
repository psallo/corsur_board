# 로컬 실행 가이드

## 방법 1: Docker Compose 사용 (가장 간단)

PostgreSQL 설치 없이 Docker로 모든 것을 실행할 수 있습니다.

### 1단계: 환경 변수 파일 생성
```bash
cp env.example .env
```

### 2단계: Docker Compose로 실행
```bash
docker-compose up -d
```

서버가 `http://localhost:3000`에서 실행됩니다.

---

## 방법 2: 로컬 PostgreSQL 사용

로컬에 PostgreSQL을 설치하여 실행하는 방법입니다.

### 사전 요구사항
- Node.js 18 이상
- PostgreSQL 12 이상

### 1단계: PostgreSQL 설치 및 데이터베이스 생성

#### Windows
1. PostgreSQL 다운로드: https://www.postgresql.org/download/windows/
2. 설치 후 pgAdmin 또는 psql 사용

#### 데이터베이스 생성
```sql
-- psql에서 실행하거나 pgAdmin 사용
CREATE DATABASE board_db;
CREATE USER postgres WITH PASSWORD 'postgres';
GRANT ALL PRIVILEGES ON DATABASE board_db TO postgres;
```

### 2단계: 환경 변수 파일 생성
```bash
cp env.example .env
```

`.env` 파일을 열어서 로컬 PostgreSQL 설정에 맞게 수정:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=board_db
DB_USER=postgres
DB_PASSWORD=your_password
PORT=3000
NODE_ENV=development
```

### 3단계: 의존성 설치
```bash
npm install
```

### 4단계: 서버 실행

개발 모드 (nodemon 사용, 파일 변경 시 자동 재시작):
```bash
npm run dev
```

프로덕션 모드:
```bash
npm start
```

### 5단계: 서버 확인
브라우저나 curl로 확인:
```bash
curl http://localhost:3000
```

또는 브라우저에서 `http://localhost:3000` 접속

---

## 방법 3: PostgreSQL만 Docker로 실행

PostgreSQL만 Docker로 실행하고 Node.js는 로컬에서 실행하는 방법입니다.

### 1단계: PostgreSQL만 Docker로 실행
```bash
docker run --name corsur_postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=board_db -p 5432:5432 -d postgres:15-alpine
```

### 2단계: .env 파일 설정
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=board_db
DB_USER=postgres
DB_PASSWORD=postgres
PORT=3000
NODE_ENV=development
```

### 3단계: Node.js 서버 실행
```bash
npm install
npm run dev
```

---

## 문제 해결

### PostgreSQL 연결 오류
- PostgreSQL이 실행 중인지 확인
- 포트 5432가 사용 가능한지 확인
- .env 파일의 DB 설정이 올바른지 확인

### 포트 3000이 이미 사용 중
- 다른 포트 사용: `.env`에서 `PORT=3001` 등으로 변경

### 테이블이 생성되지 않음
- `server.js`에서 `sequelize.sync({ alter: true })`가 실행되므로 자동 생성됩니다
- 수동으로 확인하려면 pgAdmin 또는 psql에서 확인

