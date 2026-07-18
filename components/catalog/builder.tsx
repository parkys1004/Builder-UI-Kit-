import React from 'react';
import { ComponentCategory, UIComponentDefinition } from '../../types';
import { Icons } from '../Icons';

export const builderComponents: UIComponentDefinition[] = [
  {
    id: 'layer-item',
    name: '레이어 아이템 (Layer)',
    description: '드래그 가능한 트리 아이템입니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="w-full max-w-xs bg-white border border-slate-200 rounded flex items-center p-2 gap-2 hover:border-indigo-300 hover:bg-indigo-50/30">
        <Icons.GripVertical className="w-4 h-4 text-slate-400 cursor-grab" />
        <div className="p-1 bg-indigo-100 rounded text-indigo-600">
           <Icons.Layers className="w-3.5 h-3.5" />
        </div>
        <span className="text-sm text-slate-700 font-medium select-none">Container</span>
        <div className="ml-auto flex gap-1">
           <Icons.Settings className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 cursor-pointer" />
        </div>
      </div>
    ),
    codeSnippet: `<div className="flex items-center p-2 gap-2 bg-white border border-slate-200 rounded">
  <svg className="w-4 h-4 text-slate-400" ... />
  <div className="p-1 bg-indigo-100 rounded text-indigo-600"><svg ... /></div>
  <span className="text-sm text-slate-700">Container</span>
</div>`
  },
  {
    id: 'property-panel',
    name: '속성 패널 (Property)',
    description: '객체의 속성을 편집하는 사이드 패널입니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="w-56 bg-white border border-slate-200 rounded-lg shadow-sm">
        <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">Layout</div>
        <div className="p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-600">Display</span>
            <span className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded">Flex</span>
          </div>
          <div className="flex items-center justify-between">
             <span className="text-xs text-slate-600">Width</span>
             <div className="flex items-center border border-slate-200 rounded px-1.5 py-0.5 bg-white w-16">
                <span className="text-xs w-full">100%</span>
             </div>
          </div>
        </div>
      </div>
    ),
    codeSnippet: `<div className="w-56 bg-white border border-slate-200 rounded-lg shadow-sm">
  <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">Layout</div>
  <div className="p-3 space-y-2">...</div>
</div>`
  },
  {
    id: 'canvas-grid',
    name: '캔버스 (Canvas)',
    description: '그리드 배경이 있는 작업 영역입니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="w-full h-32 bg-slate-50 border border-slate-200 rounded-lg relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white border-2 border-indigo-500 shadow-sm">
             <div className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-indigo-500"></div>
             <div className="absolute -top-1 -right-1 w-2 h-2 bg-white border border-indigo-500"></div>
             <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border border-indigo-500"></div>
             <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border border-indigo-500"></div>
        </div>
      </div>
    ),
    codeSnippet: `<div className="w-full h-full bg-slate-50 relative overflow-hidden">
  <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white border-2 border-indigo-500 shadow-sm">...</div>
</div>`
  },
  {
    id: 'toolbox-item',
    name: '도구 아이템 (Toolbox)',
    description: '캔버스에 드롭할 수 있는 도구 아이템입니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="inline-flex flex-col items-center justify-center w-20 h-20 bg-white border border-slate-200 rounded-lg hover:border-indigo-500 hover:shadow-sm cursor-grab active:cursor-grabbing transition-all">
         <Icons.Box className="w-6 h-6 text-slate-500 mb-1" />
         <span className="text-xs text-slate-600">Container</span>
      </div>
    ),
    codeSnippet: `<div className="flex flex-col items-center justify-center w-20 h-20 bg-white border border-slate-200 rounded-lg hover:border-indigo-500 cursor-grab">
   <svg className="w-6 h-6 text-slate-500 mb-1" ... />
   <span className="text-xs text-slate-600">Container</span>
</div>`
  },
  {
    id: 'mini-map',
    name: '미니맵 (Minimap)',
    description: '전체 캔버스 영역을 축소하여 보여줍니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="w-24 h-24 bg-slate-50 border border-slate-200 rounded shadow-sm relative">
         <div className="absolute top-2 left-2 w-8 h-6 bg-indigo-200/50 border border-indigo-400"></div>
         <div className="absolute bottom-4 right-4 w-4 h-4 bg-slate-200"></div>
      </div>
    ),
    codeSnippet: `<div className="w-24 h-24 bg-slate-50 border border-slate-200 rounded shadow-sm relative">
   <div className="absolute top-2 left-2 w-8 h-6 bg-indigo-200/50 border border-indigo-400"></div>
</div>`
  }
,
  {
    id: 'ruler',
    name: '눈금자 (Ruler)',
    description: '캔버스 상단/좌측에 위치하는 눈금자입니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="w-full max-w-xs h-6 bg-white border-b border-slate-200 relative overflow-hidden flex items-end">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="flex-shrink-0 w-4 border-l border-slate-300 h-2 relative">
            {i % 5 === 0 && <span className="absolute -top-4 -left-1 text-[8px] text-slate-400">{i * 10}</span>}
            {i % 5 === 0 && <div className="absolute -left-px bottom-0 w-px h-4 bg-slate-400"></div>}
          </div>
        ))}
      </div>
    ),
    codeSnippet: `<div className="w-full h-6 bg-white border-b border-slate-200 relative overflow-hidden flex items-end">
  {[...Array(20)].map((_, i) => (
    <div key={i} className="flex-shrink-0 w-4 border-l border-slate-300 h-2 relative">
      {i % 5 === 0 && <span className="absolute -top-4 -left-1 text-[8px] text-slate-400">{i * 10}</span>}
      {i % 5 === 0 && <div className="absolute -left-px bottom-0 w-px h-4 bg-slate-400"></div>}
    </div>
  ))}
</div>`
  },
  {
    id: 'zoom-controls',
    name: '확대/축소 컨트롤 (Zoom Controls)',
    description: '캔버스의 배율을 조절하는 컨트롤입니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="inline-flex items-center bg-white border border-slate-200 rounded-lg shadow-sm p-1">
        <button className="p-1 text-slate-500 hover:bg-slate-100 rounded">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path></svg>
        </button>
        <span className="px-2 text-xs font-medium text-slate-700 w-12 text-center">100%</span>
        <button className="p-1 text-slate-500 hover:bg-slate-100 rounded">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
        </button>
      </div>
    ),
    codeSnippet: `<div className="inline-flex items-center bg-white border border-slate-200 rounded-lg shadow-sm p-1">
  <button className="p-1 text-slate-500 hover:bg-slate-100 rounded">
    <svg className="w-4 h-4" ...><path d="M20 12H4"></path></svg>
  </button>
  <span className="px-2 text-xs font-medium text-slate-700 w-12 text-center">100%</span>
  <button className="p-1 text-slate-500 hover:bg-slate-100 rounded">
    <svg className="w-4 h-4" ...><path d="M12 4v16m8-8H4"></path></svg>
  </button>
</div>`
  }
,
  {
    id: 'color-palette',
    name: '색상 팔레트 (Color Palette)',
    description: '빌더에서 사용되는 색상 팔레트입니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="flex gap-1 p-2 bg-white border border-slate-200 rounded-lg shadow-sm w-fit">
        <button className="w-6 h-6 rounded-full bg-red-500 hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-red-500"></button>
        <button className="w-6 h-6 rounded-full bg-blue-500 hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"></button>
        <button className="w-6 h-6 rounded-full bg-green-500 hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-green-500"></button>
        <button className="w-6 h-6 rounded-full bg-yellow-500 hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-yellow-500"></button>
        <button className="w-6 h-6 rounded-full bg-purple-500 hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-purple-500"></button>
      </div>
    ),
    codeSnippet: `<div className="flex gap-1 p-2 bg-white border border-slate-200 rounded-lg shadow-sm w-fit">
  <button className="w-6 h-6 rounded-full bg-red-500 hover:scale-110 focus:ring-2 focus:ring-offset-1 focus:ring-red-500"></button>
  <button className="w-6 h-6 rounded-full bg-blue-500 hover:scale-110 focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"></button>
</div>`
  },
  {
    id: 'layer-visibility',
    name: '레이어 가시성 (Layer Visibility)',
    description: '레이어의 표시 여부를 토글합니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="flex items-center justify-between w-48 p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
        <div className="flex items-center gap-2">
          <Icons.Image className="w-4 h-4 text-slate-500" />
          <span className="text-sm text-slate-700">배경 이미지</span>
        </div>
        <button className="text-slate-400 hover:text-indigo-600 focus:outline-none">
          <Icons.Eye className="w-4 h-4" />
        </button>
      </div>
    ),
    codeSnippet: `<div className="flex items-center justify-between w-48 p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
  <div className="flex items-center gap-2">
    <svg className="w-4 h-4 text-slate-500" ... />
    <span className="text-sm text-slate-700">배경 이미지</span>
  </div>
  <button className="text-slate-400 hover:text-indigo-600 focus:outline-none">
    <svg className="w-4 h-4" ... />
  </button>
</div>`
  },
  {
    id: 'alignment-controls',
    name: '정렬 컨트롤 (Alignment Controls)',
    description: '요소의 정렬을 설정하는 컨트롤입니다.',
    category: ComponentCategory.BUILDER,
    render: () => (
      <div className="inline-flex bg-white border border-slate-200 rounded-lg shadow-sm p-1">
        <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded focus:outline-none focus:bg-slate-100" title="왼쪽 정렬">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h10M4 18h16"></path></svg>
        </button>
        <button className="p-1.5 text-indigo-600 bg-indigo-50 rounded focus:outline-none" title="가운데 정렬">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M7 12h10M4 18h16"></path></svg>
        </button>
        <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded focus:outline-none focus:bg-slate-100" title="오른쪽 정렬">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M10 12h10M4 18h16"></path></svg>
        </button>
      </div>
    ),
    codeSnippet: `<div className="inline-flex bg-white border border-slate-200 rounded-lg shadow-sm p-1">
  <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded" title="왼쪽 정렬">
    <svg className="w-4 h-4" ...><path d="M4 6h16M4 12h10M4 18h16"></path></svg>
  </button>
  <button className="p-1.5 text-indigo-600 bg-indigo-50 rounded" title="가운데 정렬">
    <svg className="w-4 h-4" ...><path d="M4 6h16M7 12h10M4 18h16"></path></svg>
  </button>
  <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded" title="오른쪽 정렬">
    <svg className="w-4 h-4" ...><path d="M4 6h16M10 12h10M4 18h16"></path></svg>
  </button>
</div>`
  }
];
