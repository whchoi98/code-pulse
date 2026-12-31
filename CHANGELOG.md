# Changelog

[![English](https://img.shields.io/badge/lang-English-blue)](#english) [![한국어](https://img.shields.io/badge/lang-%ED%95%9C%EA%B5%AD%EC%96%B4-red)](#한국어)

---

# English

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

These entries describe application builds. Git tags and hosted releases are verified separately by the release workflow; no repository URL is assumed.

## [Unreleased]

## [1.5.5] - 2026-12-31

### Fixed

- Remove link labels such as "Learn more" that lost their address from the change lists, and stop explaining them as changes. Korean explanations no longer repeat a sentence or mention how their source was split.
- Return 400 instead of 500 when the AI agent receives an empty list of messages.

## [1.5.4] - 2026-12-31

### Security

- Resolve all known vulnerabilities in the runtime dependencies. Update the web server, validation and feed parsing packages, and use the patched HTML parsing packages ahead of the next cheerio release.

## [1.5.3] - 2026-12-31

### Fixed

- Read the backtick in keyboard shortcuts such as Ctrl+` as a key name, not as inline code. Korean explanations for these items now pass validation, and pages show the shortcut in full.

## [1.5.2] - 2026-12-31

### Fixed

- Restore the Codex GitHub release and Claude Code documentation sources: request the format each page reader understands, and read the current official changelog and weekly recap layouts.
- Reread Codex releases back to the last successful check after a long outage, and keep existing Korean explanations when GitHub lists the same items as the RSS entry.

## [1.5.1] - 2026-11-21

### Fixed

- Fix stalled Kiro updates: skip in-page links when following changelog pages and verify the new patch date format against the official timeline. Preserve code examples that load separately in the browser.

## [1.5.0] - 2026-10-21

### Added

- Copy an AI agent answer to the clipboard as Markdown and formatted text. Entry links become shareable addresses, and sources the answer did not link are listed after it.

## [1.4.0] - 2026-10-21

### Added

- Ask a floating AI agent about versions and features. Claude Haiku 5.5 searches the collected official changes with tools and streams answers that link their sources.

### Changed

- Allow the web task to stream answers only from the existing Haiku 5.5 inference profile, with same-site checks and a request budget.

## [1.3.0] - 2026-10-09

### Added

- Serve pre-rendered release pages and compact catalogs directly from private S3 through CloudFront.
- Prefetch nearby release details, cache immutable content in the browser and load the complete search index only when needed.
- Switch between Korean explanations and complete official English changes, with matching controls, sharing, RSS and Markdown exports.

### Changed

- Move daily collection from 09:00 to 07:00 Asia/Seoul and publish static pages after collection and editorial updates.

## [1.2.0] - 2026-10-08

### Added

- Show every official change in Korean alongside the short overview, including fixes and smaller updates.
- Validate one explanation per source item and resume polished batches after interrupted generation.
- Include complete change lists in search, read state, Markdown exports and RSS.

### Fixed

- Preserve complete source bodies instead of cutting long release records.

## [1.1.0] - 2026-10-08

### Added

- Track read articles in the browser and filter unread changes; updated content becomes unread again.
- Navigate to the previous or next record for the same product while preserving the list context.
- Subscribe to the latest 50 Korean explanations through the complete or product-specific RSS feed.
- Export the currently filtered saved articles to Markdown with Korean explanations and official source links.

### Fixed

- Correct the custom domain to code-pulse.whchoi.net, align RSS and visitor origins, and redirect existing CloudFront links.

## [1.0.0] - 2026-10-07

### Added

- Collect official Claude Code, Codex and Kiro changes published from January 1, 2026, including historical releases and dated Kiro patches.
- Generate Korean explanations and a separate editorial pass with Claude Haiku 5.5, preserving source evidence and publication dates.
- Provide product, date and category filters, search, saved articles, shared links, keyboard navigation and dark mode.
- Display official product logos and link Claude Code releases to its English changelog and Korean weekly news.
- Show current and cumulative visitor counts from persistent server data, together with the application version and release notes.
- Run daily collection at 09:00 Asia/Seoul on private Fargate tasks behind the existing VPC, CloudFront and ALB.

---

# 한국어

이 문서는 [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) 형식을 바탕으로 작성하며, 프로젝트 버전은 [Semantic Versioning](https://semver.org/spec/v2.0.0.html)을 따릅니다.

아래 내용은 앱 빌드의 변경 기록입니다. Git 태그와 원격 릴리스는 릴리스 워크플로에서 별도로 확인하며 저장소 주소를 임의로 만들지 않습니다.

## [Unreleased]

## [1.5.5] - 2026-12-31

### Fixed

- 주소가 사라진 "Learn more" 같은 링크 문구를 변경 목록에서 빼고 변경 사항으로 해설하지 않도록 수정. 한국어 해설에서 같은 문장이 반복되거나 원문을 나눈 과정이 드러나는 문제도 해결
- AI 에이전트가 빈 질문 목록을 받으면 500이 아닌 400을 반환하도록 수정

## [1.5.4] - 2026-12-31

### Security

- 실행 의존성의 알려진 취약점을 모두 해결. 웹 서버, 입력 검증, 피드 해석 패키지를 올리고 HTML 해석에는 cheerio의 다음 배포 전까지 수정된 하위 패키지를 사용

## [1.5.3] - 2026-12-31

### Fixed

- Ctrl+` 같은 단축키의 백틱을 코드 표시가 아닌 키 이름으로 읽도록 수정. 이런 항목의 한국어 해설이 검증을 통과하고 화면에도 단축키가 빠짐없이 표시됨

## [1.5.2] - 2026-12-31

### Fixed

- Codex GitHub 릴리스와 Claude Code 공식 문서 수집 복구. 출처마다 파서가 읽는 형식을 요청하고 현재 공식 변경 기록과 주간 소식의 구조를 읽도록 수정
- Codex 수집이 오래 중단되면 마지막 성공 시점까지 다시 읽고, GitHub 원문의 항목이 RSS로 받은 글과 같으면 기존 한국어 해설을 유지

## [1.5.1] - 2026-11-21

### Fixed

- Kiro 변경 기록을 수집할 때 본문 바로가기 링크를 건너뛰고 새 형식의 패치 날짜를 공식 목록의 발표일과 대조하도록 수정. 브라우저에서 따로 불러오는 코드 예제도 원문에 포함

## [1.5.0] - 2026-10-21

### Added

- AI 에이전트 답변을 Markdown과 서식 있는 텍스트로 클립보드에 복사하고 근거 글 링크는 공유 주소로 바꾸며 답변에 연결되지 않은 참고 글은 목록으로 덧붙임

## [1.4.0] - 2026-10-21

### Added

- 플로팅 AI 에이전트 창에서 버전과 기능을 질문하면 Claude Haiku 5.5가 수집한 공식 변경 기록을 도구로 찾아 분석하고 근거 글 링크와 함께 답변

### Changed

- 웹 태스크에 기존 Haiku 5.5 추론 프로필의 스트리밍 호출만 허용하고 같은 사이트 확인과 요청 한도 적용

## [1.3.0] - 2026-10-09

### Added

- 릴리스 페이지와 간결한 목록 데이터를 S3에 미리 만들어 CloudFront에서 제공
- 화면 가까이의 상세 내용을 미리 읽어 캐싱하고 검색할 때 전체 내용 색인을 불러오도록 개선
- 상단 언어 전환으로 한국어 해설과 공식 영문 전체 변경 사항 제공, 화면 문구와 공유, RSS 및 Markdown 언어 연동

### Changed

- 매일 수집 시각을 한국 시간 오전 9시에서 7시로 변경하고 수집과 해설 편집 후 정적 페이지 갱신

## [1.2.0] - 2026-10-08

### Added

- 핵심 요약과 함께 오류 수정과 작은 개선을 포함한 공식 변경 사항 전체를 한국어로 표시
- 원문 항목과 한국어 설명을 대조하고 중단된 생성 작업을 중간 저장부터 재개
- 검색, 읽음 상태, Markdown 내보내기와 RSS에 전체 변경 목록 반영

### Fixed

- 긴 릴리스 원문이 글자 수 제한으로 잘리던 문제 수정

## [1.1.0] - 2026-10-08

### Added

- 브라우저 읽음 기록과 읽지 않은 글 필터 추가, 내용이 바뀐 글 다시 표시
- 목록의 검색 조건을 유지하며 같은 제품의 이전 기록과 다음 기록 탐색
- 전체 또는 제품별 최신 한국어 해설 50개를 받는 RSS 구독 추가
- 현재 조건에 맞는 저장 글의 한국어 해설과 공식 링크를 Markdown으로 내보내기

### Fixed

- code-pulse.whchoi.net 연결 오류 수정, RSS와 방문 집계 주소 통일, 기존 CloudFront 링크의 새 주소 이동

## [1.0.0] - 2026-10-07

### Added

- 2026년 1월 1일부터 발표된 Claude Code, Codex, Kiro의 공식 변경 기록과 날짜가 명시된 Kiro 패치 수집
- Claude Haiku 5.5로 한국어 해설과 별도 윤문을 수행하고 원문 근거와 발표일 보존
- 제품, 날짜, 종류별 필터와 검색, 글 저장, 링크 공유, 키보드 탐색, 다크 모드 추가
- 공식 제품 로고 표시와 Claude Code 영문 changelog 및 한국어 주간 소식 연결
- 서버에 저장한 현재 접속 수와 누적 방문 수, 앱 버전과 서비스 변경 기록 표시
- 기존 VPC의 CloudFront와 ALB 뒤에 프라이빗 Fargate를 배치하고 매일 한국 시간 오전 9시에 수집
