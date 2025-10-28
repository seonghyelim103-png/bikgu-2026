
import React from 'react';
import type { Program, Zone, NavLink } from './types';

export const MusicIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"></path></svg>
);
export const FlameIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.657 7.343A8 8 0 0117.657 18.657z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.879 16.121A5 5 0 0012 11c0-2-1-4-2.121-5.121"></path></svg>
);
export const HeartIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
);
export const UtensilsIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3z"></path></svg>
);
export const SailboatIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z"></path><path d="M21 14 10 2 3 14h18Z"></path><path d="M10 2v12"></path></svg>
);
export const HandshakeIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"></path><path d="M13 17a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-5"></path><path d="m12 12 2-2-2-2"></path><path d="m12 12-2 2 2 2"></path></svg>
);


export const NAV_LINKS: NavLink[] = [
    { href: '#about', label: '축제소개' },
    { href: '#zones', label: '테마공간' },
    { href: '#programs', label: '주요행사' },
    { href: '#location', label: '오시는길' },
];

export const ZONES_DATA: Zone[] = [
    { name: '웰컴존', icon: <HandshakeIcon />, description: '축제의 시작을 알리는 환영의 공간', color: 'bg-blue-500' },
    { name: '뮤직존', icon: <MusicIcon />, description: '다양한 장르의 음악 공연이 펼쳐지는 메인 무대', color: 'bg-pink-500' },
    { name: '힙존', icon: <FlameIcon />, description: '젊음과 열정을 발산하는 트렌디한 공간', color: 'bg-orange-500' },
    { name: '힐링존', icon: <HeartIcon />, description: '금호강변에서 즐기는 여유와 휴식', color: 'bg-green-500' },
    { name: '푸드존', icon: <UtensilsIcon />, description: '축제의 즐거움을 더하는 다채로운 먹거리', color: 'bg-yellow-500' },
    { name: '레포츠존', icon: <SailboatIcon />, description: '강과 함께 즐기는 액티비티 체험', color: 'bg-teal-500' },
];

export const PROGRAMS_DATA: Program[] = [
    { category: '무대 프로그램 (뮤직존)', details: '개막식 & 콘서트 (소프라노 강혜정, 바리톤 고성현, 양지은 등), 금호강가요제, 북구 프린지 공연, 폐막 콘서트 (뮤지, 크라잉넛 등), EDM 파티' },
    { category: '체험/참여 프로그램', details: '금호강 플래시몹, 금호강 팔씨름대회, 금호강 사생대회, RC 요트 경연대회, 사격체험, 예술자전거 퍼레이드' },
    { category: '놀이/휴식 (힐링존 등)', details: '특화 놀이터 (편백나무, 모래, 몸짓), 강멍 놀이터 (강변도서관), 요트 승선 체험, AI 활용 북구 역사 사진전, 미션 RPG 게임' }
];

export const GALLERY_IMAGES: string[] = [
    "https://picsum.photos/id/1015/800/600",
    "https://picsum.photos/id/1043/800/600",
    "https://picsum.photos/id/1050/800/600",
    "https://picsum.photos/id/21/800/600",
    "https://picsum.photos/id/54/800/600",
    "https://picsum.photos/id/60/800/600",
];
