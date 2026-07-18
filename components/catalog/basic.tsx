import React from 'react';
import { ComponentCategory, UIComponentDefinition } from '../../types';
import { Icons } from '../Icons';

export const basicComponents: UIComponentDefinition[] = [
  {
    id: 'primary-button',
    name: '기본 버튼 (Primary)',
    description: '주요 행동을 유도하는 브랜드 색상 버튼입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 transition-all shadow-sm">
        프로젝트 생성
      </button>
    ),
    codeSnippet: `<button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 transition-all shadow-sm">
  프로젝트 생성
</button>`
  },
  {
    id: 'secondary-button',
    name: '보조 버튼 (Secondary)',
    description: '취소나 덜 중요한 작업에 사용되는 아웃라인 버튼입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <button className="px-4 py-2 bg-white text-slate-700 text-sm font-medium rounded-lg border border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 transition-all shadow-sm">
        취소
      </button>
    ),
    codeSnippet: `<button className="px-4 py-2 bg-white text-slate-700 text-sm font-medium rounded-lg border border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 transition-all shadow-sm">
  취소
</button>`
  },
  {
    id: 'destructive-button',
    name: '삭제 버튼 (Destructive)',
    description: '데이터 삭제 등 위험한 작업을 수행할 때 사용하는 버튼입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <button className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 transition-all shadow-sm">
        계정 삭제
      </button>
    ),
    codeSnippet: `<button className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 transition-all shadow-sm">
  계정 삭제
</button>`
  },
  {
    id: 'ghost-button',
    name: '고스트 버튼 (Ghost)',
    description: '배경이 없는 버튼으로, 보조적인 액션에 사용됩니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <button className="px-4 py-2 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-100 transition-colors">
        나중에 하기
      </button>
    ),
    codeSnippet: `<button className="px-4 py-2 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-100 transition-colors">
  나중에 하기
</button>`
  },
  {
    id: 'icon-button',
    name: '아이콘 버튼 (Icon Button)',
    description: '텍스트 없이 아이콘만 있는 버튼입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <button className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
        <Icons.Settings className="w-5 h-5" />
      </button>
    ),
    codeSnippet: `<button className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
  <svg className="w-5 h-5" ... />
</button>`
  },
  {
    id: 'text-input',
    name: '텍스트 입력 (Input)',
    description: '기본적인 텍스트 입력 필드입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <input 
        type="text" 
        placeholder="이름을 입력하세요" 
        className="w-full max-w-xs px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    ),
    codeSnippet: `<input 
  type="text" 
  placeholder="이름을 입력하세요" 
  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
/>`
  },
  {
    id: 'input-with-icon',
    name: '아이콘 입력 (Input w/ Icon)',
    description: '좌측 또는 우측에 아이콘이 포함된 입력 필드입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <div className="relative w-full max-w-xs">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icons.User className="h-4 w-4 text-slate-400" />
        </div>
        <input type="text" className="pl-10 w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" placeholder="사용자 이름" />
      </div>
    ),
    codeSnippet: `<div className="relative w-full">
  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    <svg className="h-4 w-4 text-slate-400" ... />
  </div>
  <input type="text" className="pl-10 w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" placeholder="사용자 이름" />
</div>`
  },
  {
    id: 'textarea',
    name: '텍스트 영역 (Textarea)',
    description: '여러 줄의 텍스트를 입력받는 영역입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <textarea rows={3} className="w-full max-w-xs px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none" placeholder="설명을 입력하세요..."></textarea>
    ),
    codeSnippet: `<textarea rows={3} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none" placeholder="설명을 입력하세요..."></textarea>`
  },
  {
    id: 'select-dropdown',
    name: '선택박스 (Select)',
    description: '옵션 목록 중 하나를 선택하는 드롭다운입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <select className="w-full max-w-xs px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-700">
        <option>대한민국</option>
        <option>미국</option>
        <option>일본</option>
      </select>
    ),
    codeSnippet: `<select className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-700">
  <option>대한민국</option>
  <option>미국</option>
  <option>일본</option>
</select>`
  },
  {
    id: 'checkbox',
    name: '체크박스 (Checkbox)',
    description: '다중 선택이 가능한 체크박스입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <div className="flex items-center">
        <input id="checkbox-1" type="checkbox" className="w-4 h-4 text-indigo-600 bg-white border-slate-300 rounded focus:ring-indigo-500 focus:ring-2" />
        <label htmlFor="checkbox-1" className="ml-2 text-sm font-medium text-slate-900">이용약관에 동의합니다</label>
      </div>
    ),
    codeSnippet: `<div className="flex items-center">
  <input id="checkbox-1" type="checkbox" className="w-4 h-4 text-indigo-600 bg-white border-slate-300 rounded focus:ring-indigo-500 focus:ring-2" />
  <label htmlFor="checkbox-1" className="ml-2 text-sm font-medium text-slate-900">이용약관에 동의합니다</label>
</div>`
  },
  {
    id: 'radio-group',
    name: '라디오 버튼 (Radio)',
    description: '단일 선택만 가능한 라디오 버튼 그룹입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <div className="flex gap-4">
        <div className="flex items-center">
          <input id="radio-1" type="radio" name="radio-group" className="w-4 h-4 text-indigo-600 bg-white border-slate-300 focus:ring-indigo-500" defaultChecked />
          <label htmlFor="radio-1" className="ml-2 text-sm font-medium text-slate-900">개인</label>
        </div>
        <div className="flex items-center">
          <input id="radio-2" type="radio" name="radio-group" className="w-4 h-4 text-indigo-600 bg-white border-slate-300 focus:ring-indigo-500" />
          <label htmlFor="radio-2" className="ml-2 text-sm font-medium text-slate-900">기업</label>
        </div>
      </div>
    ),
    codeSnippet: `<div className="flex gap-4">
  <div className="flex items-center">
    <input id="radio-1" type="radio" name="radio-group" className="w-4 h-4 text-indigo-600 bg-white border-slate-300 focus:ring-indigo-500" defaultChecked />
    <label htmlFor="radio-1" className="ml-2 text-sm font-medium text-slate-900">개인</label>
  </div>
  <div className="flex items-center">
    <input id="radio-2" type="radio" name="radio-group" className="w-4 h-4 text-indigo-600 bg-white border-slate-300 focus:ring-indigo-500" />
    <label htmlFor="radio-2" className="ml-2 text-sm font-medium text-slate-900">기업</label>
  </div>
</div>`
  },
  {
    id: 'toggle-switch',
    name: '토글 스위치 (Switch)',
    description: '설정을 켜고 끄는 스위치입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" defaultChecked />
        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
        <span className="ml-3 text-sm font-medium text-slate-700">알림 받기</span>
      </label>
    ),
    codeSnippet: `<label className="relative inline-flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" defaultChecked />
  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
</label>`
  },
  {
    id: 'password-input',
    name: '비밀번호 입력 (Password)',
    description: '비밀번호를 입력하고 숨김/표시를 토글할 수 있는 필드입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <div className="relative w-full max-w-xs">
        <input type="password" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" placeholder="비밀번호" defaultValue="password123" />
        <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
          <Icons.Eye className="h-4 w-4" />
        </button>
      </div>
    ),
    codeSnippet: `<div className="relative w-full">
  <input type="password" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" placeholder="비밀번호" />
  <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
    <svg className="h-4 w-4" ... />
  </button>
</div>`
  },
  {
    id: 'number-input',
    name: '숫자 입력 (Number)',
    description: '숫자를 증감할 수 있는 입력 필드입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <div className="relative flex items-center max-w-[8rem]">
        <button type="button" className="bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-s-lg p-3 h-11 focus:ring-slate-100 focus:ring-2 focus:outline-none">
            <Icons.ChevronDown className="w-3 h-3 text-slate-900" />
        </button>
        <input type="text" className="bg-slate-50 border-x-0 border-slate-300 h-11 text-center text-slate-900 text-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full py-2.5" defaultValue="1" required />
        <button type="button" className="bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-e-lg p-3 h-11 focus:ring-slate-100 focus:ring-2 focus:outline-none">
            <Icons.ChevronUp className="w-3 h-3 text-slate-900" />
        </button>
      </div>
    ),
    codeSnippet: `<div className="relative flex items-center max-w-[8rem]">
  <button type="button" className="bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-s-lg p-3 h-11 focus:ring-slate-100 focus:ring-2 focus:outline-none">
      <svg className="w-3 h-3 text-slate-900" ... />
  </button>
  <input type="text" className="bg-slate-50 border-x-0 border-slate-300 h-11 text-center text-slate-900 text-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full py-2.5" defaultValue="1" required />
  <button type="button" className="bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-e-lg p-3 h-11 focus:ring-slate-100 focus:ring-2 focus:outline-none">
      <svg className="w-3 h-3 text-slate-900" ... />
  </button>
</div>`
  }
,
  {
    id: 'link-button',
    name: '링크 버튼 (Link Button)',
    description: '텍스트 형태의 버튼입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium hover:underline focus:outline-none transition-colors">
        자세히 알아보기
      </button>
    ),
    codeSnippet: `<button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium hover:underline focus:outline-none transition-colors">
  자세히 알아보기
</button>`
  },
  {
    id: 'loading-button',
    name: '로딩 버튼 (Loading Button)',
    description: '작업 진행 중임을 나타내는 버튼입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <button disabled className="px-4 py-2 bg-indigo-400 text-white text-sm font-medium rounded-lg cursor-not-allowed flex items-center shadow-sm">
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        처리 중...
      </button>
    ),
    codeSnippet: `<button disabled className="px-4 py-2 bg-indigo-400 text-white text-sm font-medium rounded-lg cursor-not-allowed flex items-center shadow-sm">
  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" ...></svg>
  처리 중...
</button>`
  },
  {
    id: 'floating-label-input',
    name: '플로팅 라벨 (Floating Label)',
    description: '입력 시 라벨이 위로 올라가는 입력 필드입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <div className="relative w-full max-w-xs">
        <input type="text" id="floating_outlined" className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-transparent rounded-lg border border-slate-300 appearance-none focus:outline-none focus:ring-0 focus:border-indigo-600 peer" placeholder=" " />
        <label htmlFor="floating_outlined" className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-indigo-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">이메일 주소</label>
      </div>
    ),
    codeSnippet: `<div className="relative w-full">
  <input type="text" id="floating_outlined" className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-transparent rounded-lg border border-slate-300 appearance-none focus:outline-none focus:ring-0 focus:border-indigo-600 peer" placeholder=" " />
  <label htmlFor="floating_outlined" className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-indigo-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">이메일 주소</label>
</div>`
  },
  {
    id: 'pin-input',
    name: '핀 입력 (PIN Input)',
    description: '인증 코드 등을 입력하는 필드입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <div className="flex gap-2">
        {[1, 2, 3, 4].map((i) => (
          <input key={i} type="text" maxLength={1} className="w-10 h-12 text-center text-lg font-semibold bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" defaultValue={i === 1 ? '4' : ''} />
        ))}
      </div>
    ),
    codeSnippet: `<div className="flex gap-2">
  <input type="text" maxLength={1} className="w-10 h-12 text-center text-lg font-semibold bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
  {/* ... */}
</div>`
  },
  {
    id: 'gradient-button',
    name: '그라디언트 버튼 (Gradient)',
    description: '배경이 그라디언트인 버튼입니다.',
    category: ComponentCategory.BASIC,
    render: () => (
      <button className="px-4 py-2 text-white text-sm font-medium rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 shadow-sm transition-all">
        프리미엄 시작하기
      </button>
    ),
    codeSnippet: `<button className="px-4 py-2 text-white text-sm font-medium rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 shadow-sm transition-all">
  프리미엄 시작하기
</button>`
  }
];
