# JP Dental of Leander 웹사이트

https://jpdentalofleander.com 을 새로 만든 사이트입니다. 모든 페이지에 **영어(`/`) · 스페인어(`/es/`) · 한국어(`/ko/`)** 3개 언어 버전이 있습니다.

- **Astro**: 사이트를 만드는 도구입니다. 결과물은 HTML 파일뿐인 정적 사이트라 어느 호스팅에나 올릴 수 있습니다.
- **Decap CMS**: 브라우저에서 내용을 고치는 편집기입니다. **DB를 쓰지 않습니다.** 편집기에서 저장하면 `src/data/` 의 JSON 파일이 바뀌고, 사이트는 그 파일로 만들어집니다.

## 미리보기

```bash
npm install
```

처음 한 번만 실행합니다.

```bash
npm run dev
```

| 주소 | 내용 |
|---|---|
| http://localhost:4321/ | 영어 |
| http://localhost:4321/es/ | 스페인어 |
| http://localhost:4321/ko/ | 한국어 |
| http://localhost:4321/admin/index.html | 편집기 |

## 내용 고치기

편집기를 쓸 때는 터미널을 하나 더 열어 아래를 실행한 뒤 편집기 주소로 들어가 **로그인**을 누릅니다. 로컬에서는 비밀번호 없이 바로 열립니다.

```bash
npm run cms
```

| 편집기 메뉴 | 파일 | 내용 |
|---|---|---|
| 병원 정보 · 진료 시간 | `src/data/clinic.json` | 전화, 이메일, 주소, 예약·인스타그램 주소, 진료 시간, 진료 언어, 문의 폼 전송 주소, Google Analytics ID |
| 진료 과목 | `src/data/services.json` | 6개 분야, 24개 항목 |
| 홈 | `src/data/home.json` | 첫 화면 문구, 진료 특징, 원장 소개, 자주 묻는 질문, 오시는 길 |
| 첫 방문 안내 | `src/data/patients.json` | 예약 종류, 진행 순서, 보험 요약, 준비물, 환자 서류, 결제 안내 (비워 둔 칸은 화면에 나오지 않음) |
| 보험·비용 안내 | `src/data/insurance.json` | 받는 보험 목록, 보험 혜택 확인, 보험이 없을 때 비용 |
| 소개 페이지 | `src/data/about.json` | 맨 위 사진, 원장 이야기, 학력·경력, 진료 철학, 병원 사진 |
| 진료 과목·문의·개인정보 페이지 | `src/data/pages.json` | 각 페이지 문구, 개인정보 처리방침, 공통 문구 |

- 모든 문구는 English / 한국어 칸이 나란히 있습니다.
- 진료 시간은 `09:00`, `17:30` 처럼 24시간 형식으로 넣으면 영어(9:00 AM)와 한국어(오전 9:00)로 알아서 바뀝니다. 휴무는 비워 둡니다.
- 본문에 `{phone}`, `{email}` 을 쓰면 병원 정보의 전화번호·이메일이 링크로 들어갑니다. 번호가 바뀌어도 한 곳만 고치면 됩니다.
- 본문 링크 주소에 `contact`, `about`, `services`, `new-patients`, `insurance`, `privacy-policy` 를 쓰면 해당 페이지로, `directions` 는 길찾기, `booking` 은 온라인 예약으로 연결됩니다.
- 버튼 이름, 메뉴 이름 같은 고정 문구는 `src/lib/site.ts` 에 있습니다.

## 공개용 파일 만들기

```bash
npm run build
```

`dist/` 폴더가 완성된 사이트입니다. 이 폴더를 호스팅에 올리면 됩니다.

## Cloudflare Pages 무료 배포 및 자동 업데이트 가이드

별도 서버나 DB가 없는 정적 사이트이므로, **Cloudflare Pages** 무료 플랜(트래픽 무제한 · 상업용 사이트 공식 무료 지원 · 자동 HTTPS)에 이 GitHub 저장소를 연결해 운영할 수 있습니다.

### 1단계: Cloudflare Pages ↔ GitHub 최초 1회 연결 (1~2분)
1. https://dash.cloudflare.com 로그인 → 왼쪽 메뉴 **Workers & Pages** → **Create** → **Pages** → **Import an existing Git repository** 선택
2. GitHub 저장소 `GJang80/jp-dental-leander` 선택
3. 빌드 설정 입력 후 **Save and Deploy** 클릭:
   - **Framework preset**: `Astro` (또는 None)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

### 2단계: 기존 도메인 연결 (Hostinger 사용 중인 경우)
1. Cloudflare Pages 프로젝트의 **Custom domains**에서 `jpdentalofleander.com` 추가
2. Hostinger DNS 설정에서 안내되는 웹 연결 레코드(`CNAME` / `A`)만 변경하면 연결됩니다.
   - 이메일(`MX` 레코드)은 건드리지 않으므로 기존 병원 이메일은 그대로 유지됩니다.
   - 나중에 Hostinger 호스팅으로 다시 돌아가고 싶을 때도 도메인 DNS 설정만 원래대로 바꾸면 됩니다.

### 3단계: 추후 내용 수정 및 자동 업데이트 방법
GitHub 저장소가 Cloudflare Pages(또는 Netlify)에 연결되어 있으면, 수정할 때마다 **약 1분 안에 실제 웹사이트에 자동 반영**됩니다.

- **방법 A — AI 툴로 수정 (추천)**
  1. Antigravity, Cursor, Claude Code 등에서 이 저장소를 열고 말로 수정 요청 (예: *"수요일 진료시간 6시까지로 바꿔줘"*, *"새 보험사 추가해줘"*, *"사진 교체해줘"*)
  2. 수정이 끝나면 `git push` 실행 (또는 AI에게 *"GitHub에 푸시해줘"* 요청)
  3. Cloudflare Pages가 변경을 자동 감지해 1분 내 실제 사이트에 배포합니다.
- **방법 B — 프로그램 설치 없이 브라우저에서 바로 수정**
  1. GitHub 저장소에서 `src/data/clinic.json` 등 수정할 파일을 엽니다.
  2. 오른쪽 위 **연필 아이콘(Edit)** 을 눌러 문구를 고친 뒤 **Commit changes** 클릭
  3. 역시 약 1분 뒤 실제 웹사이트에 자동 반영됩니다.

## 온라인에서 편집기 쓰기 (공개할 때 한 번 설정)

편집기를 인터넷에서 쓰려면 파일을 저장할 곳과 로그인이 필요합니다. 둘 다 무료 요금제로 됩니다.

1. 이 폴더를 **GitHub** 저장소에 올리고, `public/admin/config.yml` 의 `repo: OWNER/REPOSITORY` 를 그 저장소 이름으로 바꿉니다.
2. **Netlify**(또는 Cloudflare Pages)에 그 저장소를 연결합니다. 빌드 명령은 `npm run build`, 공개 폴더는 `dist` 입니다.
3. 편집기 로그인용으로 GitHub 로그인(OAuth)을 연결합니다. Netlify를 쓰면 사이트 설정에서 GitHub 인증을 추가하는 방식입니다.

이후에는 `https://사이트주소/admin/` 에서 고치고 저장하면 GitHub에 기록되고, 호스팅이 사이트를 다시 만들어 1-2분 뒤 반영됩니다.

## 공개 전에 확인할 것

1. **기존 사이트와 맞추기**: 2026-12-13에 수정된 jpdentalofleander.com 내용(진료 시간, 보험, 예약 주소, 사진)까지 반영했습니다. 그 뒤에 기존 사이트가 또 바뀌었다면 공개 전에 다시 맞추세요.
2. **문의 폼**: 지금은 Send를 누르면 방문자의 메일 앱이 열립니다. 바로 접수되게 하려면 Formspree 같은 폼 서비스 주소를 "문의 폼 전송 주소"에 넣으세요.
3. **한국어 번역**: 모든 문구를 새로 번역했습니다. 특히 개인정보 처리방침 한국어판에는 "영문 원문이 우선한다"는 안내를 넣었으니 검토가 필요합니다.

## 사용하는 외부 서비스

- Google 지도 (지도와 길찾기)
- Google Analytics (방문자 통계. 기존 사이트와 같은 ID이며, 실제 도메인에서만 집계)
- patient.portal.archy.com (온라인 예약)
- unpkg.com (편집기 프로그램을 불러옴)
- 폰트(Cormorant Garamond, Hanken Grotesk, Pretendard, Noto Serif KR)와 사진은 사이트 안에 포함되어 있습니다.

## 폴더 구조

```
src/data/          내용 (편집기가 고치는 파일)
src/views/         페이지 구성과 디자인 (styles.css)
src/components/    여러 페이지가 함께 쓰는 부품 (문의 폼, 지도, 아이콘, head)
src/lib/site.ts    주소 규칙, 버튼·메뉴 문구, 진료 시간 표시
src/pages/         페이지 경로 (영어 /, 한국어 /ko/), sitemap.xml
public/assets/     사진, 로고, 폰트
public/admin/      편집기 설정 (config.yml)
references/        참고한 다른 치과 사이트 캡처 (배포 불필요)
```
