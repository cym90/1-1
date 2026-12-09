최윤미 | 포트폴리오
HTML, CSS, JavaScript를 처음부터 배우며 직접 만든 포트폴리오 사이트입니다.
모바일 / 태블릿 / 데스크톱 3가지 레이아웃으로 최적화되어 있습니다.

이 저장소는 프레임워크 없이 순수 HTML + CSS + JavaScript만으로 만들었습니다.
빌드 과정이 없어서, 파일을 열면 바로 실행됩니다.
===스크린샷===
<img width="1986" height="1259" alt="스크린샷_9-12-2026_114357_" src="https://github.com/user-attachments/assets/d61ade10-4b0d-414e-a631-ec85b3efbb1a" />

🔗 바로 보기
GitHub Pages로 배포하면 아래처럼 열립니다.

모바일: Portfolio-Mobile.html
태블릿: Portfolio-Tablet.html
데스크톱: Portfolio-Desktop.html
예시 URL 형태:

https://<깃허브-아이디>.github.io/<저장소-이름>/Portfolio-Desktop.html
https://<깃허브-아이디>.github.io/<저장소-이름>/Portfolio-Tablet.html
https://<깃허브-아이디>.github.io/<저장소-이름>/Portfolio-Mobile.html
<> 부분만 본인 아이디 / 저장소 이름으로 바꾸면 됩니다.

✨ 포함된 섹션
섹션	내용
Hero	인사말, 소개 문구, CTA 버튼 2개 (프로젝트 보기 / 연락하기)
About	자기소개, 프로필 이미지
Skills	기술 스택 목록 8개
Projects	GitHub API 연동 카드
Contact	문의 폼 (이름 / 이메일 / 메시지, 유효성 검사)
Footer	저작권, GitHub / LinkedIn 링크
부가 기능
다크 모드 토글 (🌙 / ☀️)
모바일 햄버거 메뉴
맨 위로 이동 버튼
문의 폼 유효성 검사 + 전송 성공 메시지
📱 3가지 버전
하나의 반응형 파일이 아니라, 기기별로 레이아웃을 따로 최적화한 3개 파일입니다.

버전	파일	기준 너비	레이아웃
모바일	Portfolio-Mobile.html	360~480px	1열, 햄버거 메뉴, 버튼 전체 너비
태블릿	Portfolio-Tablet.html	768~1024px	2열, 상단 메뉴 유지, 프로젝트 2열
데스크톱	Portfolio-Desktop.html	1160px	3열, 프로젝트 3열, 연락 폼 2열 그리드
왜 3개로 나눴나요?
모바일은 한 손 조작 / 터치 영역 / 세로 스크롤에 최적화
태블릿은 두 손 / 가로 여백 / 2열 카드에 최적화
데스크톱은 넓은 화면 / 한눈에 보이는 정보량 / 3열 카드에 최적화
🗂️ 폴더 구조
.
├── Portfolio-Mobile.html    # 모바일 버전
├── Portfolio-Tablet.html    # 태블릿 버전
├── Portfolio-Desktop.html   # 데스크톱 버전
├── profile.jpg              # 프로필 사진 (선택, HTML에 Base64 내장됨)
└── README.md
현재 HTML 3개 파일에는 프로필 사진이 Base64로 내장되어 있어서,
profile.jpg가 같은 폴더에 없어도 사진이 보입니다.
사진을 바꾸고 싶으면 3개 파일의 <img> 부분을 교체하거나,
profile.jpg를 같은 폴더에 두고 HTML의 이미지 경로를 profile.jpg로 바꾸면 됩니다.

🐙 Projects - GitHub API 연동
Projects 섹션은 GitHub REST API로 실시간 저장소를 불러옵니다.

GET https://api.github.com/users/{github-id}/repos?sort=updated&per_page=6
페이지 상단의 GitHub ID 입력칸에 본인 아이디를 입력하고 불러오기를 누르면 내 저장소로 바뀝니다.
API 호출이 실패하거나 저장소가 없으면, 데모 데이터 3개가 대신 표시됩니다.
카드에는 저장소 이름, 설명, 언어, ⭐ 수, GitHub 링크가 표시됩니다.
본인 아이디로 고정하고 싶다면
3개 HTML 파일에서 아래 값을 바꾸면 됩니다.

<input id="gh-user" value="your-github-id">
your-github-id → 본인 GitHub 아이디로 교체

<a href="https://github.com/your-github-id">GitHub</a>
푸터 / 연락 채널의 링크도 같은 방식으로 교체합니다.

▶️ 실행 방법
별도 설치가 필요 없습니다.

방법 1. 파일 직접 열기
Portfolio-Desktop.html 더블 클릭
브라우저에서 바로 열림
방법 2. 로컬 서버로 열기 (권장, API 연동 확인용)
# Python이 있는 경우
python3 -m http.server 8000
브라우저에서 열기:

http://localhost:8000/Portfolio-Desktop.html
http://localhost:8000/Portfolio-Tablet.html
http://localhost:8000/Portfolio-Mobile.html
file://로 열어도 보이지만, GitHub API는 로컬 서버 / GitHub Pages에서 더 안정적으로 동작합니다.

🚀 GitHub Pages 배포 방법
GitHub에서 새 저장소 만들기 (예: portfolio)
이 파일들을 업로드 / push 하기
저장소 Settings → Pages 이동
Source를 Deploy from a branch로 선택
Branch를 main, 폴더를 / (root)로 선택 → Save
1~2분 뒤 아래 주소로 접속
https://<깃허브-아이디>.github.io/<저장소-이름>/Portfolio-Desktop.html
✏️ 커스터마이징 가이드
바꾸고 싶은 것	바꿀 위치
이름, 인사말, 소개 문구	Hero / About 섹션 텍스트
프로필 사진	3개 파일의 <img src="data:image/..."> 부분
기술 스택	Skills 섹션 <ul class="skill-list">
GitHub ID	Projects 입력칸 기본값 + Footer 링크
이메일	Contact 섹션 mailto: 링크
색상 / 폰트	각 파일 상단 <style>
🛠️ 사용 기술
HTML5 - 시맨틱 마크업
CSS3 - Flex / Grid, 반응형 레이아웃, 다크 모드
JavaScript - DOM 조작, 상태 관리, fetch() GitHub API 연동
GitHub REST API - 저장소 목록 조회
📝 라이선스 / 저작권
© 2026 최윤미. All rights reserved.

이 포트폴리오의 텍스트와 프로필 사진은 본인 소유입니다.
코드를 참고해서 본인 포트폴리오를 만드는 것은 자유롭게 활용해도 됩니다.

<img width="1986" height="1259" alt="스크린샷_9-12-2026_114357_" src="https://github.com/user-attachments/assets/e7928731-70c1-494d-89ae-924fef5dfc0c" />
