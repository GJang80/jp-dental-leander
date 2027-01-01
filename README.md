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

> **배포 및 추후 업데이트 매뉴얼**: Cloudflare Pages 무료 배포, Hostinger 도메인 연결, AI/웹 자동 업데이트 방법은 [MANUAL.md](./MANUAL.md)를 참고하세요.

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
