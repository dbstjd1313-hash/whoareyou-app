# 보안 정책 (Security Policy)

## 지원 버전

| 버전 | 지원 |
| --- | --- |
| `main` (1.0.x) | ✅ |

`main` 브랜치 최신 커밋만 보안 수정 대상입니다. 이전 커밋으로 포크한 사본에는 지원하지 않습니다.

## 취약점 제보

보안 관련 문제는 **공개 이슈로 올리지 마시고** 아래 비공개 경로로 보내 주세요.

- **dbstjd1313@iammarketer.com** (권장)
- dbstjd1313@gmail.com (위 주소로 전달이 안 될 때)

메일 제목 예시: `[SECURITY] 후알유 - 요약`

아래 내용을 함께 보내 주시면 확인이 빠릅니다.

- 영향받는 화면·파일·기능 (예: `services/openai.ts`, 퍼스널컬러 결과 화면)
- 재현 절차 (앱 버전, OS, 입력값)
- 예상 영향 범위 (개인정보 노출, 키 유출, 원격 실행 등)
- 가능하면 최소 재현 코드(PoC)와 스크린샷

## 처리 절차

1. 접수 확인: **3영업일 이내** 회신
2. 1차 검토·영향도 판정: **10영업일 이내**
3. 수정 및 배포 일정 안내 후 진행
4. 공개: 수정 배포 후 **90일** 또는 제보자와 협의한 시점에 책임 있는 공개(responsible disclosure)
   - 제보자가 원하면 공개 시 감사 표기를 남깁니다.
   - 수정 전 공개가 필요하다고 판단되는 경우 먼저 협의해 주세요.

## 범위

- **포함**: 이 저장소의 앱 코드(`app/`, `services/`, `store/`, `constants/`), `privacy-policy.html`
- **제외**
  - OpenAI 등 제3자 서비스 자체의 취약점 → 해당 사업자에 제보해 주세요.
  - `node_modules/` 및 잠금 파일에 기록된 오픈소스 의존성의 알려진 취약점 → 업스트림 또는 Dependabot 알림으로 처리합니다.
- **금지**: 운영 중인 서비스·계정을 대상으로 한 사전 협의 없는 스캔, 부하 테스트, 사회공학적 접근.
  테스트가 필요하면 위 주소로 먼저 알려 주세요.

## 개인정보

제보 과정에서 이용자의 사진, 이름 등 개인정보를 다루지 마시고, 필요한 경우 마스킹한 자료만 보내 주세요.

---

## English

This is the security policy for **후알유 (whoareyou-app)**.

- **Supported:** the latest commit on `main` only.
- **Reporting:** please do **not** open a public issue. Email **dbstjd1313@iammarketer.com**
  (or dbstjd1313@gmail.com) with the affected screen/file, reproduction steps,
  expected impact, and a minimal proof of concept if available.
- **Response:** acknowledgement within 3 business days, initial assessment within 10 business days,
  and coordinated disclosure 90 days after a fix ships (or an agreed date).
- **Scope:** app source in this repository and `privacy-policy.html`. Third-party services
  (including OpenAI) and vulnerabilities in `node_modules` dependencies are out of scope —
  report those upstream. No unsolicited scanning or load testing of live services.
