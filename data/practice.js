/*
 * practice.js — Copilot 채팅 실습 카드 (practice.html)
 * ------------------------------------------------------------------
 * 2026. 11. 27. 성수고 연수(senGPT)의 실습을 Microsoft Copilot(A3 학교 계정)에 맞게 다시 짰습니다.
 * 원칙: Copilot은 한 메시지에 파일을 3개까지만 붙일 수 있으므로 모든 프롬프트를 "첨부 3개 이하"로 나눴습니다.
 *
 * 카드 필드
 *   part    : 구역 이름(같은 이름끼리 한 구역)     color : red | green | blue | yellow
 *   place   : 'aside'이면 오른쪽 칸에 고정
 *   files   : [{ label, href, download }]       (href가 없으면 글자만)
 *   prompts : ['프롬프트 id'] 또는 [{ id, attach: ['붙일 파일', ...] }]
 *             attach가 [] 이면 "첨부 없음(같은 대화에서 이어서)"으로 표시합니다.
 *   checks  : 확인 포인트    swap : 바꿔 쓰기 안내    warn : 주의
 */
const M = 'materials/';
window.PRACTICE = [
  /* ───────── 오른쪽 고정 칸 ───────── */
  {
    part: '시작 전', place: 'aside', color: 'yellow',
    title: 'Copilot 들어가기와 안전 원칙',
    goal: '학교 계정으로 로그인하고, 무엇을 올리면 안 되는지 확인합니다.',
    checks: [
      '주소: copilot.cloud.microsoft (예전 주소 m365.cloud.microsoft도 자동 연결) → 학교 Microsoft 365 계정으로 로그인',
      '방패 표시(엔터프라이즈 데이터 보호)가 보이면 학교 계정으로 들어온 것',
      '올리지 않기: 학생 실명·학번·연락처, 급여·연말정산 같은 개인정보, 비공개 공문 원본',
      '올려도 됨: 공개 지침·교육자료, 개인정보를 지운 양식, 오늘 실습용 가상 자료',
      'AI의 답은 초안 — 금액·기한·조항은 원문과 대조하고, 최종 판단·결재는 담당자가'
    ]
  },
  {
    part: '시작 전', place: 'aside', color: 'red',
    title: '파일은 한 번에 3개까지',
    goal: '첨부 칸이 3개라고 생각하고, 넘치면 아래 방법 중 하나를 고릅니다.',
    checks: [
      '나눠 보내기: 3개씩 차례로 올려도 같은 대화 안에서는 앞 파일을 계속 참고함',
      '합치기: 엑셀 여러 개는 시트로 합친 통합 문서 1개로 (프롬프트 아래)',
      '글로 붙이기: 기준표·루브릭처럼 짧은 자료는 파일 대신 본문에 붙여 넣기',
      '안 올리기: 안내용 엑셀(「안내」 시트)은 사람이 읽는 자료라 올리지 않아도 됨',
      '에이전트 안내에 넣기: 매번 쓰는 기준은 에이전트에 넣어 두면 파일 칸을 아낌'
    ]
  },

  /* ───────── 0. Copilot 첫걸음 ───────── */
  {
    part: '0. Copilot 첫걸음', color: 'red',
    title: '파일 올리기 두 가지 — [+]와 [/]',
    goal: '내 컴퓨터 파일은 [+]로, OneDrive·SharePoint에 있는 파일은 입력창에 / 를 쳐서 불러옵니다.',
    prompts: ['c_hello', { id: 'c_slash', attach: ['/ 로 고른 OneDrive 파일 1개'] }],
    checks: [
      '[+] → 장치에서 업로드: 올린 파일은 내 OneDrive에 복사본이 저장됨',
      '/ 를 치면 최근 파일 목록이 뜸 → 파일 이름 일부를 이어 쳐서 좁히고 눌러 붙이기',
      '계산·바이트 세기·표 만들기는 "코드로 해 줘"라고 쓰면 Python으로 정확히 계산함'
    ]
  },
  {
    part: '0. Copilot 첫걸음', color: 'red',
    title: '3개를 넘는 자료 다루기',
    goal: '자료가 4개 이상이면 미리 알려 두고 나눠 보내거나, 엑셀을 통합 문서 하나로 합칩니다.',
    prompts: [
      { id: 'c_keep', attach: ['첫 묶음 3개'] },
      { id: 'c_merge', attach: ['엑셀 1', '엑셀 2', '엑셀 3'] }
    ],
    checks: [
      '합친 통합 문서를 내려받아 두면 다음부터는 파일 1개로 끝',
      '합칠 때는 내용이 바뀌지 않았는지 행 수만이라도 확인'
    ]
  },

  /* ───────── 1부 함께 하기 ───────── */
  {
    part: '1부 함께 하기 (행정실·교사)', color: 'red',
    title: '실습 ① 틀 만들기 — 반복 지출 기안문',
    goal: '지난달 기안문 하나로 매달 쓰는 틀을 만들고, 이번 달 값을 채웁니다. 파일을 한 번에 하나씩 붙입니다.',
    files: [
      { label: '연수1_반복 지출 기안문 예시.pdf', href: M + 'training1-expense-draft-examples.pdf', download: '연수1_반복 지출 기안문 예시.pdf' },
      { label: '연수1 - 반복지출 목록.xlsx', href: M + 'training1-2-recurring-expenses.xlsx', download: '연수1 반복 지출 기안문 실습자료 - 반복지출 목록.xlsx' },
      { label: '연수1 - 11월 기안 입력값.xlsx', href: M + 'training1-3-november-inputs.xlsx', download: '연수1 반복 지출 기안문 실습자료 - 11월 기안 입력값.xlsx' },
      { label: '(읽기용) 연수1 - 안내.xlsx', href: M + 'training1-1-guide.xlsx', download: '연수1 반복 지출 기안문 실습자료 - 안내.xlsx' }
    ],
    prompts: [
      { id: 't1_template', attach: ['기안문 예시.pdf'] },
      { id: 't1_fill', attach: ['11월 기안 입력값.xlsx'] },
      { id: 't1_compare', attach: ['반복지출 목록.xlsx'] }
    ],
    checks: [
      '금액·업체명·예산과목은 직접 넣기',
      '용역기간 말일(30일·31일) 확인',
      '숫자 금액과 한글 금액이 서로 맞는지 — 표기 방식은 학교 양식대로 지정'
    ],
    swap: '교사라면: 가정통신문으로 같은 방법을 씁니다 (다음 카드).'
  },
  {
    part: '1부 함께 하기 (행정실·교사)', color: 'red',
    title: '교사용으로 바꿔 쓰기 — 가정통신문 틀',
    goal: '실습 ①과 같은 방법을 교사 업무에 씁니다. 틀은 Word 파일로 받아 둡니다.',
    files: [{ label: '지난 학기 가정통신문 1건 (개인정보 삭제)' }],
    prompts: [{ id: 'teacher_template', attach: ['가정통신문.docx'] }],
    checks: ['학생·보호자 이름, 연락처는 지우고 올리기', '틀이 마음에 들면 Agent Builder에서 「가정통신문 비서」로 저장']
  },
  {
    part: '1부 함께 하기 (행정실·교사)', color: 'red',
    title: '실습 ② 집계·점검 — 특근매식·출장여비',
    goal: '자료가 4개라 두 번에 나눠 보냅니다. 첫 메시지에 기준값까지 올려 두면 두 번째 메시지에서 다시 올리지 않아도 됩니다.',
    files: [
      { label: '연수2_특근매식 운영 계획 및 지출 공문 예시.pdf', href: M + 'training2-overtime-meal-travel-examples.pdf', download: '연수2_특근매식 운영 계획 및 지출 공문 예시.pdf' },
      { label: '연수2 - 기준값.xlsx', href: M + 'training2-2-criteria.xlsx', download: '연수2 특근매식·출장여비 실습자료 - 기준값.xlsx' },
      { label: '연수2 - 특근매식.xlsx', href: M + 'training2-3-overtime-meals.xlsx', download: '연수2 특근매식·출장여비 실습자료 - 특근매식.xlsx' },
      { label: '연수2 - 출장여비.xlsx', href: M + 'training2-4-travel-expenses.xlsx', download: '연수2 특근매식·출장여비 실습자료 - 출장여비.xlsx' },
      { label: '(읽기용) 연수2 - 안내.xlsx', href: M + 'training2-1-guide.xlsx', download: '연수2 특근매식·출장여비 실습자료 - 안내.xlsx' }
    ],
    prompts: [
      { id: 't2_meal', attach: ['기준값.xlsx', '특근매식.xlsx', '공문 예시.pdf'] },
      { id: 't2_fill', attach: [] },
      { id: 't2_travel', attach: ['출장여비.xlsx'] }
    ],
    checks: ['1인당 한도 초과 건 수가 엑셀 수식 결과와 같은지', '출장 4시간 기준·공용차량 감액이 맞게 적용됐는지']
  },
  {
    part: '1부 함께 하기 (행정실·교사)', color: 'red',
    title: '실습 ③ 기준과 대조 — 업무추진비·클린재정',
    goal: '자료 5개를 3개 + 2개로 나눕니다. 첫 메시지는 "지침·기준·카드내역", 두 번째는 "추출내역·점검표"입니다.',
    files: [
      { label: '연수3_업무추진비 유의사항 및 클린재정 자체점검 공문 예시.pdf', href: M + 'training3-clean-finance-forms.pdf', download: '연수3_업무추진비 유의사항 및 클린재정 자체점검 공문 예시.pdf' },
      { label: '연수3 - 점검 기준.xlsx', href: M + 'training3-2-check-criteria.xlsx', download: '연수3 업무추진비·클린재정 점검 실습자료 - 점검 기준.xlsx' },
      { label: '연수3 - 업무추진비 카드내역.xlsx', href: M + 'training3-3-card-records.xlsx', download: '연수3 업무추진비·클린재정 점검 실습자료 - 업무추진비 카드내역.xlsx' },
      { label: '연수3 - 클린재정 추출내역.xlsx', href: M + 'training3-4-clean-finance-extract.xlsx', download: '연수3 업무추진비·클린재정 점검 실습자료 - 클린재정 추출내역.xlsx' },
      { label: '연수3 - 자체점검표(작성용).xlsx', href: M + 'training3-5-self-check-form.xlsx', download: '연수3 업무추진비·클린재정 점검 실습자료 - 자체점검표(작성용).xlsx' },
      { label: '(읽기용) 연수3 - 안내.xlsx', href: M + 'training3-1-guide.xlsx', download: '연수3 업무추진비·클린재정 점검 실습자료 - 안내.xlsx' }
    ],
    prompts: [
      { id: 't3_card', attach: ['공문 예시.pdf', '점검 기준.xlsx', '카드내역.xlsx'] },
      { id: 't3_clean', attach: ['클린재정 추출내역.xlsx', '자체점검표.xlsx'] },
      { id: 't3_report', attach: [] }
    ],
    checks: ['카드 사용일의 요일을 AI가 코드로 확인했는지', '근거 조항이 공문 예시에 실제로 있는 문장인지']
  },

  /* ───────── 2부 수업과 평가 ───────── */
  {
    part: '2부 수업과 평가 (교사)', color: 'green',
    title: '채점·피드백 보조 — 기준 1개 + 학생 2명씩',
    goal: '채점 기준표 1개 + 탐구계획서 2편 = 3개. 다음 2명은 기준표 없이 2편만 올립니다.',
    files: [
      { label: '수행평가 채점 기준(가상).pdf', href: M + 'teacher-rubric.pdf', download: '수행평가 채점 기준(가상).pdf' },
      { label: '학생 제출물 4명(가상).zip — 압축을 풀고 탐구계획서만 사용', href: M + 'teacher-student-work.zip', download: '학생 제출물 4명(가상).zip' }
    ],
    prompts: [
      { id: 'grade_rubric', attach: ['채점 기준.pdf', '탐구계획서_김서연.docx', '탐구계획서_이준혁.docx'] },
      { id: 'grade_next', attach: ['탐구계획서_박지우.docx', '탐구계획서_최민준.docx'] }
    ],
    checks: ['인용한 문장이 실제 제출물에 있는지 두세 개만 찾아보기', '점수는 제안일 뿐 — 최종 점수는 교사가'],
    swap: '매번 같은 루브릭을 쓴다면 Agent Builder의 「제출물 피드백 비서」에 루브릭을 넣어 두고 학생 파일 3개를 한 번에 봅니다.'
  },
  {
    part: '2부 수업과 평가 (교사)', color: 'green',
    title: '상담 녹음 → 누가기록',
    goal: '상담 STT에서 기록에 남길 사실만 골라 500바이트 누가기록을 받습니다. 한 번에 학생 1명씩.',
    files: [
      { label: '상담 STT 4명(가상).zip — 한글(hwpx) 파일', href: M + 'teacher-counseling-stt.zip', download: '상담 STT 4명(가상).zip' },
      { label: '기초조사(가상).xlsx — 행동특성 쓸 때 함께', href: M + 'teacher-basic-survey.xlsx', download: '기초조사(가상).xlsx' },
      { label: '나이스 바이트 계산기', href: 'tools/neis-byte.html' }
    ],
    prompts: [{ id: 'counsel_record', attach: ['상담 내용(PDF로 저장).pdf'] }],
    warn: '<b>hwpx는 바로 못 읽을 수 있습니다.</b> 한글에서 [다른 이름으로 저장] → PDF 또는 docx로 바꿔 올리거나, 내용을 복사해 본문에 붙여 넣으세요.',
    checks: ['AI가 센 바이트를 계산기로 한 번 더 확인', '가정사·건강 같은 민감한 내용이 빠졌는지']
  },
  {
    part: '2부 수업과 평가 (교사)', color: 'green',
    title: '서·논술형 문항 → 채점 포인트 → 루브릭',
    goal: '교과서 PDF 1개로 문항 초안을 받고, 같은 대화에서 루브릭까지 이어서 Word로 받습니다.',
    files: [{ label: '교과서 PDF (해당 단원만 잘라서)' }],
    prompts: [
      { id: 'essay_items', attach: ['교과서 단원.pdf'] },
      { id: 'essay_rubric', attach: [] }
    ],
    checks: ['교과서 전체보다 해당 단원만 잘라 올리면 근거를 더 잘 찾음', '쪽수 근거가 실제 쪽과 맞는지']
  },
  {
    part: '2부 수업과 평가 (교사)', color: 'green',
    title: '생기부·세특 초안과 바이트',
    goal: '관찰 메모 + 기재요령 = 파일 2개로 초안을 받고, 바이트는 계산기로 재서 숫자로 줄이게 합니다.',
    files: [
      { label: '생기부 기재요령 요약.md', href: M + 'teacher-record-guidelines.md', download: '생기부 기재요령 요약.md' },
      { label: '발표 스크립트 STT(가상).xlsx — 관찰 메모 대신', href: M + 'teacher-presentation-stt.xlsx', download: '발표 스크립트 STT(가상).xlsx' },
      { label: '나이스 바이트 계산기', href: 'tools/neis-byte.html' }
    ],
    prompts: [
      { id: 'record_draft', attach: ['발표 스크립트.xlsx', '기재요령 요약.md'] },
      { id: 'record_count', attach: [] },
      { id: 'record_trim', attach: [] }
    ],
    checks: ['.md 파일이 안 올라가면 내용을 복사해 붙여 넣거나 .txt로 이름 바꾸기', '메모에 없는 활동이 들어가지 않았는지']
  },
  {
    part: '2부 수업과 평가 (교사)', color: 'green',
    title: '제각각인 학생 명단 정리',
    goal: '가상 명단으로만 정리해 봅니다. 연락처가 든 실제 명단은 올리지 않고 엑셀 수식을 받습니다.',
    files: [{ label: '학생 명단 정제 전(가상).xlsx', href: M + 'teacher-messy-roster.xlsx', download: '학생 명단 정제 전(가상).xlsx' }],
    prompts: [
      { id: 'roster_clean', attach: ['명단(가상).xlsx'] },
      { id: 'roster_formula', attach: [] }
    ],
    checks: ['받은 수식을 가상 명단에 먼저 넣어 결과 확인', '실제 명단은 내 엑셀에서 수식으로만']
  },
  {
    part: '2부 수업과 평가 (교사)', color: 'green',
    title: '물품 구입 품의 — 품목내역과 수문',
    goal: '상품 화면이 5장이라 3장 + 2장으로 나눕니다. 금액은 코드로 계산하게 합니다.',
    files: [{ label: '물품 구입 자료.zip — 상품 화면 5장, 품목내역 양식, 수문 예시', href: M + 'teacher-purchase-materials.zip', download: '물품 구입 자료.zip' }],
    prompts: [
      { id: 'pumui_items', attach: ['이미지 1.png', '이미지 2.png', '이미지 3.png'] },
      { id: 'pumui_sumun', attach: ['품의 수문_예시(PDF로 저장).pdf'] }
    ],
    checks: ['이미지 4·5는 "같은 표에 이어서 써 줘"로 두 번째 메시지에', '한글 금액과 숫자 금액이 맞는지']
  },

  /* ───────── 행정실 개인 연습 ───────── */
  {
    part: '행정실 개인 연습 (연수 뒤 과제)', color: 'yellow',
    title: '글쓰기 업무',
    goal: '회의록·안내문·민원 답변을 초안으로 받아 봅니다. 연습 글은 안내서(docx)의 상자를 복사해 본문에 붙입니다(파일 0개).',
    files: [{ label: '행정실 연수 실습 안내서.docx', href: M + 'sengpt-admin-practice-guide.docx', download: '행정실 연수 실습 안내서.docx' }],
    prompts: [
      { id: 'x_minutes', attach: [] },
      { id: 'x_notice', attach: [] },
      { id: 'x_rewrite', attach: [] }
    ]
  },
  {
    part: '행정실 개인 연습 (연수 뒤 과제)', color: 'yellow',
    title: '엑셀 대조 업무',
    goal: '실습자료 엑셀을 업무별로 1~2개씩 올려 질문합니다.',
    files: [
      { label: '실습자료 - 물품대장.xlsx', href: M + 'sengpt-data-2-asset-ledger.xlsx', download: '행정실 실습자료 - 물품대장.xlsx' },
      { label: '실습자료 - 재물조사결과.xlsx', href: M + 'sengpt-data-3-asset-survey.xlsx', download: '행정실 실습자료 - 재물조사결과.xlsx' },
      { label: '실습자료 - 비공개문서 목록.xlsx', href: M + 'sengpt-data-6-private-documents.xlsx', download: '행정실 실습자료 - 비공개문서 목록.xlsx' },
      { label: '실습자료 - 연간업무 달력.xlsx', href: M + 'sengpt-data-7-annual-calendar.xlsx', download: '행정실 실습자료 - 연간업무 달력.xlsx' },
      { label: '실습자료 - 업무추진비 카드내역.xlsx', href: M + 'sengpt-data-4-card-records.xlsx', download: '행정실 실습자료 - 업무추진비 카드내역.xlsx' },
      { label: '실습자료 - 특근매식.xlsx', href: M + 'sengpt-data-5-overtime-meals.xlsx', download: '행정실 실습자료 - 특근매식.xlsx' }
    ],
    prompts: [
      { id: 'x_inventory', attach: ['물품대장.xlsx', '재물조사결과.xlsx'] },
      { id: 'x_disclosure', attach: ['비공개문서 목록.xlsx'] },
      { id: 'x_handover', attach: ['연간업무 달력.xlsx'] }
    ]
  }
];
