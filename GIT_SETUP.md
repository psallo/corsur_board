# Git 저장소 설정 가이드

## 1. Git 저장소 초기화

```bash
git init
```

## 2. 모든 파일 추가

```bash
git add .
```

## 3. 첫 번째 커밋

```bash
git commit -m "Initial commit: 게시판 풀스택 애플리케이션"
```

## 4. GitHub/GitLab 원격 저장소 연결

### GitHub 예시:
```bash
# GitHub에서 새 저장소 생성 후
git remote add origin https://github.com/사용자명/저장소명.git
git branch -M main
git push -u origin main
```

### GitLab 예시:
```bash
# GitLab에서 새 저장소 생성 후
git remote add origin https://gitlab.com/사용자명/저장소명.git
git branch -M main
git push -u origin main
```

## 5. 중요한 파일 확인

다음 파일들이 제외되어 있는지 확인:
- `.env` (개인 정보 포함)
- `node_modules/` (의존성)
- `dist/`, `build/` (빌드 결과물)

`.gitignore` 파일이 이미 설정되어 있습니다.

## 6. 환경 변수 설정

원격 저장소에는 `.env` 파일을 올리지 않습니다.
대신 `env.example` 파일을 사용하여 다른 개발자들이 참고할 수 있습니다.

## 참고사항

- Docker 관련 파일들 (Dockerfile, docker-compose.yml)은 포함됩니다
- 환경 변수 예시 파일 (env.example)은 포함됩니다
- 소스 코드는 모두 포함됩니다

