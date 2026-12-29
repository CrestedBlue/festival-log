/**
 * The app's own words, in Korean: the reference every other language has to match (`Messages` in ./index.ts).
 * Not here: the catalog (festival, stage and artist names, notices, pins), the admin page and developer errors.
 */
export const ko = {
  /** Sunday first, as Date.getUTCDay() counts. */
  weekdays: ['일', '월', '화', '수', '목', '금', '토'],
  datesTbd: '날짜 미정',
  within: (meters: number) => `${meters}m 이내`,

  tabs: { timetable: '타임테이블', map: '지도', info: '정보', manage: '관리' },
  nav: {
    label: '주요 화면',
    lockedUntilOut: '공식 발표가 나오면 열려요',
    lockedUntilAdded: '페스티벌을 추가하면 열려요',
    news: '새 소식',
  },

  common: { cancel: '취소', save: '저장', close: '닫기' },
  dismissNotice: '알림 닫기',

  crash: {
    updating: '새 버전을 불러오는 중이에요',
    updatingDetail: '앱이 업데이트돼서 다시 열고 있어요. 기록은 기기에 그대로 남아 있어요.',
    retrying: (count: number, limit: number) => `다시 시도하는 중 (${count}/${limit})`,
    notLoaded: '화면을 불러오지 못했어요',
    notLoadedDetail: '인터넷 연결을 확인하고 다시 열어 보세요. 기록은 기기에 그대로 남아 있어요.',
    broken: '문제가 생겼어요',
    brokenDetail: '기록은 기기에 그대로 남아 있어요. 다시 열어 보세요.',
    reopen: '다시 열기',
  },

  storage: {
    writeFailed: '저장 공간이 부족하거나 브라우저가 저장을 막았어요.',
    notPersistent: '이 브라우저에서는 기록이 저장되지 않아요.',
    unreadable: '저장된 기록을 읽지 못했어요. 원래 데이터를 지키려고 이번에는 저장하지 않고 실행해요.',
    corrupted: '저장된 기록을 읽지 못해서 따로 백업해 두고 새로 시작했어요.',
  },

  manage: {
    label: '페스티벌 목록',
    /** With the English word, for someone who cannot read this language. */
    language: '언어 (Language)',
    mine: '내 페스티벌',
    browse: '둘러보기',
    offline: '오프라인입니다',
    years: '연도',
    allYears: '전체',
    month: (month: number) => `${month}월`,
    yearMonth: (year: string, month: number) => `${year}년 ${month}월`,
    custom: '직접 만든 것',
    empty: '아직 추가한 페스티벌이 없어요.',
    remove: (name: string) => `'${name}' 목록에서 빼기`,
    removed: (name: string) => `'${name}'를 내 목록에서 뺐어요.`,
    undo: '되돌리기',
    addToMine: '내 페스티벌에 추가',
    add: (name: string) => `'${name}' 내 페스티벌에 추가`,
    added: '추가됨',
    addHint: '페스티벌을 추가하면 타임테이블·지도·정보가 열려요.',
    search: '페스티벌 찾기',
    searchPlaceholder: '이름·장소·아티스트로 찾기',
    noMatch: (query: string) => `'${query}'에 맞는 페스티벌이 없어요.`,
    noneInYear: '이 해에 등록된 페스티벌이 없어요.',
    /** The artists a search found in a line-up, and how many more. */
    playing: (artists: string, more: number) => `${artists}${more > 0 ? ` 외 ${more}팀` : ''} 출연`,
    /** Sets a search found beyond the ones listed. */
    moreSets: (count: number) => `외 ${count}개 공연`,
  },

  timetable: {
    lineup: '라인업',
    notOut: '타임테이블이 아직 공개되지 않았어요.',
    noSets: '이 날짜에 등록된 공연이 없어요.',
    days: '날짜',
    today: '오늘',
    now: (clock: string) => `현재 시각 ${clock}`,
    set: (artist: string, start: string, end: string, isFavorite: boolean) =>
      `${artist}, ${start}부터 ${end}까지${isFavorite ? ', 찜함' : ''}`,
  },

  share: {
    button: (day: string) => `${day} 타임테이블을 이미지로 공유`,
    tooltip: '이미지로 공유',
    title: (day: string) => `${day} 타임테이블 공유`,
    making: '이미지 만드는 중…',
    failed: '이미지를 만들지 못했어요. 잠시 뒤 다시 해 주세요.',
    imageAlt: (day: string) => `${day} 타임테이블 이미지`,
    send: '공유하기',
    save: '이미지 저장',
    sendFailed: '공유하지 못했어요. 이미지 저장으로 받아 주세요.',
    /** Drawn at the foot of the image. */
    favorites: (count: number) => `찜한 공연 ${count}개`,
  },

  map: {
    loading: '지도 불러오는 중…',
    credits: '지도 출처',
    locate: '내 위치 보기',
    locating: '위치 찾는 중…',
    offMap: (distance: string) => `지금 위치는 지도 밖이에요 · 행사장까지 ${distance}`,
    switchFloor: (floor: number, next: number) => `지금 ${floor}층 · 눌러서 ${next}층 보기`,
    route: '길찾기',
    closeSelection: '선택 닫기',
    pins: '핀 목록',
    noPins: '등록된 핀이 없어요.',
    noPinsYet: '+ 버튼을 눌러 스테이지, 화장실, 만날 장소를 표시해 두세요.',
    nearest: '가까운 곳',
    group: (name: string, count: number) => `${name} ${count}개`,
    /** A place whose exact spot is not known, after its name. */
    rough: ' (대략)',
    /** A station's exit; no number for all of them together. */
    exit: (station: string, number: string) => `${station} ${number && `${number}번 `}출구`,
    addPin: '핀 추가',
    aim: '지도를 움직여 가운데에 맞추기',
    dropHere: '여기에 꽂기',
    newPin: '새 핀',
    newPinTitle: '여기에 핀 꽂기',
    pinKind: '핀 종류',
    pinName: '이름 (비우면 종류 이름으로 저장)',
    pinNamePlaceholder: '예: 우리 돗자리, 2번 게이트',
    pinNotSaved: '핀을 저장하지 못했어요. 이름을 확인해 주세요.',
    deletePin: '삭제',
    confirmDeletePin: (name: string) => `'${name}' 핀을 지울까요?`,
  },
  /** The kinds a pin of one's own can have, and the name it gets when left without one. */
  pinKinds: { stage: '스테이지', food: '먹거리', toilet: '화장실', meet: '만남 장소', etc: '기타' },

  geo: {
    denied: '위치 권한이 꺼져 있어요. 브라우저/폰 설정에서 이 사이트의 위치 접근을 허용해 주세요.',
    unavailable: '지금은 위치를 찾을 수 없어요. 하늘이 보이는 곳에서 다시 시도해 보세요.',
    timeout: '위치를 찾는 데 시간이 너무 오래 걸려요. 잠시 후 다시 시도해 주세요.',
    insecure: '위치 기능은 HTTPS 주소에서만 쓸 수 있어요.',
  },

  info: {
    /** By the tabs still closed, in tab order. */
    closed: {
      timetable: '타임테이블은 올해 공식 발표가 나오면 열려요.',
      map: '지도는 올해 공식 발표가 나오면 열려요.',
      'timetable,map': '타임테이블과 지도는 올해 공식 발표가 나오면 열려요.',
    },
    venue: '공연장',
    findOnMap: '지도에서 찾기',
    naverMap: '네이버 지도',
    kakaoMap: '카카오맵',
    ticket: '티켓',
    ticketSellers: '공식 예매처',
    ticketField: '티켓 링크 (비우고 저장하면 지워져요)',
    ticketEmpty: '예매한 티켓 링크를 넣어 두세요',
    ticketEdit: '티켓 링크 수정',
    ticketInvalid: 'http:// 나 https:// 로 시작하는 주소를 넣어 주세요.',
    channels: '공식 채널',
    /** Keyed by the catalog's own source names. */
    channelNames: { 인스타: '인스타그램', 공홈: '공식 홈페이지' },
    notices: '안내',
    noNotices: '아직 등록된 안내가 없어요.',
  },

  tour: {
    skip: '건너뛰기',
    add: '추가',
    next: '다음',
    start: '시작',
    addTitle: '페스티벌 추가',
    addToMine: '내 페스티벌에 담기',
    changeDay: '날짜 바꾸기',
    favorite: '보고 싶은 공연 찜',
    shareDay: '하루 타임테이블 이미지 공유',
    lineupFirst: '라인업 · 타임테이블은 공개되면 열림',
    myLocation: '내 위치',
    addPin: '+ 로 원하는 곳에 핀 추가',
    pinList: '누르면 지도에서 찾기 · 카카오맵 길찾기',
    venue: '공연장 장소 화면 바로가기',
    ticket: '공식 예매처 · 예매 링크 URL 직접 저장',
    notices: '입장·반입·의료부스 안내',
  },
}
