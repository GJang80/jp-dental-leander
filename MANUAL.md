# JP Dental of Leander 운영·업데이트 매뉴얼

이 문서는 웹사이트를 **Cloudflare Pages**에 무료로 배포하고, 이후 문구·진료시간·사진을 간편하게 업데이트하는 방법을 정리한 매뉴얼입니다.

---

## 1. Cloudflare Pages ↔ GitHub 최초 1회 연결 (1~2분)

별도 서버나 DB가 없는 정적 사이트이므로 Cloudflare Pages 무료 플랜(트래픽 무제한 · 상업용 공식 지원 · 자동 HTTPS)으로 운영할 수 있습니다.

1. https://github.com/GJang80/jp-dental-leander 페이지 오른쪽 위 **Fork** 버튼을 눌러 본인 GitHub 계정으로 저장소를 복사합니다. *(또는 `Code → Download ZIP`으로 내려받아 본인 GitHub의 새 저장소에 올리셔도 됩니다.)*
2. https://dash.cloudflare.com 로그인
3. 왼쪽 메뉴 **Workers & Pages** → **Create** → **Pages** → **Import an existing Git repository**
4. 본인 GitHub 계정에 복사(Fork)한 `jp-dental-leander` 저장소 선택
5. 빌드 설정 입력 후 **Save and Deploy** 클릭
   - **Framework preset**: `Astro` (또는 None)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

---

## 2. 기존 도메인 연결 (Hostinger 사용 시)

1. Cloudflare Pages 프로젝트 → **Custom domains**에서 `jpdentalofleander.com` 추가
2. Hostinger DNS 설정에서 Cloudflare가 안내하는 웹 연결 레코드(`CNAME` / `A`)만 변경
   - 이메일(`MX` 레코드)은 그대로 두므로 기존 이메일(`info@jpdentalofleander.com`)은 영향이 없습니다.
   - 나중에 다시 Hostinger 호스팅으로 돌아가고 싶을 때도 도메인 DNS 설정만 원래대로 바꾸면 됩니다.

---

## 3. 추후 수정 및 자동 업데이트 방법

GitHub 저장소가 Cloudflare Pages(또는 Netlify)에 연결되어 있으면, 수정 후 **약 1분 안에 실제 웹사이트에 자동 반영**됩니다.

### 방법 A — AI 툴로 수정 (추천)
1. Antigravity, Cursor, Claude Code 등에서 이 저장소를 열고 말로 수정 요청
   - 예: *"수요일 진료시간 6시까지로 바꿔줘"*, *"새 보험사 추가해줘"*, *"이 사진으로 교체해줘"*
2. 수정 완료 후 `git push` 실행 (또는 AI에게 *"GitHub에 푸시해줘"* 요청)
3. Cloudflare Pages가 변경을 자동 감지해 1분 내 실제 사이트에 배포합니다.

### 방법 B — 프로그램 설치 없이 브라우저에서 바로 수정
1. GitHub 저장소에서 수정할 데이터 파일을 엽니다 (`src/data/` 폴더).
   - `src/data/clinic.json` — 전화번호, 이메일, 주소, 진료 시간
   - `src/data/services.json` — 진료 과목 및 항목
   - `src/data/insurance.json` — 받는 보험 목록, 비보험 비용
   - `src/data/home.json` / `about.json` / `patients.json` / `pages.json` — 각 페이지 문구
2. 오른쪽 위 **연필 아이콘(Edit)** 을 눌러 내용을 고친 뒤 **Commit changes** 클릭
3. 약 1분 뒤 실제 웹사이트에 자동 반영됩니다.
