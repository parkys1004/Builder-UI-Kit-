import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not set");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateTailwindHelp = async (query: string): Promise<string> => {
  try {
    const ai = getClient();
    const model = 'gemini-3-flash-preview';
    
    const systemInstruction = `
      당신은 전문 수석 프론트엔드 엔지니어이자 UI/UX 디자이너입니다.
      사용자가 UI 컴포넌트나 Tailwind CSS 스타일에 대해 질문하면,
      한국어로 명확하고 간결하게 답변하세요.
      코드 예시를 제공할 때는 React와 Tailwind CSS를 사용하세요.
      설명은 친절하고 전문적이어야 합니다.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
      }
    });

    return response.text || "죄송합니다. 답변을 생성할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 서비스 연결 중 오류가 발생했습니다. API 키를 확인해주세요.";
  }
};