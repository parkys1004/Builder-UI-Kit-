import React from 'react';
import { ComponentCategory, UIComponentDefinition } from '../../types';
import { Icons } from '../Icons';

export const feedbackComponents: UIComponentDefinition[] = [
  {
    id: 'alert-success',
    name: '성공 알림 (Success)',
    description: '작업이 성공했음을 알립니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="flex p-4 text-sm text-green-800 rounded-lg bg-green-50" role="alert">
        <Icons.Check className="flex-shrink-0 inline w-5 h-5 me-3" />
        <div>
          <span className="font-medium">저장되었습니다!</span> 설정이 업데이트되었습니다.
        </div>
      </div>
    ),
    codeSnippet: `<div className="flex p-4 text-sm text-green-800 rounded-lg bg-green-50" role="alert">
  <svg className="flex-shrink-0 inline w-5 h-5 me-3" ... />
  <div><span className="font-medium">저장되었습니다!</span> 설정이 업데이트되었습니다.</div>
</div>`
  },
  {
    id: 'alert-warning',
    name: '경고 알림 (Warning)',
    description: '주의가 필요한 사항을 알립니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="flex p-4 text-sm text-yellow-800 rounded-lg bg-yellow-50" role="alert">
        <Icons.AlertTriangle className="flex-shrink-0 inline w-5 h-5 me-3" />
        <div>
          <span className="font-medium">주의!</span> 이 작업은 되돌릴 수 없습니다.
        </div>
      </div>
    ),
    codeSnippet: `<div className="flex p-4 text-sm text-yellow-800 rounded-lg bg-yellow-50" role="alert">
  <svg className="flex-shrink-0 inline w-5 h-5 me-3" ... />
  <div><span className="font-medium">주의!</span> 이 작업은 되돌릴 수 없습니다.</div>
</div>`
  },
  {
    id: 'alert-error',
    name: '오류 알림 (Error)',
    description: '문제가 발생했음을 알립니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="flex p-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
        <Icons.AlertTriangle className="flex-shrink-0 inline w-5 h-5 me-3" />
        <div>
          <span className="font-medium">오류 발생!</span> 서버에 연결할 수 없습니다.
        </div>
      </div>
    ),
    codeSnippet: `<div className="flex p-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
  <svg className="flex-shrink-0 inline w-5 h-5 me-3" ... />
  <div><span className="font-medium">오류 발생!</span> 서버에 연결할 수 없습니다.</div>
</div>`
  },
  {
    id: 'toast',
    name: '토스트 (Toast)',
    description: '화면 구석에 나타나는 일시적인 알림입니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="flex items-center w-full max-w-xs p-4 text-slate-500 bg-white rounded-lg shadow border border-slate-100" role="alert">
          <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 text-green-500 bg-green-100 rounded-lg">
              <Icons.Check className="w-5 h-5" />
          </div>
          <div className="ml-3 text-sm font-normal">항목이 삭제되었습니다.</div>
          <button type="button" className="ml-auto -mx-1.5 -my-1.5 bg-white text-slate-400 hover:text-slate-900 rounded-lg focus:ring-2 focus:ring-slate-300 p-1.5 hover:bg-slate-100 inline-flex h-8 w-8">
              <span className="sr-only">Close</span>
              <Icons.X className="w-3 h-3" />
          </button>
      </div>
    ),
    codeSnippet: `<div className="flex items-center w-full max-w-xs p-4 text-slate-500 bg-white rounded-lg shadow border border-slate-100">
  <div className="inline-flex items-center justify-center w-8 h-8 text-green-500 bg-green-100 rounded-lg">
      <svg className="w-5 h-5" ... />
  </div>
  <div className="ml-3 text-sm font-normal">항목이 삭제되었습니다.</div>
  <button className="ml-auto text-slate-400 hover:text-slate-900 rounded-lg p-1.5"><svg className="w-3 h-3" ... /></button>
</div>`
  },
  {
    id: 'empty-state',
    name: '빈 상태 (Empty State)',
    description: '데이터가 없을 때 보여주는 화면입니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="text-center py-6">
         <div className="mx-auto w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mb-2">
            <Icons.Box className="w-5 h-5 text-slate-400" />
         </div>
         <h3 className="text-sm font-semibold text-slate-900">데이터 없음</h3>
         <p className="text-xs text-slate-500 mt-1 mb-3">표시할 항목이 없습니다.</p>
         <button className="text-xs text-indigo-600 font-medium hover:underline">새로 만들기</button>
      </div>
    ),
    codeSnippet: `<div className="text-center py-6">
  <div className="mx-auto w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mb-2"><svg ... /></div>
  <h3 className="text-sm font-semibold text-slate-900">데이터 없음</h3>
  <button className="text-xs text-indigo-600 font-medium hover:underline">새로 만들기</button>
</div>`
  },
  {
    id: 'modal-header',
    name: '모달 헤더 (Modal Header)',
    description: '모달 창의 상단 영역입니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="w-full max-w-xs bg-white rounded-t-lg border border-slate-200 border-b-0 shadow-sm">
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-900">사용자 초대</h3>
          <button className="text-slate-400 hover:text-slate-600">
            <Icons.X className="w-4 h-4" />
          </button>
        </div>
      </div>
    ),
    codeSnippet: `<div className="flex items-center justify-between p-4 border-b border-slate-200">
  <h3 className="text-sm font-semibold text-slate-900">사용자 초대</h3>
  <button className="text-slate-400 hover:text-slate-600"><svg ... /></button>
</div>`
  },
  {
    id: 'spinner',
    name: '스피너 (Spinner)',
    description: '로딩 중임을 나타내는 회전 애니메이션입니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="flex justify-center">
         <div role="status">
            <svg aria-hidden="true" className="w-6 h-6 text-slate-200 animate-spin fill-indigo-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
            </svg>
            <span className="sr-only">Loading...</span>
        </div>
      </div>
    ),
    codeSnippet: `<div role="status">
  <svg aria-hidden="true" className="w-6 h-6 text-slate-200 animate-spin fill-indigo-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="..." fill="currentColor"/>
      <path d="..." fill="currentFill"/>
  </svg>
  <span className="sr-only">Loading...</span>
</div>`
  },
  {
    id: 'progress-bar',
    name: '진행 바 (Progress)',
    description: '작업의 완료 정도를 바 형태로 표시합니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="w-full max-w-xs bg-slate-200 rounded-full h-2.5">
        <div className="bg-indigo-600 h-2.5 rounded-full w-[45%]"></div>
      </div>
    ),
    codeSnippet: `<div className="w-full bg-slate-200 rounded-full h-2.5">
  <div className="bg-indigo-600 h-2.5 rounded-full w-[45%]"></div>
</div>`
  },
  {
    id: 'progress-circle',
    name: '원형 진행률 (Progress Circle)',
    description: '작업의 완료 정도를 원형으로 표시합니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="relative w-16 h-16">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-slate-200" strokeWidth="4" />
          <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-indigo-600" strokeWidth="4" strokeDasharray="100" strokeDashoffset="35" strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-semibold text-slate-700">65%</span>
        </div>
      </div>
    ),
    codeSnippet: `<div className="relative w-16 h-16">
  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
    <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-slate-200" strokeWidth="4" />
    <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-indigo-600" strokeWidth="4" strokeDasharray="100" strokeDashoffset="35" strokeLinecap="round" />
  </svg>
  <div className="absolute inset-0 flex items-center justify-center">
    <span className="text-xs font-semibold text-slate-700">65%</span>
  </div>
</div>`
  }
,
  {
    id: 'skeleton-card',
    name: '스켈레톤 카드 (Skeleton Card)',
    description: '카드 형태의 로딩 플레이스홀더입니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="w-full max-w-xs p-4 border border-slate-200 rounded-lg shadow animate-pulse">
        <div className="flex items-center justify-center h-32 mb-4 bg-slate-200 rounded">
            <Icons.Image className="w-10 h-10 text-slate-300" />
        </div>
        <div className="h-2.5 bg-slate-200 rounded-full w-48 mb-4"></div>
        <div className="h-2 bg-slate-200 rounded-full mb-2.5"></div>
        <div className="h-2 bg-slate-200 rounded-full mb-2.5"></div>
        <div className="h-2 bg-slate-200 rounded-full w-32"></div>
      </div>
    ),
    codeSnippet: `<div className="w-full max-w-xs p-4 border border-slate-200 rounded-lg shadow animate-pulse">
  <div className="flex items-center justify-center h-32 mb-4 bg-slate-200 rounded">
      <svg className="w-10 h-10 text-slate-300" ... />
  </div>
  <div className="h-2.5 bg-slate-200 rounded-full w-48 mb-4"></div>
  <div className="h-2 bg-slate-200 rounded-full mb-2.5"></div>
</div>`
  },
  {
    id: 'global-banner',
    name: '글로벌 배너 (Global Banner)',
    description: '화면 상단에 고정되는 공지사항 배너입니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="w-full max-w-md flex items-center justify-between p-3 bg-indigo-600 text-white rounded-lg shadow-sm">
        <div className="flex items-center text-sm font-medium">
          <span className="flex p-1 rounded-lg bg-indigo-500 mr-3">
            <Icons.Sparkles className="w-4 h-4" />
          </span>
          <span>새로운 AI 기능이 출시되었습니다!</span>
        </div>
        <button className="text-indigo-200 hover:text-white">
          <Icons.X className="w-4 h-4" />
        </button>
      </div>
    ),
    codeSnippet: `<div className="w-full flex items-center justify-between p-3 bg-indigo-600 text-white rounded-lg shadow-sm">
  <div className="flex items-center text-sm font-medium">
    <span className="flex p-1 rounded-lg bg-indigo-500 mr-3"><svg ... /></span>
    <span>새로운 AI 기능이 출시되었습니다!</span>
  </div>
  <button className="text-indigo-200 hover:text-white"><svg ... /></button>
</div>`
  },
  {
    id: 'typing-indicator',
    name: '타이핑 표시기 (Typing)',
    description: '채팅 등에서 상대방이 입력 중임을 나타냅니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="flex items-center space-x-1 p-3 bg-slate-100 rounded-2xl rounded-tl-none w-fit">
        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    ),
    codeSnippet: `<div className="flex items-center space-x-1 p-3 bg-slate-100 rounded-2xl rounded-tl-none w-fit">
  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
</div>`
  }
,
  {
    id: 'notification-badge',
    name: '알림 뱃지 (Notification Badge)',
    description: '아이콘에 붙는 작은 알림 뱃지입니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="relative inline-flex p-2 bg-slate-100 rounded-lg">
        <Icons.Bell className="w-6 h-6 text-slate-600" />
        <div className="absolute inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-red-500 border-2 border-white rounded-full -top-1 -right-1">
          3
        </div>
      </div>
    ),
    codeSnippet: `<div className="relative inline-flex p-2 bg-slate-100 rounded-lg">
  <svg className="w-6 h-6 text-slate-600" ... />
  <div className="absolute inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-red-500 border-2 border-white rounded-full -top-1 -right-1">
    3
  </div>
</div>`
  },
  {
    id: 'empty-search',
    name: '검색 결과 없음 (Empty Search)',
    description: '검색 결과가 없을 때 보여주는 화면입니다.',
    category: ComponentCategory.FEEDBACK,
    render: () => (
      <div className="text-center py-8 px-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 mb-3">
          <Icons.Search className="w-6 h-6 text-slate-400" />
        </div>
        <h3 className="text-sm font-medium text-slate-900">검색 결과가 없습니다</h3>
        <p className="mt-1 text-xs text-slate-500">다른 검색어로 다시 시도해보세요.</p>
      </div>
    ),
    codeSnippet: `<div className="text-center py-8 px-4">
  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 mb-3">
    <svg className="w-6 h-6 text-slate-400" ... />
  </div>
  <h3 className="text-sm font-medium text-slate-900">검색 결과가 없습니다</h3>
  <p className="mt-1 text-xs text-slate-500">다른 검색어로 다시 시도해보세요.</p>
</div>`
  }
];
