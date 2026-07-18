import React from 'react';
import { ComponentCategory, UIComponentDefinition } from '../../types';
import { Icons } from '../Icons';

export const dataComponents: UIComponentDefinition[] = [
  {
    id: 'avatar',
    name: '아바타 (Avatar)',
    description: '사용자 프로필 이미지입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="relative w-10 h-10 overflow-hidden bg-slate-100 rounded-full">
         <Icons.User className="absolute w-12 h-12 text-slate-400 -left-1" />
      </div>
    ),
    codeSnippet: `<div className="relative w-10 h-10 overflow-hidden bg-slate-100 rounded-full">
   <svg className="absolute w-12 h-12 text-slate-400 -left-1" ... />
</div>`
  },
  {
    id: 'avatar-group',
    name: '아바타 그룹 (Avatar Group)',
    description: '여러 사용자를 겹쳐서 표시합니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="flex -space-x-3 overflow-hidden">
        {[1, 2, 3].map(i => (
          <div key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-slate-200 flex items-center justify-center text-xs text-slate-500">U{i}</div>
        ))}
        <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-slate-800 flex items-center justify-center text-xs text-white font-medium">+9</div>
      </div>
    ),
    codeSnippet: `<div className="flex -space-x-3 overflow-hidden">
  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-slate-200"></div>
  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-slate-200"></div>
  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-slate-800 text-white flex items-center justify-center text-xs">+9</div>
</div>`
  },
  {
    id: 'card-simple',
    name: '기본 카드 (Card)',
    description: '정보를 담는 컨테이너입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="block max-w-sm p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
        <h5 className="mb-1 text-base font-bold text-slate-900">제목</h5>
        <p className="text-sm text-slate-600">간단한 카드 내용입니다.</p>
      </div>
    ),
    codeSnippet: `<div className="block max-w-sm p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
  <h5 className="mb-1 text-base font-bold text-slate-900">제목</h5>
  <p className="text-sm text-slate-600">간단한 카드 내용입니다.</p>
</div>`
  },
  {
    id: 'card-image',
    name: '이미지 카드 (Image Card)',
    description: '이미지가 포함된 카드입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="max-w-xs bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
        <div className="h-32 bg-slate-200 flex items-center justify-center text-slate-400">
           <Icons.Image className="w-10 h-10" />
        </div>
        <div className="p-4">
           <h5 className="mb-2 text-md font-bold text-slate-900">프로젝트 A</h5>
           <p className="mb-3 text-xs text-slate-700">이미지가 상단에 위치한 카드 형태입니다.</p>
           <button className="text-xs text-indigo-600 font-medium hover:underline">자세히 보기</button>
        </div>
      </div>
    ),
    codeSnippet: `<div className="max-w-xs bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
  <div className="h-32 bg-slate-200"></div>
  <div className="p-4">
     <h5 className="mb-2 text-md font-bold text-slate-900">프로젝트 A</h5>
     <button className="text-xs text-indigo-600 font-medium hover:underline">자세히 보기</button>
  </div>
</div>`
  },
  {
    id: 'list-group',
    name: '리스트 그룹 (List Group)',
    description: '간단한 아이템 목록입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <ul className="w-full max-w-xs text-sm font-medium text-slate-900 bg-white border border-slate-200 rounded-lg">
        <li className="w-full px-4 py-2 border-b border-slate-200 rounded-t-lg">설정</li>
        <li className="w-full px-4 py-2 border-b border-slate-200">메시지</li>
        <li className="w-full px-4 py-2 rounded-b-lg">다운로드</li>
      </ul>
    ),
    codeSnippet: `<ul className="w-full text-sm font-medium text-slate-900 bg-white border border-slate-200 rounded-lg">
  <li className="w-full px-4 py-2 border-b border-slate-200 rounded-t-lg">설정</li>
  <li className="w-full px-4 py-2 border-b border-slate-200">메시지</li>
  <li className="w-full px-4 py-2 rounded-b-lg">다운로드</li>
</ul>`
  },
  {
    id: 'description-list',
    name: '설명 목록 (Description List)',
    description: '키-값 쌍으로 정보를 표시합니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <dl className="max-w-xs text-slate-900 divide-y divide-slate-200">
          <div className="flex flex-col pb-2">
              <dt className="mb-1 text-slate-500 text-xs">이메일</dt>
              <dd className="text-sm font-semibold">name@example.com</dd>
          </div>
          <div className="flex flex-col pt-2 pb-2">
              <dt className="mb-1 text-slate-500 text-xs">직책</dt>
              <dd className="text-sm font-semibold">Frontend Developer</dd>
          </div>
      </dl>
    ),
    codeSnippet: `<dl className="max-w-xs text-slate-900 divide-y divide-slate-200">
  <div className="flex flex-col pb-3">
      <dt className="mb-1 text-slate-500 text-xs">이메일</dt>
      <dd className="text-sm font-semibold">name@example.com</dd>
  </div>
  {/* ... */}
</dl>`
  },
  {
    id: 'data-table',
    name: '데이터 테이블 (Table)',
    description: '행과 열로 데이터를 정리합니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="relative overflow-x-auto shadow-sm sm:rounded-lg border border-slate-200">
        <table className="w-full text-xs text-left text-slate-500">
          <thead className="text-xs text-slate-700 uppercase bg-slate-50">
            <tr>
              <th className="px-3 py-2">상품명</th>
              <th className="px-3 py-2">가격</th>
              <th className="px-3 py-2">재고</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white border-b hover:bg-slate-50">
              <td className="px-3 py-2 font-medium text-slate-900">맥북 프로</td>
              <td className="px-3 py-2">$1999</td>
              <td className="px-3 py-2">12</td>
            </tr>
            <tr className="bg-white hover:bg-slate-50">
              <td className="px-3 py-2 font-medium text-slate-900">아이폰</td>
              <td className="px-3 py-2">$999</td>
              <td className="px-3 py-2">45</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
    codeSnippet: `<table className="w-full text-sm text-left text-slate-500">
  <thead className="text-xs text-slate-700 uppercase bg-slate-50">
    <tr><th className="px-4 py-3">상품명</th>...</tr>
  </thead>
  <tbody>
    <tr className="bg-white border-b hover:bg-slate-50">
       <td className="px-4 py-3 font-medium text-slate-900">맥북 프로</td>
       ...
    </tr>
  </tbody>
</table>`
  },
  {
    id: 'statistic',
    name: '통계 (Statistic)',
    description: '주요 지표나 숫자를 강조하여 보여줍니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="bg-white p-4 border border-slate-200 rounded-lg max-w-[160px]">
         <div className="text-xs font-medium text-slate-500 uppercase">총 수익</div>
         <div className="mt-1 text-2xl font-bold text-slate-900">$45,231</div>
         <div className="mt-1 flex items-center text-xs text-green-600">
            <span>▲ 20%</span>
            <span className="text-slate-400 ml-1">지난달 대비</span>
         </div>
      </div>
    ),
    codeSnippet: `<div className="bg-white p-4 border border-slate-200 rounded-lg">
  <div className="text-xs font-medium text-slate-500 uppercase">총 수익</div>
  <div className="mt-1 text-2xl font-bold text-slate-900">$45,231</div>
  <div className="mt-1 flex items-center text-xs text-green-600">▲ 20%</div>
</div>`
  },
  {
    id: 'timeline',
    name: '타임라인 (Timeline)',
    description: '시간 순서대로 이벤트를 나열합니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <ol className="relative border-l border-slate-200 ml-2">                  
        <li className="mb-4 ml-4">
          <div className="absolute w-3 h-3 bg-slate-200 rounded-full mt-1.5 -left-1.5 border border-white"></div>
          <time className="mb-1 text-xs font-normal text-slate-400">2월 10일</time>
          <h3 className="text-sm font-semibold text-slate-900">v1.0.0 배포</h3>
        </li>
        <li className="ml-4">
          <div className="absolute w-3 h-3 bg-indigo-600 rounded-full mt-1.5 -left-1.5 border border-white"></div>
          <time className="mb-1 text-xs font-normal text-slate-400">지금</time>
          <h3 className="text-sm font-semibold text-slate-900">디자인 시스템 구축</h3>
        </li>
      </ol>
    ),
    codeSnippet: `<ol className="relative border-l border-slate-200 ml-2">                  
  <li className="mb-4 ml-4">
    <div className="absolute w-3 h-3 bg-slate-200 rounded-full mt-1.5 -left-1.5 border border-white"></div>
    <time className="mb-1 text-xs font-normal text-slate-400">날짜</time>
    <h3 className="text-sm font-semibold text-slate-900">제목</h3>
  </li>
</ol>`
  },
  {
    id: 'tree-view',
    name: '트리 뷰 (Tree View)',
    description: '폴더 구조 등 계층적 데이터를 표현합니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="w-full max-w-xs p-2 bg-white border border-slate-200 rounded-lg">
        <div className="flex items-center p-1 hover:bg-slate-50 rounded cursor-pointer text-sm">
           <Icons.ChevronDown className="w-3 h-3 text-slate-400 mr-1" />
           <Icons.Folder className="w-4 h-4 text-yellow-400 mr-2" />
           <span>src</span>
        </div>
        <div className="pl-5 flex items-center p-1 hover:bg-slate-50 rounded cursor-pointer text-sm">
           <Icons.Components className="w-4 h-4 text-indigo-500 mr-2" />
           <span className="text-slate-600">App.tsx</span>
        </div>
      </div>
    ),
    codeSnippet: `<div>
  <div className="flex items-center p-1 hover:bg-slate-50 rounded cursor-pointer text-sm">
      <svg className="w-3 h-3 text-slate-400 mr-1" ... />
      <svg className="w-4 h-4 text-yellow-400 mr-2" ... />
      <span>Folder</span>
  </div>
  <div className="pl-5 flex items-center p-1 hover:bg-slate-50 rounded cursor-pointer text-sm">
      <svg className="w-4 h-4 text-indigo-500 mr-2" ... />
      <span className="text-slate-600">File.tsx</span>
  </div>
</div>`
  },
  {
    id: 'code-block',
    name: '코드 블록 (Code Block)',
    description: '소스 코드를 표시하는 블록입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="w-full max-w-sm rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
        <div className="flex items-center justify-between px-4 py-2 bg-slate-800/50 border-b border-slate-800">
          <span className="text-xs font-medium text-slate-400">index.js</span>
          <button className="text-slate-400 hover:text-white transition-colors">
            <Icons.Copy className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 overflow-x-auto">
          <pre className="text-sm font-mono text-slate-300">
            <code>
<span className="text-pink-400">import</span> React <span className="text-pink-400">from</span> <span className="text-green-300">'react'</span>;{'\n'}
<span className="text-pink-400">const</span> App = () <span className="text-pink-400">=&gt;</span> {'{\n'}
  <span className="text-pink-400">return</span> &lt;<span className="text-indigo-400">div</span>&gt;Hello World&lt;/<span className="text-indigo-400">div</span>&gt;;{'\n'}
{'}'};
            </code>
          </pre>
        </div>
      </div>
    ),
    codeSnippet: `<div className="rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
  <div className="flex items-center justify-between px-4 py-2 bg-slate-800/50 border-b border-slate-800">
    <span className="text-xs font-medium text-slate-400">index.js</span>
    <button className="text-slate-400 hover:text-white transition-colors"><svg ... /></button>
  </div>
  <div className="p-4 overflow-x-auto">
    <pre className="text-sm font-mono text-slate-300">
      <code>...</code>
    </pre>
  </div>
</div>`
  }
,
  {
    id: 'pricing-table',
    name: '가격표 (Pricing Table)',
    description: '구독 플랜 등을 안내하는 가격표 카드입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="w-full max-w-xs p-4 bg-white border border-slate-200 rounded-2xl shadow-sm sm:p-6">
        <h5 className="mb-2 text-lg font-medium text-slate-500">Pro 플랜</h5>
        <div className="flex items-baseline text-slate-900">
          <span className="text-3xl font-extrabold tracking-tight">$49</span>
          <span className="ms-1 text-sm font-normal text-slate-500">/월</span>
        </div>
        <ul role="list" className="space-y-3 my-5 text-sm">
          <li className="flex items-center">
            <Icons.Check className="flex-shrink-0 w-4 h-4 text-indigo-600" />
            <span className="text-base font-normal leading-tight text-slate-500 ms-3">무제한 프로젝트</span>
          </li>
          <li className="flex items-center">
            <Icons.Check className="flex-shrink-0 w-4 h-4 text-indigo-600" />
            <span className="text-base font-normal leading-tight text-slate-500 ms-3">팀원 5명 초대</span>
          </li>
        </ul>
        <button type="button" className="text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:outline-none focus:ring-indigo-200 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex justify-center w-full text-center">선택하기</button>
      </div>
    ),
    codeSnippet: `<div className="w-full max-w-xs p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
  <h5 className="mb-2 text-lg font-medium text-slate-500">Pro 플랜</h5>
  <div className="flex items-baseline text-slate-900">
    <span className="text-3xl font-extrabold tracking-tight">$49</span>
    <span className="ms-1 text-sm font-normal text-slate-500">/월</span>
  </div>
  <ul role="list" className="space-y-3 my-5 text-sm">
    <li className="flex items-center">
      <svg className="flex-shrink-0 w-4 h-4 text-indigo-600" ... />
      <span className="text-base font-normal leading-tight text-slate-500 ms-3">무제한 프로젝트</span>
    </li>
  </ul>
  <button type="button" className="text-white bg-indigo-600 hover:bg-indigo-700 font-medium rounded-lg text-sm px-5 py-2.5 w-full">선택하기</button>
</div>`
  },
  {
    id: 'activity-feed',
    name: '활동 피드 (Activity Feed)',
    description: '사용자의 최근 활동 내역을 보여줍니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <ul className="max-w-xs divide-y divide-slate-200">
         <li className="py-3 sm:py-4">
            <div className="flex items-center space-x-3">
               <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">A</div>
               </div>
               <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">Alice님이 댓글을 남겼습니다.</p>
                  <p className="text-xs text-slate-500 truncate">"좋은 아이디어네요!"</p>
               </div>
               <div className="inline-flex items-center text-xs text-slate-400">
                  2시간 전
               </div>
            </div>
         </li>
         <li className="py-3 sm:py-4">
            <div className="flex items-center space-x-3">
               <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-xs">B</div>
               </div>
               <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">Bob님이 가입했습니다.</p>
               </div>
               <div className="inline-flex items-center text-xs text-slate-400">
                  5시간 전
               </div>
            </div>
         </li>
      </ul>
    ),
    codeSnippet: `<ul className="max-w-xs divide-y divide-slate-200">
   <li className="py-3">
      <div className="flex items-center space-x-3">
         <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">A</div>
         <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">Alice님이 댓글을 남겼습니다.</p>
         </div>
         <div className="text-xs text-slate-400">2시간 전</div>
      </div>
   </li>
</ul>`
  },
  {
    id: 'testimonial-card',
    name: '추천사 (Testimonial)',
    description: '고객의 리뷰나 추천사를 보여주는 카드입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="max-w-sm p-6 bg-white border border-slate-200 rounded-xl shadow-sm">
        <div className="flex items-center mb-4 text-yellow-400">
          {[1,2,3,4,5].map(i => <Icons.Star key={i} className="w-4 h-4 fill-current" />)}
        </div>
        <p className="mb-4 text-sm text-slate-600 italic">"이 UI 키트 덕분에 개발 속도가 3배는 빨라졌습니다. 정말 강력 추천합니다!"</p>
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-slate-200"></div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">김개발</h3>
            <p className="text-xs text-slate-500">프론트엔드 엔지니어</p>
          </div>
        </div>
      </div>
    ),
    codeSnippet: `<div className="max-w-sm p-6 bg-white border border-slate-200 rounded-xl shadow-sm">
  <div className="flex items-center mb-4 text-yellow-400">
    <svg className="w-4 h-4 fill-current" ... />
  </div>
  <p className="mb-4 text-sm text-slate-600 italic">"정말 강력 추천합니다!"</p>
  <div className="flex items-center space-x-3">
    <div className="w-8 h-8 rounded-full bg-slate-200"></div>
    <div>
      <h3 className="text-sm font-semibold text-slate-900">김개발</h3>
      <p className="text-xs text-slate-500">프론트엔드 엔지니어</p>
    </div>
  </div>
</div>`
  },
  {
    id: 'kanban-card',
    name: '칸반 카드 (Kanban Card)',
    description: '칸반 보드에 사용되는 작업 카드입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="w-full max-w-xs p-3 bg-white border border-slate-200 rounded-lg shadow-sm cursor-grab active:cursor-grabbing hover:border-indigo-300">
        <div className="flex justify-between items-start mb-2">
          <span className="bg-red-100 text-red-800 text-[10px] font-medium px-2 py-0.5 rounded">High Priority</span>
          <button className="text-slate-400 hover:text-slate-600"><Icons.MoreHorizontal className="w-4 h-4" /></button>
        </div>
        <h4 className="text-sm font-semibold text-slate-900 mb-1">결제 모듈 연동</h4>
        <p className="text-xs text-slate-500 mb-3 line-clamp-2">Stripe API를 연동하여 카드 결제 기능을 구현합니다.</p>
        <div className="flex justify-between items-center">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-600">A</div>
            <div className="w-6 h-6 rounded-full bg-green-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-green-600">B</div>
          </div>
          <div className="flex items-center text-slate-400 text-xs gap-1">
            <Icons.Check className="w-3 h-3" /> 2/5
          </div>
        </div>
      </div>
    ),
    codeSnippet: `<div className="w-full max-w-xs p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
  <div className="flex justify-between items-start mb-2">
    <span className="bg-red-100 text-red-800 text-[10px] font-medium px-2 py-0.5 rounded">High Priority</span>
  </div>
  <h4 className="text-sm font-semibold text-slate-900 mb-1">결제 모듈 연동</h4>
  <div className="flex justify-between items-center mt-3">
    <div className="flex -space-x-2">
      <div className="w-6 h-6 rounded-full bg-indigo-100 border-2 border-white"></div>
    </div>
  </div>
</div>`
  }
,
  {
    id: 'pie-chart-mock',
    name: '파이 차트 (Pie Chart Mock)',
    description: '파이 차트의 목업입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="flex flex-col items-center justify-center p-4 bg-white border border-slate-200 rounded-xl shadow-sm w-48">
        <div className="w-24 h-24 rounded-full border-[12px] border-indigo-500 border-r-slate-200 border-b-slate-200 transform -rotate-45 mb-4"></div>
        <div className="flex gap-3 text-xs">
          <div className="flex items-center gap-1"><span className="w-2 h-2 bg-indigo-500 rounded-full"></span> 활성</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 bg-slate-200 rounded-full"></span> 비활성</div>
        </div>
      </div>
    ),
    codeSnippet: `<div className="flex flex-col items-center justify-center p-4 bg-white border border-slate-200 rounded-xl shadow-sm w-48">
  <div className="w-24 h-24 rounded-full border-[12px] border-indigo-500 border-r-slate-200 border-b-slate-200 transform -rotate-45 mb-4"></div>
  <div className="flex gap-3 text-xs">
    <div className="flex items-center gap-1"><span className="w-2 h-2 bg-indigo-500 rounded-full"></span> 활성</div>
    <div className="flex items-center gap-1"><span className="w-2 h-2 bg-slate-200 rounded-full"></span> 비활성</div>
  </div>
</div>`
  },
  {
    id: 'bar-chart-mock',
    name: '바 차트 (Bar Chart Mock)',
    description: '바 차트의 목업입니다.',
    category: ComponentCategory.DATA,
    render: () => (
      <div className="flex items-end gap-2 p-4 bg-white border border-slate-200 rounded-xl shadow-sm h-32 w-48">
        <div className="w-full bg-indigo-200 rounded-t-sm h-[40%] hover:bg-indigo-300 transition-colors"></div>
        <div className="w-full bg-indigo-500 rounded-t-sm h-[80%] hover:bg-indigo-600 transition-colors"></div>
        <div className="w-full bg-indigo-300 rounded-t-sm h-[60%] hover:bg-indigo-400 transition-colors"></div>
        <div className="w-full bg-indigo-100 rounded-t-sm h-[30%] hover:bg-indigo-200 transition-colors"></div>
        <div className="w-full bg-indigo-400 rounded-t-sm h-[90%] hover:bg-indigo-500 transition-colors"></div>
      </div>
    ),
    codeSnippet: `<div className="flex items-end gap-2 p-4 bg-white border border-slate-200 rounded-xl shadow-sm h-32 w-48">
  <div className="w-full bg-indigo-200 rounded-t-sm h-[40%]"></div>
  <div className="w-full bg-indigo-500 rounded-t-sm h-[80%]"></div>
  <div className="w-full bg-indigo-300 rounded-t-sm h-[60%]"></div>
  <div className="w-full bg-indigo-100 rounded-t-sm h-[30%]"></div>
  <div className="w-full bg-indigo-400 rounded-t-sm h-[90%]"></div>
</div>`
  }
];
