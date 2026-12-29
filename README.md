# aiuto-web

문득 떠오르면, 적어 두세요. Aiuto가 곁에서 챙길게요.

적어 둔 내용을 AI가 할 일·일정·메모로 정리해 주는 비서 **Aiuto**의 웹 화면이다.
API 서버와 AI 처리, 배포 구성은 백엔드 레포 [Aiuto-v2](https://github.com/hoyonzz/Aiuto-v2)에 있다.

**바로 써 보기**: https://aiutoapp.com — **가입 없이 둘러보기**로 들어간다.
데모 계정은 여러 사람이 함께 쓰므로 개인 정보는 적지 않는다.

## 지금 되는 것

- 가입 없이 둘러보기, 이메일 로그인, 로그아웃
- 주간 화면: 일요일부터 토요일까지의 일정·할 일·메모, 이전/다음 주 이동
- 할 일 끝냄 표시와 해제
- 카드나 말풍선의 "고칠래요"로 고치기, 지우기(확인 후), 종류(일정·할 일·메모) 바꾸기
- 내용 적기 → 정리 중 표시 → AI가 어떻게 정리했는지 알려 주는 말풍선, 정리가 끝나면 자동으로 새로 불러오기
- 실패, 정리가 늦어질 때, 요청이 너무 많을 때(429), 로그인 만료 안내

아직 안 되는 것: 일간·월간·메모 화면.

## 동작 방식

AI 정리는 보통 2초 안팎이면 끝나지만 오류로 다시 시도하면 더 걸릴 수 있어서, 백엔드가 작업 번호를 먼저 돌려주고 뒤에서 처리한다.
화면은 그 번호로 1초마다 상태를 물어보고(최대 60번), 끝나면 말풍선으로 알려 주고 목록을 다시 불러온다.
글을 받은 뒤에 상태를 확인하지 못하면 실패로 보지 않고 늦어진다고 알려 주며, 적은 글은 남겨 둔다.

모든 API 호출은 `src/api.js`를 거친다. 토큰 저장과 오류 문장을 한곳에서 관리하기 위해서다.

## 기술

React 19 · Vite 8 · JavaScript

## 로컬 실행

Node.js가 필요하다. 백엔드를 먼저 `http://localhost:8000`에 띄운다(Aiuto-v2 README의 '로컬 실행').

```bash
git clone https://github.com/hoyonzz/aiuto-web.git
cd aiuto-web
npm install
npm run dev
```

개발 서버가 `/api`로 시작하는 요청을 `localhost:8000`으로 넘긴다(`vite.config.js`).
배포할 때는 `npm run build`로 만든 `dist`를 Nginx가 API와 같은 도메인에서 서빙한다.

## 구조

```
src/
├── api.js                API 호출, 토큰 저장, 작업 상태 확인
├── week.js               주 계산, 날짜·마감 표시, 머리말 문구
├── edit.js               고치기 칸의 값, 저장·종류 바꾸기 요청, 지우기 문구
├── result.js             정리 결과를 말풍선 문장으로 만들기
├── errorText.js          요청 오류를 화면에 보여 줄 문장으로 바꾸기
├── keyboard.js           아이폰에서 화면 자판이 가린 높이 재기
├── josa.js               받침에 맞춰 을·를, 예요·이에요 고르기
├── App.jsx               로그인 여부, 보기(view), 설정·적기·고치기 시트 열림과 초점을 관리
├── App.css               공통 틀, 주간, 말풍선, 메뉴, 시트, 로그인, 설정 스타일
├── index.css             색·글꼴 변수와 기본 스타일
└── components/
    ├── LoginScreen.jsx   로그인 화면 머리말과 문구
    ├── LoginForm.jsx     로그인, 가입 없이 둘러보기
    ├── Logo.jsx          메모지 얼굴
    ├── Stamp.jsx         열두 달 우표
    ├── Postmark.jsx      우표에 찍히는 날짜 소인
    ├── WeekView.jsx      주간 화면. 일정·할 일·메모 불러오기
    ├── WeekHeader.jsx    주 이동, 설정, 우표, 제목
    ├── DayRow.jsx        요일 줄
    ├── ScheduleList.jsx  일정 목록
    ├── TaskList.jsx      할 일 목록
    ├── MemoList.jsx      메모 목록
    ├── ComingSoon.jsx    일간·월간·메모 자리("곧 열려요")
    ├── BottomNav.jsx     아래 메뉴
    ├── WriteButton.jsx   적기 버튼
    ├── WriteSheet.jsx    적기 시트, 보내기와 결과 처리
    ├── AiInput.jsx       적기 폼
    ├── Bubble.jsx        Aiuto의 말풍선
    ├── EditSheet.jsx     고치기 시트, 저장·지우기 요청
    ├── EditForm.jsx      내용과 종류별 칸
    ├── KindPicker.jsx    종류 고르기
    ├── DeleteConfirm.jsx 지우기 확인
    └── SettingsScreen.jsx 설정(로그아웃)
```
