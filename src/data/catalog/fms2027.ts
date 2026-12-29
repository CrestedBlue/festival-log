import lineup2 from '../../assets/lineups/fms2027-2.webp'
import type { Festival } from '../schema'
import { FMS_2027_ID } from './ids'
import type { LineupImage } from './lineup'
import { noticeBlock } from './noticeArt'
import type { NoticeBlock } from './noticeBlock'
import { FMS } from './series/fms'
import { SELLERS, type TicketSeller } from './tickets'

/**
 * 2027 퍼스트 뮤직 스테이션 (FIRST MUSIC STATION, 2027-01-30/31, KINTEX second exhibition centre, Goyang).
 * Source: the NOL ticket page (nol.yanolja.com/ticket/products/26016908, its notice images and the 2nd line-up poster)
 * and the official Instagram (@firstmusicstation: 2nd line-up 2026-12-09, instagram.com/p/DgtZdWyBoTi; the artist post
 * of 2026-12-18, instagram.com/p/DhEpgKoxe2Z; the post of 2026-12-29, instagram.com/p/DhhmnawhzYz, moves the final
 * line-up and timetable to 1/7).
 * The venue and its map pins belong to the festival, not the year: see series/fms.ts.
 */
export { FMS_2027_ID }

export const FMS_2027_NOTICES: readonly string[] = ['최종 라인업·타임테이블 **1/7(목) 18:00** 공개']

export const FMS_2027_NOTICE_BLOCKS: readonly NoticeBlock[] = [
  noticeBlock('entry', '입장', [
    '**입장** 손목밴드 교환 → 물품검사 → 입장',
    '손목밴드 부스·게이트 오픈 시간 **추후 공지**',
    '**모바일 티켓**과 실물 **신분증** 지참 · 캡처본 **사용 불가**',
    '**대리수령 불가** · 2매 이상은 예매자와 동반인 함께 방문',
    '직계가족 계정 예매만 대리수령 가능 · **가족관계 증명** 지참',
    '손목밴드 **재발급 불가** · 착용 뒤 자유 입·퇴장',
    '손목밴드 착용 전 줄서기 **무효**',
    '양일권은 첫날 받은 손목밴드를 **이틀 착용**',
    '손목밴드 부스는 마지막 공연 종료 **30분 전**까지',
    '할인 티켓은 **증빙** 지참 · 없으면 **차액** 결제',
  ]),
  noticeBlock('booking', '예매', [
    '**예매** NOL 티켓 · 1일권 **115,000원** · 양일권 **165,000원**',
    '일자별 1인 **4매**까지 · **만 7세 이상**',
    '토요일·양일권 예매 마감 **1/29(금) 17:00**',
    '일요일권 예매 마감 **1/30(토) 11:00**',
    '관람일·예매자명 **변경 불가**',
    '매진 시 **현장 판매 없음** · 판매 여부는 인스타 공지',
  ]),
  noticeBlock('stage', '공연', [
    '**공연** 모든 스테이지 **스탠딩존**',
    '스탠딩존 안 **음식물 섭취 불가**',
    '휴식·식사 공간 별도 운영',
  ]),
  noticeBlock('lockers', '물품보관소', ['**물품보관소** 공연 당일 **유료** 운영', '운영 내용 **추후 공지**']),
  noticeBlock('directions', '오는 길', [
    '**오는 길** GTX-A **킨텍스역** 4·5번 출구 · 3호선 **대화역** 3번',
    '킨텍스 제2전시장 정류장 33-1·83·98·062',
    '킨텍스 정류장 55·89·1100·M7636·M7731',
    '제2전시장 지하주차장 · 하루 최대 **19,000원** · 할인 없음',
  ]),
  noticeBlock('lostfound', '분실물', ['**분실물** 접수는 **인포메이션 부스**']),
  noticeBlock('rules', '반입·금지', [
    '**반입·금지** 물은 텀블러·**500ml 이하 PET** 생수만 가능',
    '깃발·응원봉·슬로건 **반입 가능**',
    '외부 음식·주류, 병·캔·유리, 가스 스프레이 **반입 금지**',
    '장우산·날카로운 물건·비눗방울·화약류 **반입 금지**',
    '대형 머리띠·풍선·꽃다발·레이저·호루라기 **반입 금지**',
    '자전거·캐리어·카트 등 **바퀴 달린 물품** 반입 금지',
    '돗자리·텐트·의자·테이블 **반입 금지**',
    'DSLR·삼각대·드론 등 **전문 장비** 반입 금지',
    '안내견 외 **반려동물** 동반 불가',
    '전문장비 촬영·**생중계 금지** · 흡연은 **흡연구역**',
  ]),
  noticeBlock('medical', '의료부스', ['**의료부스** 사고·몸 이상 시 의료부스나 스태프에게 요청']),
  noticeBlock('access', '휠체어석', [
    '**휠체어석** 판매 여부에 따라 설치 · 경사로 있는 단 형태',
    '동반 **1인**까지 · 동시 수용 인원 제한',
    '설치 위치는 추후 **페스티벌 맵**에서 확인',
  ]),
]

export const FMS_2027_TICKETS: readonly TicketSeller[] = [SELLERS.nol(26016908)]

export const FMS_2027_LINEUP: readonly LineupImage[] = [
  {
    src: lineup2,
    label: '2차 라인업',
    alt:
      '2027 퍼스트 뮤직 스테이션 2차 라인업 포스터. 1월 30일(토): 공원, 극동아시아타이거즈, The Poles, 리도어, 산보, 정우, ' +
      'KARDI, 페퍼톤스, 하이파이유니콘. 1월 31일(일): 드래곤포니, 라쿠나, LUCY, 솔루션스, AxMxP, FT아일랜드, 엔플라잉, ' +
      '퓨처피어클럽. 2027년 1월 30일–31일, 킨텍스',
    width: 700,
    height: 875,
  },
]

export function createFms2027(): Festival {
  return {
    id: FMS_2027_ID,
    name: '2027 퍼스트 뮤직 스테이션 (FMS)',
    startDate: '2027-01-30',
    endDate: '2027-01-31',
    venue: FMS.venue,
    stages: [],
    performances: [],
    pins: FMS.pins(),
  }
}
