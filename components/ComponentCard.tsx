import React, { useState } from 'react';
import { UIComponentDefinition } from '../types';
import { Icons } from './Icons';

interface Props {
  component: UIComponentDefinition;
}

export const ComponentCard: React.FC<Props> = ({ component }) => {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(component.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h3 className="font-semibold text-slate-800">{component.name}</h3>
          <p className="text-xs text-slate-500 mt-1">{component.description}</p>
        </div>
        <div className="flex gap-2">
            <button
              onClick={() => setShowCode(!showCode)}
              className={`text-xs px-2 py-1 rounded-md transition-colors font-medium border ${showCode ? 'bg-indigo-50 text-indigo-600 border-indigo-200' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
            >
              {showCode ? '미리보기' : '코드'}
            </button>
        </div>
      </div>

      <div className="p-6 min-h-[160px] flex items-center justify-center bg-white relative">
        {showCode ? (
          <div className="absolute inset-0 bg-slate-900 overflow-auto text-left">
             <button 
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 bg-white/10 hover:bg-white/20 rounded text-white transition-colors"
              title="코드 복사"
            >
              {copied ? <Icons.Check className="w-4 h-4 text-green-400" /> : <Icons.Copy className="w-4 h-4" />}
            </button>
            <pre className="p-4 text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
              {component.codeSnippet}
            </pre>
          </div>
        ) : (
          <div className="w-full flex justify-center">
             {component.render()}
          </div>
        )}
      </div>
    </div>
  );
};