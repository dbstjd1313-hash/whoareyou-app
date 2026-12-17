# 후알유 (whoareyou-app)

사진 한 장으로 **퍼스널컬러**와 **체형**을 진단해 주는 Expo / React Native 앱입니다.
촬영·선택한 사진은 OpenAI 비전 API로 1회 전송해 분석하고, 분석 결과는 기기 안에만 저장합니다.

> **English** — “Who Are You” is an Expo / React Native app that analyzes a user's
> personal color and body type from a photo with the OpenAI vision API.
> Photos are sent once for analysis; results are stored only on the device.

- 앱 이름: 후알유 (`kr.styleai.app`, scheme `styleai`)
- 스택: Expo SDK 54 · React Native 0.81 · expo-router · TypeScript · zustand
- 개인정보처리방침: [privacy-policy.html](privacy-policy.html)
- 보안 제보: [SECURITY.md](SECURITY.md)

## 구성

| 경로 | 설명 |
| --- | --- |
| `app/` | 화면 (expo-router). `(tabs)` 홈·커뮤니티·프로필, `personal-color/`, `body-type/`, `community/`, `onboarding.tsx` |
| `services/openai.ts` | OpenAI 비전 API 호출과 결과 파싱 (퍼스널컬러 / 체형) |
| `store/` | zustand 상태 저장소 (사용자, 분석 결과, 커뮤니티) |
| `constants/` | 색상 팔레트, 시즌·체형별 콘텐츠 데이터 |
| `assets/images/` | 아이콘, 스플래시, 어댑티브 아이콘 |
| `privacy-policy.html` | 앱 개인정보처리방침 (스토어 등록용 정적 페이지) |

## 실행

```bash
npm install
# .env 에 키를 두고 실행합니다 ( 커밋 금지 )
# EXPO_PUBLIC_OPENAI_API_KEY=sk-...
npx expo start
```

키는 코드에 넣지 않고 `EXPO_PUBLIC_OPENAI_API_KEY` 환경변수로만 읽습니다.
`.env`, `.env.local` 은 `.gitignore` 에 포함되어 있습니다.

## 참고

- 이 저장소에는 초기 커밋에 `node_modules/` 가 함께 올라가 있어 전체 clone 용량이 큽니다(약 79MB).
  `git clone --depth 1` 사용을 권장하며, 향후 커밋에는 `node_modules/` 가 포함되지 않습니다(`.gitignore`).
- 별도 오픈소스 라이선스는 부여되어 있지 않습니다. 코드 사용·재배포 전에 저장소 소유자에게 문의해 주세요.
