# 최명재 디지털 전자명함 (SLICE 스타일)

스크린샷(`SLICE` 전자명함)과 거의 똑같이 만든 **모바일 웹 전자명함**입니다. 정적 HTML/CSS/JS 한 장(`index.html`)이라 GitHub Pages 등 정적 호스팅 어디에나 그대로 올릴 수 있습니다.

## 폴더 구성

```
digital_card/
├── index.html                  ← 명함 본체 (스타일 + 동작 + CONFIG 전부 포함)
├── choi.vcf                    ← 연락처 저장용 정적 vCard 3.0 파일 (BOM 없는 UTF-8, 안드로이드·iOS 호환)
├── manifest.webmanifest        ← PWA 웹앱 매니페스트 (홈 화면 설치용)
├── sw.js                       ← 서비스 워커 (프리캐시 → 오프라인에서도 열림)
├── assets/
│   ├── profile.jpg             ← 프로필 사진 (원본 프로필 이미지)
│   ├── logo_box.jpg            ← SNUH 서울대학교병원 로고
│   ├── PretendardVariable.woff2 ← 한글 웹폰트 (Pretendard)
│   ├── qrcode.min.js           ← QR코드 생성 라이브러리 (오프라인 동작)
│   ├── icon-192.png            ← PWA 앱 아이콘 192×192 (any maskable)
│   ├── icon-512.png            ← PWA 앱 아이콘 512×512 (any maskable)
│   └── apple-touch-icon.png    ← iOS 홈 화면 아이콘 180×180
├── deploy.sh                   ← GitHub Pages 배포 스크립트
└── README.md
```

## 주요 기능

- 상단 프로필 사진 + 반투명(블러) 다크 오버레이 카드, SNUH 로고
- 태그 칩: `응급구조사 팀장` · `NAEMT Faculty` · `+4`
  - `+4` 클릭 → `NAEMT PHTLS Instructor`, `NAEMT TCCC Instructor`, `NAEMT TECC Instructor`, `AHA BLS` 가 부드럽게 펼쳐지고 `∧ 닫기` 버튼이 나타남
  - `∧ 닫기` 클릭 → 다시 `+4`로 접힘
- 휴대전화 `tel:` 연결, 이메일 `mailto:` 연결, 주소 클릭 시 네이버 지도 검색 열림
- 인스타그램(@myeongjaechoi) · 페이스북 행 — 새 탭으로 프로필 열림 (아래 CONFIG에서 주소 수정 가능)
- 하단 고정 `연락처 저장` 버튼 → `choi.vcf` 다운로드 (이름·직함·소속·전화·이메일·주소·태그 포함). 서버의 정적 `choi.vcf`를 우선 사용하고, 없을 때만 브라우저에서 즉석 생성합니다 (둘 다 BOM 없는 UTF-8). **본인 앱(설치 앱·`?wallet=1`)에서는 이 버튼을 숨깁니다.** (공개 링크에서만 표시)
- 우측 상단 QR 버튼 → 내 명함 QR코드 모달 (현재 페이지 주소 기준, 링크 복사 포함)

## 인스타그램 · 페이스북 주소 넣는 방법

`index.html` 맨 아래 `<script>` 안의 맨 처음에 있는 **`CONFIG`** 객체만 고치면 됩니다.

```js
const CONFIG = {
  /* 인스타그램 프로필 주소 — @myeongjaechoi */
  instagram: 'https://www.instagram.com/myeongjaechoi/',
  /* 페이스북 프로필 주소 — 본인 프로필 공유 링크 */
  facebook: 'https://www.facebook.com/share/1FkvcrzgCT/',
  ...
```

- 위 두 줄의 따옴표 안에 각각 주소(URL)를 넣고 저장(push)하면 바로 반영됩니다.
- 비워 두면 누를 때 `인스타그램 링크를 설정해 주세요` / `페이스북 링크를 설정해 주세요` 안내만 뜹니다.
- 현재는 위 주소로 연결되어 있습니다. (참고: 원래 SLICE 명함에 등록된 페이스북 주소는 `https://www.facebook.com/share/1C8eoooxGc/` 였으나, 사용자가 직접 준 본인 프로필 공유 링크로 교체함.)

다른 항목(이름·직함·태그·전화·이메일·주소·지도 URL·QR에 담을 주소 `cardUrl`)도 같은 `CONFIG`에서 수정할 수 있습니다.

## GitHub Pages 배포 (무료 공개 호스팅)

> 사전 조건: GitHub에 **public** 저장소가 있어야 GitHub Pages가 무료로 공개됩니다.
> 저장소 이름 예: `card` → 주소 `https://koreaemt21c-droid.github.io/card/`
> (저장소 이름을 `koreaemt21c-droid.github.io`로 만들면 `https://koreaemt21c-droid.github.io/` 로 더 짧게 쓸 수 있습니다.)

### 방법 A — 자동 (명령 한 번)

```bash
bash deploy.sh
```

`deploy.sh`가 하는 일:
1. 이 폴더를 git 저장소로 만들고 `main` 브랜치에 커밋
2. `koreaemt21c-droid/card` 저장소로 push (없으면 생성 시도)
3. GitHub Pages 활성화 (`main` 브랜치 `/` 루트)
4. 배포 상태 URL 출력

### 방법 B — 저장소를 웹에서 먼저 만든 경우

1. <https://github.com/new> 에서 저장소 이름 `card`, 공개(Public), README/라이선스 없이 빈 상태로 생성
2. Pickle의 GitHub 연결이 "선택한 저장소만" 접근한다면, 연결 설정에서 새 저장소 `card`를 추가
3. `bash deploy.sh` 실행 (또는 `git push -u origin main` 후 `gh api -X POST repos/koreaemt21c-droid/card/pages -f "source[branch]=main" -f "source[path]=/"`)

### 방법 C — 네이버/다른 호스팅

정적 파일뿐이라 아무 정적 호스팅에나 폴더째 올리면 됩니다. (예: Netlify Drop, Cloudflare Pages)

## 기타

- QR코드는 열려 있는 페이지 주소(`location.href`)로 자동 생성됩니다. 고정 주소를 쓰고 싶으면 `CONFIG.cardUrl`에 원하는 주소를 넣으세요.
- 화면은 모바일 390px 기준으로 스크린샷 비율을 그대로 맞췄고, 데스크톱에서는 430px 폭의 가운데 정렬 카드로 보입니다.

## PWA(홈 화면 설치형 웹앱) 기능

- **매니페스트**: `manifest.webmanifest` — 이름 `최명재 명함`, 짧은 이름 `최명재`, `display: standalone`, `orientation: portrait`, 테마/배경 `#171719`, 아이콘 192·512(any maskable), **`start_url: "./?wallet=1"`**.
- **서비스 워커**: `sw.js` — 명함의 정적 자산 전체를 프리캐시해서 **비행기 모드에서도 명함과 QR 모달이 바로 열립니다.**
  - 페이지(HTML)는 온라인이면 네트워크 최신본을 받고, 오프라인이면 캐시본을 보여 줍니다.
  - 그 밖의 자산은 캐시 우선으로 즉시 열고 뒤에서 최신본으로 갱신합니다.
  - **명함을 수정해 배포할 때는 `sw.js` 맨 위의 `CACHE_VERSION`을 올려 주면** 기기들이 새 버전으로 자동 갱신됩니다. (현재 `v1.1.3-20261226`)
- **설치 버튼**: Android Chrome에서 설치 가능해지면 상단 바 오른쪽(QR 버튼 왼쪽)에 작은 설치 아이콘이 나타납니다. 누르면 한 번에 홈 화면에 추가됩니다. (설치 안내가 뜨지 않는 브라우저에서는 보이지 않습니다.)
- **갤럭시에서 홈 화면에 추가하는 방법**
  - 크롬: 주소창 오른쪽 `⋮` → **홈 화면에 추가** → **설치**
  - 삼성 인터넷: 오른쪽 아래 `≡` → **현재 페이지 추가** → **홈 화면**
  - 설치 후에는 주소창 없는 앱처럼 열리고, 오프라인에서도 바로 열립니다.

## 내 명함첩 (기기 로컬 전용 · 비공개)

### 공개 명함과의 분리

- 공개 주소 `https://koreaemt21c-droid.github.io/card/` 로 들어온 사람에게는 **최명재 명함만** 보입니다. 명함첩 UI·탭·관리 링크는 공개 화면에 전혀 나타나지 않습니다.
- 명함첩(`내 명함 | 명함첩` 하단 탭)은 아래 경우에만 열립니다.
  - PWA로 홈 화면에 설치해 연 경우(`display-mode: standalone` 또는 `navigator.standalone`)
  - 주소에 `?wallet=1` 또는 `#wallet` 을 붙여 연 경우 (예: `https://koreaemt21c-droid.github.io/card/?wallet=1`)
- 설치된 앱의 시작 주소는 `manifest.webmanifest`의 `start_url: "./?wallet=1"` 이라, 홈 화면 아이콘으로 열면 명함첩 모드(하단 탭)로 열립니다. **시작 시 활성 탭은 항상 첫 번째 탭(`내 명함`)** 이며, `명함첩` 탭은 하단 탭을 눌러 전환합니다. 본인 앱에서는 공개용 `연락처 저장` 버튼이 숨겨집니다.
- QR 코드·링크 복사에 담기는 주소는 **항상 공개 주소**(`https://koreaemt21c-droid.github.io/card/`)만 사용하며, `?wallet=1`·`#wallet` 은 자동으로 제거됩니다.

### 기능

- **명함 추가**: `촬영`(카메라, `capture="environment"`) 또는 `갤러리`에서 명함 사진 선택 → `글자 인식`을 누르면 **Tesseract.js(kor+eng)** 를 CDN에서 그때만 내려받아 글자를 읽고 이름·소속·직책·휴대전화·유선전화·이메일·주소·웹사이트를 자동으로 분류해 수정 가능한 폼에 채웁니다.
  - 사진은 기기 안에서 최대 1400px JPEG로 압축해 썸네일와 함께 저장합니다.
  - 오프라인이거나 글자 인식이 어색하면 사진을 보면서 아래 칸에 직접 입력·수정하면 됩니다.
- **목록/검색**: 썸네일·이름·소속·직책·전화 표시, 최근 추가순, 이름·소속·전화·메모 검색
- **상세**: 압축된 명함 사진, 원탭 전화/문자/이메일/`.vcf` 연락처 저장, 메모, 수정, 삭제
- **백업**: `JSON 백업`(사진 포함 전체) / `복원`(같은 id는 덮어쓰기) / `CSV`(Excel용, UTF-8 BOM)

### 개인정보 보호

- 명함 사진과 연락처 데이터는 **오직 이 기기의 브라우저 `IndexedDB`(`myeongjae-card-wallet` / `cards`)에만 저장**됩니다.
- 저장·조회·수정·검색·내보내기 과정에서 외부 서버·GitHub로 보내는 네트워크 요청은 없습니다. (유일한 외부 요청은 `글자 인식` 버튼을 눌렀을 때의 Tesseract.js 엔진·한글/영문 인식 데이터 CDN 다운로드뿐이며, 사진 자체는 브라우저 안에서만 처리됩니다.)
- 백업 파일(JSON/CSV)은 사용자가 직접 저장 버튼을 눌렀을 때만 기기 다운로드 폴더에 생성됩니다.
