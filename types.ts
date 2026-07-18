import React from 'react';

export enum ComponentCategory {
  BASIC = '기본 요소 (Basic)',
  LAYOUT = '레이아웃 (Layout)',
  INPUT = '고급 입력 (Advanced Input)',
  DATA = '데이터 표시 (Data)',
  FEEDBACK = '피드백 (Feedback)',
  BUILDER = '빌더 전용 (Builder)',
  UTILITY = '유틸리티 (Utility)'
}

export interface UIComponentDefinition {
  id: string;
  name: string;
  description: string;
  category: ComponentCategory;
  render: () => React.ReactNode;
  codeSnippet: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}