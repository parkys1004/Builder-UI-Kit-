import React, { useState, useMemo } from 'react';
import { ComponentCategory } from './types';
import { COMPONENT_CATALOG } from './constants';
import { ComponentCard } from './components/ComponentCard';
import { GeminiAssistant } from './components/GeminiAssistant';
import { Icons } from './components/Icons';

function App() {
  const [activeCategory, setActiveCategory] = useState<ComponentCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter components based on category and search query
  const filteredComponents = useMemo(() => {
    return COMPONENT_CATALOG.filter(comp => {
      const matchesCategory = activeCategory === 'ALL' || comp.category === activeCategory;
      const matchesSearch = comp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            comp.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-slate-200 fixed inset-y-0 left-0 z-10 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <Icons.Components className="w-5 h-5" />
          </div>
          <span className="text-lg font-bold text-slate-800 tracking-tight">BuilderKit</span>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto space-y-1">
          <button
            onClick={() => setActiveCategory('ALL')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeCategory === 'ALL' 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            전체 보기
          </button>

          <div className="pt-4 pb-2">
             <span className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Categories</span>
          </div>
          
          {Object.values(ComponentCategory).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between group ${
                activeCategory === category 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {category}
              {activeCategory === category && <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
           <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <p className="text-xs text-slate-500 mb-2">도움이 필요하신가요?</p>
              <div className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                 <Icons.Sparkles className="w-3 h-3 text-indigo-500" />
                 AI 도우미에게 물어보세요
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-20 px-6 py-4 flex items-center justify-between shadow-sm">
           <div className="flex items-center gap-4 flex-1">
             <div className="relative w-full max-w-md">
                <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="컴포넌트 검색..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-sm transition-all"
                />
             </div>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-slate-700">Builder UI System</p>
                <p className="text-xs text-slate-400">v1.0.0</p>
              </div>
           </div>
        </header>

        {/* Component Grid */}
        <div className="flex-1 p-6 md:p-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
               <h1 className="text-2xl font-bold text-slate-900 mb-2">
                 {activeCategory === 'ALL' ? '모든 컴포넌트' : activeCategory}
               </h1>
               <p className="text-slate-500">
                 {filteredComponents.length}개의 컴포넌트가 검색되었습니다.
               </p>
            </div>

            {filteredComponents.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredComponents.map(component => (
                  <ComponentCard key={component.id} component={component} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                 <div className="bg-slate-100 p-4 rounded-full mb-4">
                   <Icons.Search className="w-8 h-8 text-slate-300" />
                 </div>
                 <p className="text-lg font-medium text-slate-600">검색 결과가 없습니다</p>
                 <p className="text-sm">다른 검색어나 카테고리를 선택해보세요.</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 py-6 px-8 text-center text-xs text-slate-400">
           &copy; 2024 Builder UI Kit. All rights reserved. Designed for SaaS Builders.
        </footer>
      </main>

      {/* Gemini Assistant */}
      <GeminiAssistant />
    </div>
  );
}

export default App;