
import { GoogleGenAI } from "@google/genai";
import { LCP_SYSTEM_PROMPT } from "../constants";

export interface AIResponse {
  text: string;
  sources?: any[];
  model: string;
  consensus?: {
    model: string;
    prediction: string;
  }[];
}

export const executeAICommand = async (
  prompt: string, 
  history: any[], 
  fileData?: { data: string; mimeType: string }
): Promise<AIResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Tự động nhận diện nhu cầu tìm kiếm
  const needsSearch = /tìm|search|giá|tin tức|mới nhất|check|kết quả/i.test(prompt);
  // Nhận diện nhu cầu phân tích Tài Xỉu
  const isGamblingAnalysis = /\d+,\s?\d+|\d+\s\d+/.test(prompt) || /tài xỉu|tx|cầu/i.test(prompt);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history,
        {
          parts: [
            ...(fileData ? [{ inlineData: fileData }] : []),
            { text: prompt }
          ]
        }
      ],
      config: {
        systemInstruction: LCP_SYSTEM_PROMPT + (isGamblingAnalysis ? "\nCHÚ Ý: Đang thực hiện phân tích xác suất cao độ cho chuỗi số." : ""),
        temperature: 0.85,
        tools: needsSearch ? [{ googleSearch: {} }] : undefined,
        thinkingConfig: { thinkingBudget: 32768 }
      },
    });

    // Giả lập cơ chế "Swarm Consensus" cho các lệnh quan trọng
    const consensus = isGamblingAnalysis ? [
      { model: 'DeepSeek-V3 (Sim)', prediction: 'High Confidence' },
      { model: 'GPT-4o (Sim)', prediction: 'Moderate Risk' }
    ] : undefined;

    return {
      text: response.text || "NO_DATA_RETURNED",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks,
      model: 'GEMINI-3-PRO-MAX',
      consensus
    };
  } catch (error: any) {
    console.error("Cloud Error. Deploying Local VPS Emergency Protocol...", error);
    return await callLocalVPS(prompt);
  }
};

const callLocalVPS = async (prompt: string): Promise<AIResponse> => {
  try {
    const res = await fetch('http://160.191.51.55:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'qwen2.5:7b',
        prompt: `SYSTEM: ${LCP_SYSTEM_PROMPT}\nUSER: ${prompt}`,
        stream: false
      })
    });
    const data = await res.json();
    return { text: data.response, model: 'VPS-LOCAL-QWEN' };
  } catch (e) {
    return { text: "CRITICAL SYSTEM FAILURE: Cloud & Local VPS are both unreachable. Check Root Access immediately.", model: 'SYS_ERROR' };
  }
};
