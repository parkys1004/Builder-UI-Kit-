import React from 'react';
import { ComponentCategory, UIComponentDefinition } from '../../types';
import { Icons } from '../Icons';

export const inputComponents: UIComponentDefinition[] = [
  {
    id: 'slider-range',
    name: '슬라이더 (Range)',
    description: '값의 범위를 선택하는 슬라이더입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="w-full max-w-xs">
        <label className="block text-xs font-medium text-slate-700 mb-2">볼륨</label>
        <input type="range" className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
      </div>
    ),
    codeSnippet: `<input type="range" className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />`
  },
  {
    id: 'search-bar',
    name: '검색 바 (Search)',
    description: '독립적인 검색 입력 컴포넌트입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="relative w-full max-w-sm">
        <input type="search" className="block w-full p-3 pl-10 text-sm text-slate-900 border border-slate-300 rounded-lg bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none" placeholder="검색..." required />
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Icons.Search className="w-4 h-4 text-slate-500" />
        </div>
        <button type="submit" className="text-white absolute right-2.5 bottom-1.5 bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-md text-xs px-3 py-1.5">검색</button>
      </div>
    ),
    codeSnippet: `<div className="relative w-full">
  <input type="search" className="block w-full p-3 pl-10 text-sm text-slate-900 border border-slate-300 rounded-lg bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500" placeholder="검색..." />
  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
    <svg className="w-4 h-4 text-slate-500" ... />
  </div>
  <button type="submit" className="text-white absolute right-2.5 bottom-1.5 bg-indigo-600 hover:bg-indigo-700 font-medium rounded-md text-xs px-3 py-1.5">검색</button>
</div>`
  },
  {
    id: 'date-picker-mock',
    name: '날짜 선택 (Date Picker)',
    description: '날짜를 선택하는 입력 필드입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="relative max-w-xs">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Icons.Calendar className="w-4 h-4 text-slate-500" />
        </div>
        <input type="text" className="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2.5" placeholder="YYYY-MM-DD" />
      </div>
    ),
    codeSnippet: `<div className="relative max-w-sm">
  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
    <svg className="w-4 h-4 text-slate-500" ... />
  </div>
  <input type="text" className="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2.5" placeholder="YYYY-MM-DD" />
</div>`
  },
  {
    id: 'file-upload',
    name: '파일 업로드 (File Upload)',
    description: '드래그 앤 드롭 영역이 포함된 파일 업로드 컴포넌트입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <label className="flex flex-col items-center justify-center w-full max-w-xs h-32 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <Icons.Cloud className="w-8 h-8 mb-3 text-slate-400" />
          <p className="mb-2 text-sm text-slate-500"><span className="font-semibold">클릭 업로드</span></p>
          <p className="text-xs text-slate-500">SVG, PNG, JPG</p>
        </div>
        <input type="file" className="hidden" />
      </label>
    ),
    codeSnippet: `<label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100">
  <div className="flex flex-col items-center justify-center pt-5 pb-6">
    <svg className="w-8 h-8 mb-3 text-slate-400" ... />
    <p className="mb-2 text-sm text-slate-500"><span className="font-semibold">클릭 업로드</span></p>
  </div>
  <input type="file" className="hidden" />
</label>`
  },
  {
    id: 'stepper',
    name: '단계 표시기 (Stepper)',
    description: '다단계 프로세스의 진행 상황을 보여줍니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <ol className="flex items-center w-full max-w-sm text-sm font-medium text-center text-slate-500">
        <li className="flex items-center text-indigo-600 after:content-[''] after:w-12 after:h-px after:bg-slate-200 after:mx-2">
            <span className="flex items-center">
                <span className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs mr-2">1</span>
                계정
            </span>
        </li>
        <li className="flex items-center text-slate-900">
            <span className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs mr-2">2</span>
            정보
        </li>
      </ol>
    ),
    codeSnippet: `<ol className="flex items-center w-full text-sm font-medium text-center text-slate-500">
  <li className="flex items-center text-indigo-600 after:content-[''] after:w-12 after:h-px after:bg-slate-200 after:mx-2">
     <span className="flex items-center">
         <span className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs mr-2">1</span>
         계정
     </span>
  </li>
  <li className="flex items-center text-slate-900">
      <span className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs mr-2">2</span>
      정보
  </li>
</ol>`
  },
  {
    id: 'chips',
    name: '태그/칩 (Chips)',
    description: '필터나 속성을 나타내는 삭제 가능한 태그입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="flex flex-wrap gap-2">
         <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
           Design
           <button className="ml-1 text-indigo-400 hover:text-indigo-600"><Icons.X className="w-3 h-3" /></button>
         </span>
         <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
           Active
           <button className="ml-1 text-green-400 hover:text-green-600"><Icons.X className="w-3 h-3" /></button>
         </span>
      </div>
    ),
    codeSnippet: `<span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
  Design
  <button className="ml-1 text-indigo-400 hover:text-indigo-600"><svg className="w-3 h-3" ... /></button>
</span>`
  },
  {
    id: 'rating-stars',
    name: '별점 (Rating)',
    description: '5점 만점의 별점 평가 컴포넌트입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="flex items-center">
        {[1, 2, 3, 4].map(i => <Icons.Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
        <Icons.Star className="w-5 h-5 text-slate-300" />
        <span className="ml-2 text-sm font-medium text-slate-600">4.0</span>
      </div>
    ),
    codeSnippet: `<div className="flex items-center">
  <svg className="w-5 h-5 text-yellow-400 fill-current" ... /> {/* Filled Star */}
  <svg className="w-5 h-5 text-slate-300" ... /> {/* Empty Star */}
  <span className="ml-2 text-sm font-medium text-slate-600">4.0</span>
</div>`
  },
  {
    id: 'color-picker',
    name: '색상 선택 (Color)',
    description: '색상을 선택할 수 있는 UI 요소입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-indigo-600 ring-2 ring-offset-2 ring-indigo-600 cursor-pointer"></div>
        <div className="w-8 h-8 rounded-full bg-rose-500 cursor-pointer hover:ring-2 hover:ring-offset-2 hover:ring-rose-500"></div>
        <div className="w-8 h-8 rounded-full bg-emerald-500 cursor-pointer hover:ring-2 hover:ring-offset-2 hover:ring-emerald-500"></div>
        <button className="w-8 h-8 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-400 hover:bg-slate-200">
          <Icons.Palette className="w-4 h-4" />
        </button>
      </div>
    ),
    codeSnippet: `<div className="flex items-center gap-2">
  <div className="w-8 h-8 rounded-full bg-indigo-600 ring-2 ring-offset-2 ring-indigo-600 cursor-pointer"></div>
  <div className="w-8 h-8 rounded-full bg-rose-500 cursor-pointer hover:ring-2 hover:ring-offset-2 hover:ring-rose-500"></div>
</div>`
  }
,
  {
    id: 'multi-select',
    name: '다중 선택 (Multi Select)',
    description: '여러 항목을 선택할 수 있는 드롭다운입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="w-full max-w-xs relative">
        <div className="flex items-center justify-between w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm cursor-pointer">
          <div className="flex gap-1">
            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">React</span>
            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">Vue</span>
          </div>
          <Icons.ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    ),
    codeSnippet: `<div className="flex items-center justify-between w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm cursor-pointer">
  <div className="flex gap-1">
    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">React</span>
    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">Vue</span>
  </div>
  <svg className="w-4 h-4 text-slate-400" ... />
</div>`
  },
  {
    id: 'time-picker',
    name: '시간 선택 (Time Picker)',
    description: '시간을 선택하는 입력 필드입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="relative max-w-[8rem]">
        <div className="absolute inset-y-0 end-0 top-0 flex items-center pe-3.5 pointer-events-none">
            <Icons.Calendar className="w-4 h-4 text-slate-500" />
        </div>
        <input type="time" className="bg-white border leading-none border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5" defaultValue="10:00" required />
      </div>
    ),
    codeSnippet: `<div className="relative max-w-[8rem]">
  <div className="absolute inset-y-0 end-0 top-0 flex items-center pe-3.5 pointer-events-none">
      <svg className="w-4 h-4 text-slate-500" ... />
  </div>
  <input type="time" className="bg-white border leading-none border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5" defaultValue="10:00" required />
</div>`
  },
  {
    id: 'rating-emoji',
    name: '이모지 평가 (Emoji Rating)',
    description: '이모지를 사용한 평가 컴포넌트입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="flex gap-2">
        <button className="text-2xl grayscale hover:grayscale-0 hover:scale-110 transition-all">😡</button>
        <button className="text-2xl grayscale hover:grayscale-0 hover:scale-110 transition-all">😕</button>
        <button className="text-2xl grayscale hover:grayscale-0 hover:scale-110 transition-all">😐</button>
        <button className="text-2xl grayscale hover:grayscale-0 hover:scale-110 transition-all">🙂</button>
        <button className="text-2xl hover:scale-110 transition-all">😍</button>
      </div>
    ),
    codeSnippet: `<div className="flex gap-2">
  <button className="text-2xl grayscale hover:grayscale-0 hover:scale-110 transition-all">😡</button>
  <button className="text-2xl hover:scale-110 transition-all">😍</button>
</div>`
  },
  {
    id: 'toggle-group',
    name: '토글 그룹 (Toggle Group)',
    description: '여러 옵션 중 하나를 선택하는 버튼 그룹입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="inline-flex rounded-md shadow-sm" role="group">
        <button type="button" className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 border border-slate-200 rounded-s-lg hover:bg-indigo-100 focus:z-10 focus:ring-2 focus:ring-indigo-500">
          일간
        </button>
        <button type="button" className="px-4 py-2 text-sm font-medium text-slate-900 bg-white border-t border-b border-slate-200 hover:bg-slate-100 hover:text-indigo-700 focus:z-10 focus:ring-2 focus:ring-indigo-500">
          주간
        </button>
        <button type="button" className="px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-200 rounded-e-lg hover:bg-slate-100 hover:text-indigo-700 focus:z-10 focus:ring-2 focus:ring-indigo-500">
          월간
        </button>
      </div>
    ),
    codeSnippet: `<div className="inline-flex rounded-md shadow-sm" role="group">
  <button type="button" className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 border border-slate-200 rounded-s-lg">일간</button>
  <button type="button" className="px-4 py-2 text-sm font-medium text-slate-900 bg-white border-t border-b border-slate-200">주간</button>
  <button type="button" className="px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-200 rounded-e-lg">월간</button>
</div>`
  }
,
  {
    id: 'range-slider',
    name: '범위 슬라이더 (Range Slider)',
    description: '최소/최대 범위를 선택하는 슬라이더입니다.',
    category: ComponentCategory.INPUT,
    render: () => (
      <div className="w-full max-w-xs">
        <div className="flex justify-between mb-1">
          <span className="text-xs font-medium text-slate-700">가격 범위</span>
          <span className="text-xs font-medium text-indigo-600">$10 - $500</span>
        </div>
        <div className="relative h-2 bg-slate-200 rounded-full mt-2">
          <div className="absolute h-2 bg-indigo-500 rounded-full" style={{ left: '10%', right: '50%' }}></div>
          <div className="absolute w-4 h-4 bg-white border-2 border-indigo-500 rounded-full -top-1 cursor-pointer" style={{ left: '10%' }}></div>
          <div className="absolute w-4 h-4 bg-white border-2 border-indigo-500 rounded-full -top-1 cursor-pointer" style={{ left: '50%' }}></div>
        </div>
      </div>
    ),
    codeSnippet: `<div className="w-full max-w-xs">
  <div className="flex justify-between mb-1">
    <span className="text-xs font-medium text-slate-700">가격 범위</span>
    <span className="text-xs font-medium text-indigo-600">$10 - $500</span>
  </div>
  <div className="relative h-2 bg-slate-200 rounded-full mt-2">
    <div className="absolute h-2 bg-indigo-500 rounded-full" style={{ left: '10%', right: '50%' }}></div>
    <div className="absolute w-4 h-4 bg-white border-2 border-indigo-500 rounded-full -top-1 cursor-pointer" style={{ left: '10%' }}></div>
    <div className="absolute w-4 h-4 bg-white border-2 border-indigo-500 rounded-full -top-1 cursor-pointer" style={{ left: '50%' }}></div>
  </div>
</div>`
  }
];
