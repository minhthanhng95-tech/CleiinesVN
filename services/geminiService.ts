
import { GoogleGenAI } from "@google/genai";
import { LCP_SYSTEM_PROMPT } from "../constants";

// Cấu hình các nguồn API dự phòng
const API_SOURCES = [
  { model: 'gemini-3-pro-preview', budget: 32768 },
  { model: 'gemini-3-flash-preview', budget: 16384 },
  { model: 'gemini-2.5-flash-lite-latest', budget: 8192 }
];

export const generateLCPResponse = async (prompt: string, history: any[] = [], sourceIndex = 0) => {
  if (sourceIndex >= API_SOURCES.length) {
    return "TẤT CẢ NGUỒN API ĐÃ CẠN KIỆT HOẶC LỖI. ĐỀ NGHỊ SẾP KIỂM TRA LẠI KẾT NỐI VPS.";
  }

  const currentSource = API_SOURCES[sourceIndex];
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  try {
    const response = await ai.models.generateContent({
      model: currentSource.model,
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: LCP_SYSTEM_PROMPT,
        temperature: 0.8, // Tăng độ sáng tạo và trực diện
        thinkingConfig: { thinkingBudget: currentSource.budget }
      },
    });

    return response.text;
  } catch (error) {
    console.error(`Source ${currentSource.model} failed. Trying next source...`);
    return generateLCPResponse(prompt, history, sourceIndex + 1);
  }
};

// Hàm gọi Local LLM chạy trên VPS của sếp
export const callLocalLLM = async (prompt: string) => {
    try {
        const response = await fetch('http://160.191.51.55:11434/api/generate', {
            method: 'POST',
            body: JSON.stringify({
                model: 'llama3',
                prompt: `${LCP_SYSTEM_PROMPT}\n\nUser: ${prompt}`,
                stream: false
            })
        });
        const data = await response.json();
        return data.response;
    } catch (e) {
        return "LOCAL LLM (VPS) KHÔNG PHẢN HỒI. SẾP ĐÃ CHẠY OLLAMA CHƯA?";
    }
};
