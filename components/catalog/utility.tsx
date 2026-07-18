import React from 'react';
import { ComponentCategory, UIComponentDefinition } from '../../types';
import { Icons } from '../Icons';

export const utilityComponents: UIComponentDefinition[] = [
  {
    id: 'badge',
    name: '뱃지 (Badge)',
    description: '상태나 수량을 표시합니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
      <div className="flex gap-2">
        <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded">New</span>
        <span className="bg-slate-100 text-slate-800 text-xs font-medium px-2.5 py-0.5 rounded">Beta</span>
        <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">99+</span>
      </div>
    ),
    codeSnippet: `<span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded">New</span>`
  },
  {
    id: 'status-dot',
    name: '상태 점 (Status Dot)',
    description: '온라인/오프라인 등의 상태를 나타내는 점입니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
      <div className="flex items-center gap-3">
         <div className="flex items-center gap-1">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-xs text-slate-600">Online</span>
         </div>
         <span className="h-2.5 w-2.5 rounded-full bg-slate-300"></span>
         <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span>
      </div>
    ),
    codeSnippet: `<span className="relative flex h-3 w-3">
  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
</span>`
  },
  {
    id: 'fab',
    name: '플로팅 버튼 (FAB)',
    description: '주요 동작을 위한 둥근 버튼입니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
       <button className="p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 hover:shadow-xl transition-all active:scale-95">
          <Icons.Menu className="w-6 h-6 rotate-90" />
       </button>
    ),
    codeSnippet: `<button className="p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all">
  <svg className="w-6 h-6" ... />
</button>`
  },
  {
    id: 'kbd',
    name: '단축키 (Keyboard)',
    description: '키보드 단축키를 표시합니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
       <span className="inline-flex items-center gap-1 text-xs text-slate-500">
          <kbd className="px-2 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded-lg">⌘</kbd>
          <span>+</span>
          <kbd className="px-2 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded-lg">K</kbd>
       </span>
    ),
    codeSnippet: `<kbd className="px-2 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded-lg">⌘</kbd>`
  },
  {
    id: 'separator-vertical',
    name: '수직 구분선 (Separator)',
    description: '아이템 사이를 수직으로 나눕니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
      <div className="flex items-center space-x-2 text-sm text-slate-500 h-5">
         <span>Blog</span>
         <div className="w-px h-full bg-slate-300"></div>
         <span>Docs</span>
         <div className="w-px h-full bg-slate-300"></div>
         <span>About</span>
      </div>
    ),
    codeSnippet: `<div className="w-px h-full bg-slate-300"></div>`
  },
  {
    id: 'tooltip',
    name: '툴팁 (Tooltip)',
    description: '요소에 마우스를 올렸을 때 나타나는 부가 설명입니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
      <div className="relative flex flex-col items-center group">
        <button type="button" className="text-slate-500 hover:text-slate-700">
          <Icons.Info className="w-5 h-5" />
        </button>
        <div className="absolute bottom-full mb-2 hidden flex-col items-center group-hover:flex">
          <span className="relative z-10 p-2 text-xs leading-none text-white whitespace-no-wrap bg-slate-900 rounded shadow-lg">
            자세한 정보입니다
          </span>
          <div className="w-3 h-3 -mt-2 rotate-45 bg-slate-900"></div>
        </div>
      </div>
    ),
    codeSnippet: `<div className="relative flex flex-col items-center group">
  <button type="button" className="text-slate-500 hover:text-slate-700">
    <svg className="w-5 h-5" ... />
  </button>
  <div className="absolute bottom-full mb-2 hidden flex-col items-center group-hover:flex">
    <span className="relative z-10 p-2 text-xs leading-none text-white whitespace-no-wrap bg-slate-900 rounded shadow-lg">
      자세한 정보입니다
    </span>
    <div className="w-3 h-3 -mt-2 rotate-45 bg-slate-900"></div>
  </div>
</div>`
  }
,
  {
    id: 'avatar-initials',
    name: '이니셜 아바타 (Initials Avatar)',
    description: '이름의 이니셜을 보여주는 아바타입니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
      <div className="flex gap-2">
        <div className="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-indigo-100 rounded-full">
          <span className="font-medium text-indigo-600">JD</span>
        </div>
        <div className="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-rose-100 rounded-full">
          <span className="font-medium text-rose-600">SK</span>
        </div>
      </div>
    ),
    codeSnippet: `<div className="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-indigo-100 rounded-full">
  <span className="font-medium text-indigo-600">JD</span>
</div>`
  },
  {
    id: 'ribbon',
    name: '리본 (Ribbon)',
    description: '카드 모서리에 붙는 강조용 리본입니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
      <div className="relative w-48 h-32 bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex items-center justify-center">
        <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
          <div className="absolute top-4 -right-8 w-32 bg-rose-500 text-white text-[10px] font-bold py-1 text-center transform rotate-45 shadow-sm">
            POPULAR
          </div>
        </div>
        <span className="text-slate-400 text-sm">카드 콘텐츠</span>
      </div>
    ),
    codeSnippet: `<div className="relative w-48 h-32 bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
  <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
    <div className="absolute top-4 -right-8 w-32 bg-rose-500 text-white text-[10px] font-bold py-1 text-center transform rotate-45 shadow-sm">
      POPULAR
    </div>
  </div>
</div>`
  },
  {
    id: 'divider-with-text',
    name: '텍스트 구분선 (Divider w/ Text)',
    description: '중앙에 텍스트가 있는 가로 구분선입니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
      <div className="w-full max-w-xs flex items-center">
        <div className="flex-grow h-px bg-slate-300"></div>
        <span className="flex-shrink-0 px-4 text-xs text-slate-500 font-medium uppercase tracking-wider">또는</span>
        <div className="flex-grow h-px bg-slate-300"></div>
      </div>
    ),
    codeSnippet: `<div className="w-full flex items-center">
  <div className="flex-grow h-px bg-slate-300"></div>
  <span className="flex-shrink-0 px-4 text-xs text-slate-500 font-medium uppercase tracking-wider">또는</span>
  <div className="flex-grow h-px bg-slate-300"></div>
</div>`
  }
,
  {
    id: 'status-indicator',
    name: '상태 표시기 (Status Indicator)',
    description: '텍스트와 함께 상태를 나타내는 표시기입니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
      <div className="flex flex-col gap-2">
        <span className="inline-flex items-center gap-1.5 py-1 px-2 rounded-md text-xs font-medium bg-green-50 text-green-700 border border-green-200">
          <span className="w-1.5 h-1.5 inline-block bg-green-500 rounded-full"></span>
          정상 작동 중
        </span>
        <span className="inline-flex items-center gap-1.5 py-1 px-2 rounded-md text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-200">
          <span className="w-1.5 h-1.5 inline-block bg-yellow-500 rounded-full"></span>
          점검 예정
        </span>
      </div>
    ),
    codeSnippet: `<span className="inline-flex items-center gap-1.5 py-1 px-2 rounded-md text-xs font-medium bg-green-50 text-green-700 border border-green-200">
  <span className="w-1.5 h-1.5 inline-block bg-green-500 rounded-full"></span>
  정상 작동 중
</span>`
  },
  {
    id: 'shortcut-key',
    name: '단축키 힌트 (Shortcut Hint)',
    description: '메뉴 등에서 단축키를 안내할 때 사용합니다.',
    category: ComponentCategory.UTILITY,
    render: () => (
      <div className="flex items-center justify-between w-48 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm hover:bg-slate-50 cursor-pointer">
        <span className="text-slate-700">검색 열기</span>
        <div className="flex items-center gap-1 text-xs text-slate-400 font-sans">
          <kbd className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">⌘</kbd>
          <kbd className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">K</kbd>
        </div>
      </div>
    ),
    codeSnippet: `<div className="flex items-center justify-between w-48 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm hover:bg-slate-50 cursor-pointer">
  <span className="text-slate-700">검색 열기</span>
  <div className="flex items-center gap-1 text-xs text-slate-400 font-sans">
    <kbd className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">⌘</kbd>
    <kbd className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">K</kbd>
  </div>
</div>`
  }
];
