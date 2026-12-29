# festival — 작업 주의사항

> 이 work 를 작업할 때 에이전트가 반드시 지킬 규칙. 객체의 보편 정보는 wiki 를 링크하고,
> 여기에는 "이 작업에서의 역할·제약"만 적는다.

## 절대 규칙 / 금지
- **문서 정본은 이 `docs/` 한 곳**(저장소 `festival-log/docs`)이다. `~/workspace/ai/work/festival/` 에는 링크만 둔다 — `docs` 심볼릭 링크와 이 파일들을 가리키는 안내 파일. 복사본을 만들지 않는다.
  - 링크 재생성: `ln -s ~/Documents/workspace/festival-log/docs ~/workspace/ai/work/festival/docs`
  - 공개 저장소에 올라간다 — 개인 경로는 `~` 로 쓰고, 이메일·키·회사 정보는 적지 않는다.
- **커밋 작성자는 저장소 로컬 설정 `CrestedBlue <294632025+CrestedBlue@users.noreply.github.com>` 만 쓴다.** 공개 저장소라 전역 설정(회사 메일)으로 커밋하면 회사 메일이 그대로 공개된다. 새로 clone 하면 `git config user.name/user.email` 부터 다시 건다.
- **커밋 메시지는 되도록 한글로 쓴다**(사용자 지시, 2026-10-20). 형식은 `<type>: <설명>` 그대로(type 은 feat, fix, docs 등 영어 유지), 설명과 본문을 한글로. 코드 이름·경로·고유명사는 원래 표기 그대로 둔다.
- **festival-log 폴더 안의 작업은 사용자에게 확인받지 않고 알아서 진행하고, 작업 끝에는 반드시 push 한다**(사용자 지시, 2026-10-16; 2026-12-29 부터 기능·화면 작업은 아래 `dev` 규칙을 따른다). 스스로 내린 판단은 HISTORY.md 에 남긴다.
- **기능·화면 작업은 `dev` 브랜치에 커밋하고, 사용자가 배포하자고 할 때 `main` 에 합쳐 push 한다**(사용자 지시, 2026-12-29). 매일 도는 공식 정보 수집은 지금처럼 `main` 에 바로 올린다([COLLECT.md](COLLECT.md)).
  - `dev` 작업 폴더는 `git worktree list` 로 찾는다(저장소 폴더는 수집이 쓰니 `main` 으로 둔다). 작업을 시작할 때와 배포하기 전에 `git fetch` 후 `origin/main` 을 `dev` 에 합쳐 수집이 올린 내용을 받는다.
  - 작업 하나가 끝날 때마다 `dev` 에 커밋한다(사용자 지시, 2026-12-29). 확인이나 배포를 기다리며 모아 두지 않는다.
  - 배포: `dev` 에서 test·build → `main` 에 `merge --ff-only dev` → push → `check-deploy.sh`. `dev` 는 지우지 않고 계속 쓴다.
- **`main` push = 즉시 운영 배포**(GitHub Actions → Pages). 그래서 push 전 `npm test && npm run build` 를 통과시킨다. 깨지면 고쳐서 통과시킨 뒤 push 하고, 끝내 안 되는 부분은 그 부분만 되돌려서라도 push 한다.
- **push 뒤에는 배포됐는지 확인한다**(사용자 지시, 2026-11-27): `bash scripts/check-deploy.sh` — 운영과 같은 설정으로 빌드해 운영 사이트가 같은 JS 파일(내용 해시 이름)을 내보낼 때까지 최대 6분 기다린다. 실패하면 GitHub Actions 를 보고 고친다. 보고에는 "배포 확인됨"을 적는다.
- 공개 저장소다 — 키·토큰·개인정보를 커밋하지 않는다.
- OpenStreetMap 타일을 **일괄 선다운로드(prefetch)하지 않는다**(OSM 타일 이용 정책 위반). 오프라인 지도는 "본 타일만 서비스워커 캐시" 방식만 허용.
- 프리셋 페스티벌 데이터는 **공식 출처만** 쓴다. 추정값(끝 시간 미정 공연, 대략 위치 핀)은 코드 주석·핀 이름에 "(대략)"으로 표시한다.
- Workbox `runtimeCaching.urlPattern` 에 **설정 파일의 변수를 참조하는 함수를 쓰지 않는다** — sw.js 로 직렬화되며 변수가 사라진다. 자급식 정규식만 쓴다.
- **지도 레이어는 절대 합치지 않는다**(사용자 지시, 2026-10-23: "레이어는 평생 합치지 말아주세요"). 그려서 만드는 지도는 레이어 1 바닥(길·잔디·구역), 레이어 2 운영 표시(무대·텐트·게이트·깃발·이름표·동선), 레이어 3 핀을 레이어마다, 방향(공식 안내도 방향·북쪽 위)마다 따로 파일로 둔다. 합친 SVG/PNG 를 결과물로 만들지 않는다. 겹친 그림은 확인용 미리보기로만 쓴다.

## 대상 객체와 이 작업에서의 역할·제약
- GitHub 저장소 `CrestedBlue/festival-log` — wiki: `~/workspace/ai/wiki/github-ssh-key-setup.md` / 이 작업에서: **코드 정본**이자 배포 소스. SSH(`git@github.com:`)로 push 하며 CrestedBlue 키로 인증된다.
- GitHub Pages `https://crestedblue.github.io/festival-log/` — wiki: 없음 / 이 작업에서: 운영 사이트. 친구들이 이 주소로 PWA 를 설치한다. 하위 경로 배포라 빌드 시 `BASE_PATH=/festival-log/` 필요(워크플로가 자동 주입).
- NOL 티켓 상품 페이지 — wiki: 없음 / 이 작업에서: 프리셋 데이터 출처(읽기만). 타임테이블은 상세 이미지에만 있다.

## 핵심 경로 / 접속
- 저장소: https://github.com/CrestedBlue/festival-log
- 배포: https://crestedblue.github.io/festival-log/
- 배포 워크플로: `.github/workflows/deploy.yml` (push to `main` → test → build → deploy-pages)
- 공식 정보 수집 절차(매일 예약 작업): [COLLECT.md](COLLECT.md)
- 로컬 작업 사본: `~/Documents/workspace/festival-log` (커밋 작성자 로컬 설정 완료). 다른 컴퓨터에서 새로 clone 하면 작성자 설정부터 다시 건다
- 프리셋: `src/data/presets/` (GMF 2026 = `grandMint2026.ts`)
- 지도(펜타포트·GMF; 서재페·뷰민라·JUMF·렛츠락·부산록·원더리벳은 구역 지도, 히어로 락·카운트다운 판타지·더 글로우는 큰 지도만): 레이어 지도(아래)를 앱에 그대로 쓴다 — `node scripts/map/layers/<코드>/build.mjs` 가 큰 지도(역·셔틀 정류장까지, 레이어 1만)와 작은 지도(행사장, 레이어 1~3)를 만들고 `app.mjs` 가 레이어별 SVG 를 `src/assets/maps/<코드>/` 로, 위치·아이콘·이름표를 `src/assets/maps/<코드>.json` 으로 낸다. 지도·장소·지도 핀은 연도가 아니라 페스티벌 코드 단위다(`src/data/catalog/series/`). GMF 의 예전 그림 지도(`build-gmf.mjs`, `gmf.webp`)는 2026-10-26 에 걷어냈다. 앱은 레이어를 따로 겹쳐 깐다(합치지 않음). 예전 입장 동선 안내 지도(TPS)는 2026-10-23 에 걷어냈다. OSM 원본은 `node scripts/map/extract-osm.mjs <받은.osm> map-src/<코드>/osm.json` 으로 만든다
- **레이어 지도(공식 행사장 안내도를 실제 좌표로 다시 그리기)**: 절차는 [MAP.md](MAP.md) — 새 지도도 이 절차로 만든다. 공통 코드 `scripts/map/layers/lib/`, 페스티벌별 `scripts/map/layers/<코드>/`. 펜타포트: `node scripts/map/layers/pentaport/build.mjs --preview` → `map-src/pentaport/layers/out/`(레이어 1 바닥 · 2 운영 표시 · 3 핀, 공식 방향·북쪽 위 각각). 그랜드민트: `node scripts/map/layers/gmf/build.mjs --preview` → `map-src/gmf/layers/out/`(북쪽 위만). `lib/` 를 고치면 두 지도를 다 다시 만들어 결과가 그대로인지 본다
- 공식 안내 이미지(체크리스트·행사장 안내도를 그대로 넘겨 보던 `guides`)는 2026-11-26 에 시스템째 폐기했다(사용자 지시). 이미지 속 사실은 글(`notices`)이나 그림 블록(`noticeBlocks`)으로 옮긴다. **지도 그림은 스크립트로만 바꾼다**(SVG 를 직접 고치지 않는다). 지형 출처 OSM 은 ODbL 이라 지도에 출처 표기를 유지한다
- 제목 오른쪽 그림(페스티벌 디자인 테마): `src/assets/art/<코드>.*`. GMF·펜타포트는 손으로 쓴 SVG, 히어로 락·JUMF 는 공식 로고 이미지로 만드는 스크립트(`node scripts/art/build-<코드>.mjs`, 원본은 `art-src/<코드>/` 또는 저장소 안 포스터). 그림을 바꿀 때는 스크립트를 고쳐 다시 만든다
- 페스티벌 목록의 마크(로고만, 정사각): `src/assets/mark/<코드>.*`. 제목 그림에서 로고만 잘라 만든다(`node scripts/art/build-marks.mjs` — 제목 그림을 바꾸면 다시 돌린다). GMF 는 제목 그림이 앱 디자인이라 인스타 프로필의 분홍 배지를 손으로 그린 SVG(`src/assets/mark/gmf.svg`). 새 페스티벌은 테마의 `mark` 를 채운다
- 제목 그림·마크는 해마다 같으니 연도처럼 회차마다 바뀌는 글자는 넣지 않는다(사용자 지시 2026-10-27: 로고의 연도는 빼고, 히어로 락의 "INCHEON" 처럼 매년 같지 않은 장소도 뺀다)
- 화면 확인: Claude 앱 미리보기 서버는 `~/Documents` 를 못 읽는다 → 로컬 사본에서 `npm run build` 후 `dist/` 를 세션 폴더로 복사해 미리보기
- 관리자 작업 방법(관리자 UI 없음): 처음 보는 페스티벌이면 `src/data/catalog/series/` 에 페스티벌(코드·장소·지도 핀)을 만들고 `SERIES` 에 등록한다. 해마다 `src/data/catalog/<이름><연도>.ts` 에 그해 정보(이름·날짜·스테이지·공연·주의사항·라인업)를 만들어 `CATALOG` 에 등록하고 push 한다. 새 연도 id 는 UUID. 장소·지도·지도 핀은 페스티벌 코드 단위라서 같은 곳에서 다시 열리면 그대로 재사용된다
