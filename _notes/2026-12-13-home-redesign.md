# 홈페이지 리디자인 작업 기록 (2026-12-13)

포트폴리오 홈(`index.html`)을 채용담당자와 실무 팀이 한눈에 읽을 수 있는 구조로 다시 만든 기록이다.
이 폴더(`_notes/`)는 밑줄로 시작해서 GitHub Pages(Jekyll)가 사이트로 내보내지 않는다. 저장소에서만 보인다.

## 1. 목표와 조건

- **목표:** 연구 흐름이 한눈에 보이고, 전문성이 드러나서 "같이 일하고 싶은 사람"으로 읽히는 홈페이지.
- **참고:** [al-folio](https://github.com/alshedivat/al-folio)의 학술 홈페이지 구조.
- **비공개 운영:** 검색에 걸리지 않고 주소를 아는 사람만 들어오게 한다.
  - 모든 페이지의 `<meta name="robots" content="noindex, nofollow, noimageindex">`와 `<meta name="referrer" content="no-referrer">`는 **일부러 넣은 것이니 지우지 말 것.**
  - 저장소 자체는 공개이므로 코드와 이미지는 GitHub에서 누구나 볼 수 있다.
- **초안 상태:** 이미지와 결과 수치는 나중에 채운다. 빈 자리는 일부러 보이게 둔다(5절).

## 2. 기존 사이트 리뷰에서 나온 문제

- 위계가 거꾸로였다. 이름은 28px의 얇은 글씨인데 "Projects" 제목은 40px였다.
- 본문 폭이 700px로 좁았고, 첫 화면에 CV와 연락처가 없었다.
- Research Overview 링크와 내용이 홈, Activities, CV에 중복돼 있었다.
- 회사 프로젝트에 결과(숫자)가 없었다.
- "Image pending" 상자가 많았다. 외부에서 직접 불러오던 회사 로고는 깨져 있었다.
- 고정 footer가 본문을 가렸다. 미디어 용량이 컸다(sim-real.gif 4.5MB, trays.png 1MB).
- **강점:** 연구 흐름이 일관되고, 글이 정직하며, 1저자 저널 논문(Soft Robotics 2025)이 있다.

## 3. 결정 과정 요약

1. 레이아웃 후보 3개를 만들었다.
   - A: 학술형(al-folio)
   - B: 산업형(케이스 스터디 우선)
   - C: 프로필 사이드바형
2. **A안**을 고르고 바꾼 것:
   - projects를 publications 위로 올리고 news를 뺐다.
   - 프로젝트를 연구 영역별로 나눴다.
3. Overview 그림을 여러 번 시도했다.
   - 직접 그린 일러스트, 논문 figure 스타일 등을 거쳤다.
   - 결국 **원래 사이트의 research map 일러스트**로 돌아갔고, Sim ⇄ Real 띠는 뺐다.
4. 그림 바로 아래에 **영역별 프로젝트 카드**를 쌓았다.
   - 중복을 줄이려고 따로 있던 프로젝트 섹션과 필터 칩은 없앴다.
5. 강조(Featured):
   - 테두리나 배경색 대신 **각 열 맨 위 + Featured 배지 + 굵은 결과 줄**로 표시한다.
   - Featured 배지만 장미색이고, 결과 줄은 본문색이다.
6. experience와 publications & patents를 B안처럼 두 열로 간단히 넣었다.
7. 다크 모드 버튼을 추가했다.
8. Overview 그림을 다시 그렸다.
   - Proprioception에 로봇 3종(매니퓰레이터, multi-gait 소프트 로봇, 모바일 로봇)을 넣었다.
   - 가운데 영역 이름을 Perception으로 바꿨다(카메라 분할 → VLM 상황 설명 → 시맨틱 지도).
9. 직접 수정(커밋 `0af26d5`): 세 영역을 다음 이름으로 다시 잡고 그림도 다시 그렸다.
   - **Robot state estimation**(구 Proprioception): 내부 신호(joint torque, strain, motor current)로 로봇 상태를 추정
   - **Scene understanding**(구 Perception): obstacle reasoning, tray detection, semantic mapping
   - **Autonomous navigation**(구 Motion planning): 탐색 목표 선택부터 local motion planning까지
   - projects 소개 문장: "What do internal signals reveal about a robot? What can cameras tell us about its surroundings? How should a robot choose a goal and plan its motion?"

## 4. 현재 홈페이지 구조

| 순서 | 섹션 | 내용 |
|---|---|---|
| 1 | 헤더 | 이름, 메뉴(about · projects · experience · publications · cv), 다크 모드 버튼 |
| 2 | 소개 | 이름, 직함, 소개 두 문단, 관심 칩(Robot learning · Reinforcement learning · Sim-to-real · Proprioception), 사진 |
| 3 | 버튼 | CV (PDF) · Email · GitHub · LinkedIn · Google Scholar · ORCID |
| 4 | projects | Overview 그림 + 영역별 카드 3열 + 소속 범례(KAIST · Bear Robotics · TEFA Robotics) |
| 5 | experience / publications & patents | 두 열 |
| 6 | footer | 저작권, al-folio, GitHub Pages |

**프로젝트 카드 배치** (각 열은 위에서부터 순서대로)

| Robot state estimation | Scene understanding | Autonomous navigation |
|---|---|---|
| **Collision & Driving Anomaly Detection** (Featured · US Patent Filed) | **Semantic Mapping & Auto-Annotation** (Featured) | **Autonomous Mapping & Remapping** (Featured · US Patent Filed) |
| Sim-to-Real Soft Robot Proprioception (Soft Robotics 2025) | Stuck Situation Understanding | **RL-Guided MPPI** (Featured) |
| Manipulator Force/Torque Estimation (TEFA Robotics) | Tray Perception & MLOps | |

- 카드를 누르면 기존 상세 페이지로 간다.
  - anomalies, proprioception, semantic-mapping, vision-language, trays, remapping, mppi
- 매니퓰레이터 카드는 상세 페이지가 없어서 링크가 없다.

## 5. 아직 채워야 할 것 (일부러 보이게 둔 자리)

- [ ] **결과 수치 4개:** `index.html`의 `<div class="result">[Key result — …]</div>`
  - Collision: 실주행 로그 기준 충돌 검출률, 오경보율
  - Semantic mapping: 사람 라벨과의 일치도, 줄어든 라벨링 시간
  - Autonomous mapping: nearest-frontier 대비 맵핑 시간 또는 커버리지
  - RL-guided MPPI: 좁은 회전에서 기본 MPPI 대비 성공률
- [ ] **특허 제목 2건:** `[Patent title] — collision detection for mobile robots`, `[Patent title] — autonomous mapping and remapping`. 공개 가능하면 출원 번호도.
- [ ] **이미지 5장:** 지금은 회색 `.slot` 자리다. 강조 카드부터 채우는 게 좋다.
  - Semantic mapping(Featured): "Annotated floor map"
  - RL-guided MPPI(Featured): "Turning trajectories". `media/visibility.gif`나 `media/replay.gif`를 쓸 수 있다.
  - Soft robot: "Soft robot experiment"
  - Manipulator: "Manipulator force/torque"
  - Stuck situation: "Camera view when the robot is stuck"
- [ ] **링크 2개:** CV (PDF) 버튼과 Google Scholar 버튼이 `href="#"`다.
- [ ] 매니퓰레이터 프로젝트 설명은 CV의 한 줄만 썼다. 방법과 결과를 보충할 것.
- [ ] Overview 그림 속 소프트 로봇 모양 등 예시로 그린 부분이 실제와 맞는지 확인할 것.

## 6. 수정 방법

### 결과 줄과 이미지 채우기

```html
<!-- 회색 자리를 이미지로 바꾸기 -->
<div class="slot">Annotated floor map</div>
<!-- ↓ -->
<img class="thumb" src="media/semantic-map.png" alt="설명" loading="lazy">

<!-- 결과 줄 -->
<div class="result">[Key result — …]</div>
<!-- ↓ -->
<div class="result">−XX% manual labeling time</div>  <!-- 예시 -->
```

- 흰 배경 그래프 이미지는 `class="thumb white"`로 쓴다.
- 이미지는 16:9로 잘려 보인다(`object-fit: cover`).

### Featured, 배지, 태그

- **Featured:** `.meta` 맨 앞에 `<span class="featured">Featured</span>`
- **실적 배지**(논문, 특허): `<li class="badge">US Patent Filed</li>`
- **기술 태그:** `<li>Gazebo</li>`
- **소속 점:** 기본 `.dot`은 Bear Robotics, `.dot kaist`는 KAIST, `.dot tefa`는 TEFA Robotics

### 색과 다크 모드

- 색은 모두 `assets/css/home.css` 맨 위의 CSS 변수에 있다.
  - 라이트: `:root`
  - 다크: `:root[data-theme="dark"]`
- 다크 모드는 처음에는 시스템 설정을 따르고, 버튼을 누르면 `localStorage`에 기억한다.
  - 스크립트는 `index.html`의 `<head>`(화면 깜빡임 방지)와 `</body>` 앞에 있다.
- Overview 그림은 흰 배경용이라 다크 모드에서는 밝은 패널 위에 올라간다.

### Overview 그림

- 파일: `assets/img/research-overview.svg`(1200×395)
  - 원래 `assets/img/research-map.svg`에서 세 영역만 남기고 다시 그렸다.
  - 원본 research-map.svg는 그대로 남아 있다.
- 세 영역은 x = 0–400 / 400–800 / 800–1200 구간에 맞춰 그렸다.
- 화면 폭이 860px 이하이면 그림 전체 대신, 각 열 맨 위에 그 영역만 잘라 보여준다(`.area-art`, 비율 400:395). 그래서 **영역 경계(x=400, 800)를 넘는 그림 요소는 피해야 한다.**
- 잘라 보여줄 때는 `research-overview.svg#individual`로 불러온다. SVG 안의 `<g id="individual">`(영역 사이 화살표)가 `:target`일 때 숨겨져서, 조각마다 화살표 끄트머리가 남지 않는다.

## 7. 파일과 커밋

| 파일 | 내용 |
|---|---|
| `index.html` | 새 홈페이지 |
| `assets/css/home.css` | 홈 전용 스타일. 다른 페이지는 여전히 `assets/css/main.css`를 쓴다 |
| `assets/img/research-overview.svg` | 새 Overview 그림 |

| 커밋 | 내용 |
|---|---|
| `23949f6` | 홈페이지 리디자인(그림 + 영역별 카드 + experience/publications) |
| `26c5452` | 다크 모드 버튼, 초안 자리 표시를 다시 보이게 |
| `0bb52a4` | Overview 그림 수정(로봇 3종, Perception 패널) |
| `0af26d5` | 직접 수정: 영역 이름(Robot state estimation · Scene understanding · Autonomous navigation)과 그림 재작업 |

- 작업 브랜치 `redesign/home-option-a`를 `main`에 fast-forward로 합쳐 배포했다.

## 8. 다음에 할 만한 것

- projects.html, publications.html, activities.html, cv.html, 프로젝트 상세 페이지들은 아직 옛 디자인이다. `home.css` 스타일로 맞추면 사이트 전체가 일관된다.
- 상세 페이지 내비게이션에는 아직 vision-language 같은 옛 이름과 Activities 메뉴가 남아 있다.
- 무거운 미디어를 줄일 것: sim-real.gif 4.5MB, trays.png 1MB → WebP나 MP4로.
- favicon과 공유 미리보기(OG) 이미지가 없다. noindex 사이트라도 링크를 직접 보낼 때 미리보기가 나오면 좋다.
- 디자인 시안(A·B·C안 캔버스): https://claude.ai/artifact/F5CKuX52mVN1rshXYoFh8Q (본인 계정에서만 열린다). 다크 모드, 새 그림, 영역 이름 변경은 반영돼 있지 않고, 사이트가 기준이다.
