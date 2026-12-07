import type { Award, Contact, Education, Profile } from './profile.types';

export const contacts: Contact[] = [
  { kind: 'email', value: 'wnstjr401@gmail.com', href: 'mailto:wnstjr401@gmail.com' },
  { kind: 'github', value: 'github.com/chajunseok', href: 'https://github.com/chajunseok' },
  { kind: 'phone', value: '010-6649-5142', href: 'tel:010-6649-5142' },
];

export const profile: Profile = {
  name: '차준석',
  birthDate: '1998.04.01',
  tags: ['Frontend-Developer', 'React.js', 'Vue.js'],
  description: `프론트엔드에서 출발해 지금은 백엔드까지 함께 맡는, 풀스택에 가까운 웹 개발자 차준석입니다.
디리아에서 금융 IT 솔루션의 관리 콘솔과 모니터링 대시보드를 React·TypeScript로 만들고, 맡은 화면의 API는 Spring Boot로 직접 구현합니다.
요청받은 화면만 만들기보다 운영자가 실제로 불편해하는 지점을 먼저 찾아 시안으로 제안하는 편입니다.
계층 규칙은 린트로, 공용 코드는 회귀 테스트로 지켜 여러 명이 함께 작업해도 구조가 흐트러지지 않게 합니다.`,
};

export const educations: Education[] = [
  { school: '한국항공대학교', department: '전자정보공학부 신호처리전공', period: '2017.03 ~ 2023.02' },
  { school: '한국항공대학교', department: '미디어통신 연구실 학부연구생', period: '2022.11 ~ 2023.01' },
  { school: '삼성 청년 SW 아카데미', department: '10기 수료', period: '2023.07 ~ 2024.06' },
  { school: '스타트업 베딩홈', department: '웹사이트 제작 외주', period: '2024.07 ~ 2025.02' },
  {
    school: '디리아',
    department: '솔루션사업부 웹 개발 (프론트엔드 · 백엔드) · 금융 IT 솔루션',
    period: '2025.06 ~ 현재',
    highlights: [
      '카드사 운영 콘솔 3종(관리 콘솔·모니터링·전문 관리) UI 전면 개편을 먼저 제안해 수행, ISO 8583 전문 기능 개발',
      '관리 콘솔 차세대 버전 신규 개발: 담당 화면 28개를 기한보다 2주 일찍 완료',
      '보험사 웹 POC 4건과 금융권 고객사 기술지원, 사내 CI/CD 구축과 AI 코딩 스킬 공유',
    ],
  },
];

export const awards: Award[] = [
  {
    title: '삼성 청년 SW 아카데미 최종 프로젝트 대상',
    organization: '삼성전자주식회사',
    date: '2024.06',
    subtitle: '(전국 168개팀 중 1위)',
  },
  {
    title: '삼성 청년 SW 아카데미 프로젝트 우수상',
    organization: '삼성전자주식회사',
    date: '2024.02',
    subtitle: '(22개팀 중 3위)',
  },
  {
    title: '삼성 청년 SW 아카데미 프로젝트 최우수상',
    organization: '삼성전자주식회사',
    date: '2023.12',
    subtitle: '(20개팀 중 1위)',
  },
];
