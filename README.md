# 져스텍 Blogger 테마 (익샘 랩 스타일)

`익샘/익셈 h.html`(iksaem-lab.tech 저장본)의 디자인과 자바스크립트 동작만 옮긴 **블로그 전용 Blogger 테마**입니다.
내용은 져스텍(공장 자동화 현장 기록)에 맞게 새로 썼습니다.
짙은 남색 바탕, 블루프린트 헤어라인, 유리 질감 필 컨트롤, 번호가 붙은 카드 그리드, 오른쪽 섹션 목차를 씁니다.
시뮬레이터 다운로드·자료실 같은 사이트 기능은 들어 있지 않습니다.

```
15-4_블로그 스팟_익샘/
├─ iksaem-blogspot.xml   완성 테마 (Blogger에 붙여넣는 파일)
├─ media/
│   ├─ favicon.svg       사이트 아이콘 (남색 타일 + 큐브)
│   └─ hero/factory-plc.mp4, factory-plc.webp   히어로 배경 영상과 포스터
├─ preview/
│   ├─ index.html        홈 미리보기 (히어로 · 글 카드 · 주제 · 인기 글 · 구독)
│   ├─ post.html         글 상세 미리보기 (본문 · 라벨 · 이전/다음 · 댓글)
│   ├─ theme.css         테마 <b:skin>에서 추출한 CSS 사본 (직접 수정 금지)
│   └─ app.js            미리보기 동작 스크립트 (테마 내부 스크립트와 동일 로직)
└─ README.md
```

## 설치 (3단계)

1. Blogger 관리자 → **테마** → 오른쪽 위 **⋮ → 백업/복원**으로 현재 테마를 먼저 백업합니다.
2. **테마 → 맞춤설정 옆 화살표 → HTML 편집**을 열고, 편집기 내용을 모두 지운 뒤 `iksaem-blogspot.xml` 전체를 붙여넣고 **저장**합니다.
3. **설정 → 글 → 페이지당 글 수**를 `6`~`9`로 두고, **레이아웃**에서 위젯을 확인합니다.
   - `PageList1` — 상단 필 내비게이션(페이지를 추가하면 자동 반영)
   - `HTML1` — 히어로 문구(홈에서만 표시)
   - `Blog1` — 글 목록·글 상세·댓글
   - `Label1` — 주제 칩(홈에서만 표시)
   - `PopularPosts1` — 인기 글(홈에서만 표시)
   - `Header1` — 블로그 이름(푸터 브랜드에 표시). 히어로 워드마크는 Blogger 블로그 제목을 그대로 씁니다 → 설정 → 블로그 이름을 `져스텍`으로 둡니다
   - `Attribution1` — 푸터 표기

업로드 후 확인할 것:

- [ ] 브라우저 탭에 큐브 아이콘(파비콘)이 보인다
- [ ] 홈에서 링 3겹과 워드마크(`져스텍`)·리드·버튼 2개가 보인다
- [ ] 히어로 배경에 공장 영상이 은은하게(투명도 18%) 재생되고, 아이콘·카드가 궤도를 돈다
- [ ] 글 카드에 번호(`01`, `02`…), 분야, 색 점 아이콘, 제목, 요약, 태그, `읽기 ↗`가 보인다
- [ ] 썸네일이 없는 글은 카드 색 아이콘이 있는 타일로 대체된다
- [ ] 라벨/검색/아카이브에서 `INDEX / POSTS` 라벨과 큰 제목, 카드 목록이 보인다
- [ ] 글 상세에서 본문(제목·인용·코드·표)과 라벨, 이전/다음, 댓글 폼이 보인다
- [ ] 좁은 화면에서 메뉴 버튼 → 탭 목록이 펼쳐지고 ESC/바깥 클릭으로 닫힌다
- [ ] 오른쪽 섹션 목차(HOME / POSTS / TOPICS / POPULAR / FOLLOW)가 스크롤에 따라 바뀐다
- [ ] `prefers-reduced-motion` 환경에서 애니메이션이 멈춘다

## 구조와 수정 위치

| 무엇 | 어디 |
| --- | --- |
| 색·폰트·반경 토큰 | `iksaem-blogspot.xml` → `<b:skin>` 최상단 `:root` |
| 배경 오브·격자·바·섹션·카드·본문·푸터 CSS | `<b:skin>` (주석 구획 순서대로) |
| 히어로 문구 | 레이아웃 → `HTML1` 위젯 (또는 XML의 `HTML1` 인클루더블) |
| 히어로 링 3겹 | `.ring--a/--b/--c` |
| 글 카드 | `Blog1` → `indexCard` 인클루더블 |
| 글 상세 | `Blog1` → `postArticle` 인클루더블 |
| 이전/다음·페이지 이동 | `Blog1` → `postNav`, `pager` |
| 동작 JS | `</body>` 직전 인라인 스크립트 |

### 디자인 토큰 (원본 값)

| 토큰 | 값 | 쓰임 |
| --- | --- | --- |
| `--bg` | `#1a1f2b` | 바탕 (위에 남색 그라디언트 고정) |
| `--line` / `--line-2` | `#ffffff1c` / `#fff3` | 헤어라인 |
| `--text` / `--muted` / `--dim` | `#f7f8fa` / `#b3b7c1` / `#8a8f9a` | 본문 / 보조 / 흐린 글자 |
| `--accent` | `#7aa2ff` | 포인트, 링크, 포커스 |
| `--glass` / `--glass-brd` | `#ffffff12` / `#ffffff1f` | 유리 표면 |
| `--radius` | `14px` | 유리 카드 반경 |
| `--nav-h` / `--wrap` | `52px` / `1360px` | 상단 바 높이 / 본문 폭 |
| 카드 색 `--c` | `#e3b04f` `#de8f55` `#56b6d3` `#6a93dc` `#8c8ad9` `#a589d4` `#55bfa4` `#80bf6c` | 글 카드 8색 순환 |

폰트는 Google Fonts의 `Space Grotesk`(500/700), `JetBrains Mono`(400/600)와 jsDelivr의 `Pretendard Variable`을 `<head>`에서 불러옵니다.

## 미리보기

이 폴더에서 정적 서버를 띄우고:

```bash
python -m http.server 8821
```

- 홈: <http://localhost:8821/preview/index.html>
- 글 상세: <http://localhost:8821/preview/post.html>

`preview/theme.css`는 테마 `<b:skin>`에서 추출한 사본입니다. XML을 고친 뒤 다시 추출합니다:

```bash
node -e "const fs=require('fs');const s=fs.readFileSync('iksaem-blogspot.xml','utf8');const m=s.match(/<b:skin version='1.3.0'><!\[CDATA\[([\s\S]*?)\]\]><\/b:skin>/);fs.writeFileSync('preview/theme.css',m[1].trim()+'\n')"
```

## 검증

```bash
# 1) XML well-formed 검사
powershell -NoProfile -Command "[xml](Get-Content -Raw -Encoding UTF8 'iksaem-blogspot.xml') | Out-Null; 'XML OK'"

# 2) 위젯 확인
grep -oE "b:widget id='[^']+'[^>]*type='[^']+'" iksaem-blogspot.xml
```

## 알려진 한계

- **Blogger 서버 업로드 검증은 하지 못했습니다.** 계정 로그인이 필요하므로, 위 "설치" 절차로 저장한 뒤 체크리스트를 확인해야 합니다. XML은 well-formed이고 `15-1_블로그 스팟/puffwork-blogspot.xml`의 위젯·인클루더블 골격을 따랐지만, Blogger 고유 검사(위젯 스키마, 인클루더블 이름)는 업로드 시점에만 판정됩니다.
- 히어로 영상·포스터·아이콘은 이 저장소의 `media/`에 있고, 테마 XML은 jsDelivr 주소(`cdn.jsdelivr.net/gh/kimjundong7080-crypto/justech-blogspot-theme@main/...`)로 불러옵니다. 파일을 바꾸려면 `media/`를 고쳐 푸시하세요.
- 영상은 좁은 화면(900px 이하)이나 터치 기기에서는 받지 않고 포스터만 보여 줍니다. `prefers-reduced-motion` 설정과 관계없이 궤도 회전과 영상 재생은 그대로 동작합니다(요청에 따라 원본과 다르게 둔 부분).
- 글 카드는 썸네일이 없으면 색 아이콘 타일로 대체됩니다.
- 다크 전용 테마입니다(밝은 테마 없음). 검색 위젯, 무한스크롤, 광고 슬롯은 없습니다.
- 상단 내비게이션은 `PageList1` 위젯에 페이지를 추가해야 항목이 늘어납니다(Home은 항상 표시).
- 푸터의 `소개`·`연락` 링크는 `/p/about.html`, `/p/contact.html`을 가리킵니다. 페이지가 없으면 지우거나 경로를 맞추세요.

## 참고

구조와 Blogger 문법은 `15-1_블로그 스팟`(Puffwork 테마)을, 디자인 값은 `익샘/익셈 h.html`(iksaem-lab.tech 저장본)을 참고했습니다. 두 원본은 수정하지 않았습니다.
