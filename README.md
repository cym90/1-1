# 최윤미 포트폴리오

HTML, CSS, JavaScript만으로 처음부터 만든 반응형 포트폴리오 웹사이트입니다.
React 같은 프레임워크로 넘어가기 전에 **이벤트 → 상태 변경 → 화면 업데이트** 흐름을 직접 구현해 보는 것이 목표였습니다.

- **배포 URL**:file:///E:/%EA%B2%BD%EB%82%A8CODYSSEY/1-1(%EC%A0%9C%EC%B6%9C%EC%9A%A9)/portfolio/portfolio/index(my%20profile).html#projects
- **저장소**: [https://github.com/[GitHub아이디]/[저장소명]](https://github.com/cym90/1-1/blob/main/index(my%20profile).html)

## 스크린샷

| 데스크톱
|---|---|---|
| ![데스크톱 화면](file:///E:/%EA%B2%BD%EB%82%A8CODYSSEY/1-1(%EC%A0%9C%EC%B6%9C%EC%9A%A9)/portfolio/portfolio/index.html) | 

## 사용 기술

| 구분 | 내용 |
|---|---|
| HTML | 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `footer`), 앵커 링크, `label`-`id` 연결, 의미 있는 `alt` |
| CSS | CSS 변수, 다크 모드(`[data-theme="dark"]`), Flexbox(네비게이션), Grid(`auto-fit`/`minmax` 카드), 모바일 퍼스트 미디어 쿼리 |
| JavaScript | `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`filter`/`forEach`, `fetch` + `async/await`, `try/catch`, Intersection Observer, `localStorage` |
| 외부 리소스 | Google Fonts (IBM Plex Sans KR) |
| 개발·배포 | VS Code + Live Server, GitHub Pages |

외부 라이브러리와 프레임워크는 사용하지 않았습니다.

## 주요 기능

- **반응형 레이아웃**: 768px(태블릿), 1024px(데스크톱) 브레이크포인트
- **햄버거 메뉴**: 모바일에서 `classList.toggle('active')`로 메뉴 열기/닫기
- **부드러운 스크롤**: 메뉴 클릭 시 해당 섹션으로 이동
- **스크롤 탑 버튼**과 **스크롤 시 네비게이션 배경 변경**
- **스크롤 애니메이션**: Intersection Observer로 섹션이 보일 때 나타남
- **다크 모드**: 토글 버튼, `localStorage` 저장으로 새로고침 후에도 유지, 저장값이 없으면 시스템 설정을 따름
- **문의 폼 유효성 검사**: 필수값, 이메일 형식 검사, 필드 아래 에러 메시지, 성공 메시지
- **GitHub API 연동**: 내 저장소를 카드로 표시, 로딩 / 성공 / 에러(다시 시도 버튼) / 빈 상태 처리

## 상태 → 렌더링 흐름

| 기능 | 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|---|
| 다크 모드 | 토글 버튼 클릭 | `themeState.theme` 변경, `localStorage` 저장 | `data-theme` 속성이 바뀌어 CSS 변수 교체 |
| GitHub 프로젝트 | 페이지 로드 / 다시 시도 클릭 | `projectState.status`가 `loading` → `success` / `empty` / `error` | `renderProjects()`가 상태에 맞는 UI 출력 |
| 문의 폼 | 입력 / 포커스 이탈 / 제출 | 필드별 유효성 결과 | 에러 메시지 표시·숨김, 성공 메시지 |

## 설정값

| 항목 | 값 | 위치 |
|---|---|---|
| 스크롤 탑 버튼 표시 기준 | 300px 이상 | `js/main.js`의 `SCROLL_TOP_THRESHOLD` |
| 네비게이션 배경 변경 기준 | 60px 이상 | `js/main.js`의 `NAV_SCROLL_THRESHOLD` |
| Intersection Observer threshold | 0.2 | `js/main.js`의 `REVEAL_THRESHOLD` |

## 폴더 구조

```
├── index.html        메인 페이지
├── css/
│   └── style.css     스타일 (변수, 레이아웃, 반응형, 다크 모드)
├── js/
│   └── main.js       테마, 메뉴, 스크롤, GitHub API, 폼 검증
└── images/           프로필 이미지, 스크린샷
```

## 실행 방법

1. 저장소를 클론합니다.
   ```bash
   git clone https://github.com/[GitHub아이디]/[저장소명].git
   ```
2. VS Code로 폴더를 열고 Live Server로 `index.html`을 실행합니다.
3. `js/main.js`의 `GITHUB_USERNAME`을 본인 GitHub 아이디로 바꾸면 Projects 섹션에 내 저장소가 표시됩니다.

## 배포 방법 (GitHub Pages)

1. 코드를 GitHub 저장소에 push합니다.
2. 저장소의 **Settings → Pages**에서 Source를 `Deploy from a branch`로 선택합니다.
3. 브랜치(`main`)와 폴더(`/ (root)`)를 선택하고 저장합니다.
4. 몇 분 뒤 배포 URL로 접속해 모든 기능이 동작하는지 확인합니다.

## 참고 사항

- GitHub API는 인증 없이 **시간당 60회**까지 호출할 수 있습니다. 새로고침을 짧은 시간에 반복하면 403 응답이 오며, 이때 에러 상태 UI(다시 시도 버튼)가 표시됩니다.
- 포크한 저장소는 `filter`로 제외하고 보여 줍니다.
- 문의 폼은 유효성 검사와 성공 메시지까지만 구현한 데모이며, 실제 이메일은 전송되지 않습니다.
- 최신 Chrome에서 동작을 확인했습니다.

## 배운 점

- [예: `fetch`는 403이나 404 응답에서도 예외를 던지지 않아서 `response.ok`를 직접 확인해야 한다는 점]
- [예: 상태 값을 하나의 객체로 두고 `render` 함수에서 화면을 그리니, 기능이 늘어도 흐름이 단순했던 점]
- [직접 겪은 어려움과 해결 과정을 적어 주세요]
