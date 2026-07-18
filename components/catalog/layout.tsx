import React from 'react';
import { ComponentCategory, UIComponentDefinition } from '../../types';
import { Icons } from '../Icons';

export const layoutComponents: UIComponentDefinition[] = [
  {
    id: 'divider-horizontal',
    name: '구분선 (Horizontal)',
    description: '콘텐츠를 가로로 분리하는 선입니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <div className="w-full max-w-xs">
        <div className="relative flex py-5 items-center">
          <div className="flex-grow border-t border-slate-300"></div>
          <span className="flex-shrink-0 mx-4 text-slate-400 text-xs">Content</span>
          <div className="flex-grow border-t border-slate-300"></div>
        </div>
      </div>
    ),
    codeSnippet: `<div className="relative flex py-5 items-center">
  <div className="flex-grow border-t border-slate-300"></div>
  <span className="flex-shrink-0 mx-4 text-slate-400 text-xs">Content</span>
  <div className="flex-grow border-t border-slate-300"></div>
</div>`
  },
  {
    id: 'skeleton-loader',
    name: '스켈레톤 (Skeleton)',
    description: '로딩 상태를 표시하는 플레이스홀더입니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <div className="w-full max-w-xs animate-pulse space-y-3">
        <div className="h-2.5 bg-slate-200 rounded-full w-24"></div>
        <div className="h-20 bg-slate-200 rounded-lg w-full"></div>
      </div>
    ),
    codeSnippet: `<div className="animate-pulse space-y-3">
  <div className="h-2.5 bg-slate-200 rounded-full w-24"></div>
  <div className="h-20 bg-slate-200 rounded-lg w-full"></div>
</div>`
  },
  {
    id: 'breadcrumbs',
    name: '브레드크럼 (Breadcrumb)',
    description: '현재 페이지의 경로를 나타내는 네비게이션입니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <nav className="flex" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3 text-xs md:text-sm">
          <li className="inline-flex items-center text-slate-500 hover:text-slate-700 font-medium">홈</li>
          <li>
            <div className="flex items-center">
              <Icons.ChevronRight className="w-4 h-4 text-slate-400" />
              <span className="ml-1 text-slate-500 hover:text-slate-700 font-medium">프로젝트</span>
            </div>
          </li>
          <li>
            <div className="flex items-center">
              <Icons.ChevronRight className="w-4 h-4 text-slate-400" />
              <span className="ml-1 text-slate-800 font-medium">설정</span>
            </div>
          </li>
        </ol>
      </nav>
    ),
    codeSnippet: `<nav className="flex" aria-label="Breadcrumb">
  <ol className="inline-flex items-center space-x-1 text-sm">
    <li className="text-slate-500">홈</li>
    <li><svg className="w-4 h-4 text-slate-400" ... /></li>
    <li className="text-slate-800">설정</li>
  </ol>
</nav>`
  },
  {
    id: 'pagination',
    name: '페이지네이션 (Pagination)',
    description: '여러 페이지로 나뉜 콘텐츠를 탐색합니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <nav className="inline-flex items-center -space-x-px rounded-md shadow-sm isolate">
        <button className="relative inline-flex items-center rounded-l-md px-2 py-2 text-slate-400 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0">
          <span className="sr-only">Previous</span>
          <Icons.ChevronLeft className="h-4 w-4" />
        </button>
        <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0">1</button>
        <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-indigo-600 focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">2</button>
        <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0">3</button>
        <button className="relative inline-flex items-center rounded-r-md px-2 py-2 text-slate-400 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0">
          <span className="sr-only">Next</span>
          <Icons.ChevronRight className="h-4 w-4" />
        </button>
      </nav>
    ),
    codeSnippet: `<nav className="inline-flex items-center -space-x-px rounded-md shadow-sm isolate">
  <button className="rounded-l-md px-2 py-2 ring-1 ring-inset ring-slate-300 hover:bg-slate-50"><svg ... /></button>
  <button className="bg-indigo-600 text-white px-4 py-2 text-sm font-semibold">1</button>
  <button className="text-slate-900 ring-1 ring-slate-300 px-4 py-2 text-sm font-semibold">2</button>
  <button className="rounded-r-md px-2 py-2 ring-1 ring-inset ring-slate-300 hover:bg-slate-50"><svg ... /></button>
</nav>`
  },
  {
    id: 'tabs',
    name: '탭 (Tabs)',
    description: '콘텐츠를 섹션별로 나누어 보여줍니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <div className="w-full max-w-xs border-b border-slate-200">
        <ul className="flex flex-wrap -mb-px text-sm font-medium text-center text-slate-500">
          <li className="mr-2">
            <a href="#" className="inline-block p-4 text-indigo-600 border-b-2 border-indigo-600 active rounded-t-lg active">프로필</a>
          </li>
          <li className="mr-2">
            <a href="#" className="inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-slate-600 hover:border-slate-300">대시보드</a>
          </li>
          <li className="mr-2">
            <a href="#" className="inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-slate-600 hover:border-slate-300">설정</a>
          </li>
        </ul>
      </div>
    ),
    codeSnippet: `<div className="border-b border-slate-200">
  <ul className="flex flex-wrap -mb-px text-sm font-medium text-center text-slate-500">
    <li className="mr-2">
      <a href="#" className="inline-block p-4 text-indigo-600 border-b-2 border-indigo-600 rounded-t-lg">프로필</a>
    </li>
    <li className="mr-2">
      <a href="#" className="inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:border-slate-300">대시보드</a>
    </li>
  </ul>
</div>`
  },
  {
    id: 'accordion',
    name: '아코디언 (Accordion)',
    description: '내용을 접었다 펼칠 수 있는 목록입니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <div className="w-full max-w-xs border border-slate-200 rounded-lg">
        <button className="flex items-center justify-between w-full p-4 font-medium text-left text-slate-900 bg-slate-50 border-b border-slate-200 rounded-t-lg">
          <span>아코디언이란?</span>
          <Icons.ChevronDown className="w-4 h-4 shrink-0" />
        </button>
        <div className="p-4 bg-white text-sm text-slate-500">
          UI 컴포넌트의 일종으로...
        </div>
      </div>
    ),
    codeSnippet: `<div className="border border-slate-200 rounded-lg">
  <button className="flex items-center justify-between w-full p-4 bg-slate-50 border-b border-slate-200 rounded-t-lg">
    <span>Title</span>
    <svg className="w-4 h-4" ... />
  </button>
  <div className="p-4 bg-white text-sm text-slate-500">Content</div>
</div>`
  },
  {
    id: 'dropdown-menu',
    name: '드롭다운 메뉴 (Dropdown)',
    description: '클릭 시 하위 메뉴가 나타나는 컴포넌트입니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <div className="relative inline-block text-left">
        <button type="button" className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50">
          옵션
          <Icons.ChevronDown className="-mr-1 h-5 w-5 text-slate-400" />
        </button>
        <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1">
            <a href="#" className="text-slate-700 block px-4 py-2 text-sm hover:bg-slate-100 hover:text-slate-900">계정 설정</a>
            <a href="#" className="text-slate-700 block px-4 py-2 text-sm hover:bg-slate-100 hover:text-slate-900">지원</a>
            <a href="#" className="text-slate-700 block px-4 py-2 text-sm hover:bg-slate-100 hover:text-slate-900">라이선스</a>
            <form method="POST" action="#">
              <button type="submit" className="text-slate-700 block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 hover:text-slate-900">로그아웃</button>
            </form>
          </div>
        </div>
      </div>
    ),
    codeSnippet: `<div className="relative inline-block text-left">
  <button type="button" className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50">
    옵션
    <svg className="-mr-1 h-5 w-5 text-slate-400" ... />
  </button>
  <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
    <div className="py-1">
      <a href="#" className="text-slate-700 block px-4 py-2 text-sm hover:bg-slate-100 hover:text-slate-900">계정 설정</a>
      <a href="#" className="text-slate-700 block px-4 py-2 text-sm hover:bg-slate-100 hover:text-slate-900">지원</a>
    </div>
  </div>
</div>`
  }
,
  {
    id: 'sidebar-menu',
    name: '사이드바 메뉴 (Sidebar Menu)',
    description: '사이드바에 사용되는 네비게이션 메뉴입니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <ul className="w-48 space-y-1">
        <li>
          <a href="#" className="flex items-center p-2 text-slate-900 rounded-lg hover:bg-slate-100 group">
            <Icons.Box className="w-5 h-5 text-slate-500 transition duration-75 group-hover:text-slate-900" />
            <span className="ms-3 text-sm font-medium">대시보드</span>
          </a>
        </li>
        <li>
          <a href="#" className="flex items-center p-2 text-indigo-700 rounded-lg bg-indigo-50 group">
            <Icons.User className="w-5 h-5 text-indigo-600 transition duration-75" />
            <span className="flex-1 ms-3 text-sm font-medium whitespace-nowrap">사용자</span>
            <span className="inline-flex items-center justify-center px-2 ms-3 text-xs font-medium text-indigo-800 bg-indigo-100 rounded-full">3</span>
          </a>
        </li>
      </ul>
    ),
    codeSnippet: `<ul className="w-48 space-y-1">
  <li>
    <a href="#" className="flex items-center p-2 text-slate-900 rounded-lg hover:bg-slate-100 group">
      <svg className="w-5 h-5 text-slate-500" ... />
      <span className="ms-3 text-sm font-medium">대시보드</span>
    </a>
  </li>
</ul>`
  },
  {
    id: 'bottom-navigation',
    name: '하단 네비게이션 (Bottom Nav)',
    description: '모바일 화면 하단에 고정되는 네비게이션입니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <div className="w-full max-w-sm h-16 bg-white border border-slate-200 rounded-2xl flex justify-around items-center px-2 shadow-sm">
        <button className="flex flex-col items-center justify-center w-full h-full text-indigo-600">
          <Icons.Box className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">홈</span>
        </button>
        <button className="flex flex-col items-center justify-center w-full h-full text-slate-500 hover:text-slate-900">
          <Icons.Search className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">검색</span>
        </button>
        <button className="flex flex-col items-center justify-center w-full h-full text-slate-500 hover:text-slate-900">
          <Icons.User className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">프로필</span>
        </button>
      </div>
    ),
    codeSnippet: `<div className="w-full h-16 bg-white border border-slate-200 rounded-2xl flex justify-around items-center px-2">
  <button className="flex flex-col items-center justify-center text-indigo-600">
    <svg className="w-6 h-6 mb-1" ... />
    <span className="text-[10px] font-medium">홈</span>
  </button>
</div>`
  },
  {
    id: 'step-wizard',
    name: '세로형 스텝퍼 (Vertical Stepper)',
    description: '세로 방향으로 진행되는 단계 표시기입니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <ol className="relative text-slate-500 border-s border-slate-200">                  
        <li className="mb-6 ms-6">            
            <span className="absolute flex items-center justify-center w-6 h-6 bg-indigo-100 rounded-full -start-3 ring-4 ring-white">
                <Icons.Check className="w-3 h-3 text-indigo-600" />
            </span>
            <h3 className="font-medium leading-tight text-slate-900 text-sm">기본 정보</h3>
            <p className="text-xs text-slate-500 mt-1">이름과 이메일을 입력하세요.</p>
        </li>
        <li className="mb-6 ms-6">
            <span className="absolute flex items-center justify-center w-6 h-6 bg-indigo-600 rounded-full -start-3 ring-4 ring-white">
                <span className="text-white text-xs font-bold">2</span>
            </span>
            <h3 className="font-medium leading-tight text-indigo-600 text-sm">회사 정보</h3>
            <p className="text-xs text-slate-500 mt-1">소속 회사의 정보를 입력하세요.</p>
        </li>
        <li className="ms-6">
            <span className="absolute flex items-center justify-center w-6 h-6 bg-slate-100 rounded-full -start-3 ring-4 ring-white">
                <span className="text-slate-500 text-xs font-bold">3</span>
            </span>
            <h3 className="font-medium leading-tight text-slate-500 text-sm">완료</h3>
        </li>
      </ol>
    ),
    codeSnippet: `<ol className="relative text-slate-500 border-s border-slate-200">                  
  <li className="mb-6 ms-6">            
      <span className="absolute flex items-center justify-center w-6 h-6 bg-indigo-100 rounded-full -start-3 ring-4 ring-white">
          <svg className="w-3 h-3 text-indigo-600" ... />
      </span>
      <h3 className="font-medium text-slate-900 text-sm">기본 정보</h3>
  </li>
</ol>`
  }
,
  {
    id: 'accordion-group',
    name: '아코디언 그룹 (Accordion Group)',
    description: '여러 개의 아코디언이 모여있는 그룹입니다.',
    category: ComponentCategory.LAYOUT,
    render: () => (
      <div className="w-full max-w-sm border border-slate-200 rounded-lg divide-y divide-slate-200 bg-white">
        <div className="p-4">
          <button className="flex justify-between items-center w-full text-sm font-medium text-slate-900">
            <span>계정 설정</span>
            <Icons.ChevronDown className="w-4 h-4 text-slate-500" />
          </button>
        </div>
        <div className="p-4 bg-slate-50">
          <button className="flex justify-between items-center w-full text-sm font-medium text-indigo-600">
            <span>결제 정보</span>
            <Icons.ChevronUp className="w-4 h-4 text-indigo-600" />
          </button>
          <p className="mt-2 text-xs text-slate-500">결제 수단 및 청구서 수신 주소를 관리합니다.</p>
        </div>
        <div className="p-4">
          <button className="flex justify-between items-center w-full text-sm font-medium text-slate-900">
            <span>알림 설정</span>
            <Icons.ChevronDown className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>
    ),
    codeSnippet: `<div className="w-full max-w-sm border border-slate-200 rounded-lg divide-y divide-slate-200 bg-white">
  <div className="p-4">
    <button className="flex justify-between items-center w-full text-sm font-medium text-slate-900">
      <span>계정 설정</span>
      <svg className="w-4 h-4 text-slate-500" ... />
    </button>
  </div>
  <div className="p-4 bg-slate-50">
    <button className="flex justify-between items-center w-full text-sm font-medium text-indigo-600">
      <span>결제 정보</span>
      <svg className="w-4 h-4 text-indigo-600" ... />
    </button>
    <p className="mt-2 text-xs text-slate-500">결제 수단 및 청구서 수신 주소를 관리합니다.</p>
  </div>
</div>`
  }
];
