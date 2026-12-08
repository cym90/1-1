# 최윤미 포트폴리오

순수 HTML/CSS/JavaScript만으로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 내 저장소를 불러와 Projects 섹션에 동적으로 보여줍니다.

- **배포 URL**: https://[깃허브아이디].github.io/[저장소명]/
- **저장소**: https://github.com/[깃허브아이디]/[저장소명]

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱](images/screenshot-desktop.png) | ![모바일](images/screenshot-mobile.png) | ![다크 모드](images/screenshot-dark.png) |

## 사용 기술

- HTML5 (시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, 모바일 퍼스트)
- JavaScript ES6+ (화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`filter`/`forEach`, `fetch` + `async/await`)
- Font Awesome / Google Fonts (허용된 외부 리소스)
- 개발 환경: VS Code + Live Server, 배포: GitHub Pages

## 주요 기능

- **반응형 레이아웃**: 768px(태블릿), 1024px(데스크톱) 브레이크포인트
- **햄버거 메뉴**: 모바일에서 `classList.toggle('active')`로 열기/닫기
- **부드러운 스크롤**: 네비게이션 클릭 시 해당 섹션으로 이동
- **스크롤 탑 버튼**, **네비게이션 배경 변경**, **스크롤 등장 애니메이션** (Intersection Observer)
- **다크 모드**: 토글 + `localStorage` 저장 (새로고침 후에도 유지)
- **문의 폼 검증**: 빈 값, 이메일 형식 검사 / 필드 근처 에러 메시지 / 성공 메시지
- **GitHub API 연동**: 로딩 · 성공 · 에러(재시도 버튼) · 빈 상태 UI

## 기준값 설정

| 항목 | 값 |
|---|---|
| 스크롤 탑 버튼 표시 기준 | 300px 이상 |
| 네비게이션 배경 변경 기준 | 60px 이상 |
| Intersection Observer threshold | 0.2 |

> 값을 바꿨다면 이 표도 같이 수정하세요.

## 폴더 구조

```
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
```

## 상태 → 렌더링 흐름

1. **다크 모드**: 토글 클릭 → 테마 상태 변경(`data-theme`, localStorage) → 전체 스타일 변경
2. **API 호출**: fetch 요청 → 로딩/성공/에러/빈 상태 변경 → Projects 섹션 렌더링 변경
3. **폼 입력**: 입력·제출 → 유효성 상태 변경 → 에러 메시지 표시/숨김

## 실행 방법

1. 저장소를 클론합니다.
2. VS Code에서 폴더를 열고 Live Server로 `index.html`을 실행합니다.

## 참고 사항

- GitHub API는 인증 없이 시간당 60회까지 호출할 수 있습니다. 짧은 시간에 새로고침을 반복하면 403이 발생하며, 이때 에러 상태 UI가 표시됩니다.
- 최신 Chrome 기준으로 확인했습니다.

## 배운 점

- [직접 겪은 어려움과 해결 방법을 2~3줄로 작성]
