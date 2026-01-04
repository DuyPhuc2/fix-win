
import { GoogleGenAI } from "@google/genai";

export const getGeminiResponse = async (
  prompt: string, 
  history: { role: 'user' | 'model', text: string, image?: string }[] = [],
  currentImage?: string
) => {
  try {
    // Correct initialization using process.env.API_KEY directly as required by guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Chuẩn bị nội dung gửi đi
    const parts: any[] = [{ text: prompt }];
    
    if (currentImage) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: currentImage.split(',')[1] // Loại bỏ prefix data:image/jpeg;base64,
        }
      });
    }

    // Using gemini-3-pro-preview for complex Windows technical support and troubleshooting tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history.map(m => {
          const entryParts: any[] = [{ text: m.text }];
          if (m.image) {
            entryParts.push({
              inlineData: {
                mimeType: "image/jpeg",
                data: m.image.split(',')[1]
              }
            });
          }
          return {
            role: m.role === 'user' ? 'user' : 'model',
            parts: entryParts
          };
        }),
        { role: 'user', parts }
      ],
      config: {
        systemInstruction: `You are a professional Windows Technical Support Assistant. 
        Your goal is to help users fix Windows/Printer issues and activate Windows.
        You can analyze screenshots of error messages provided by the user.
        Always remind users to run tools as Administrator.
        Language: Vietnamese (if user asks in Vietnamese) or English.`,
        temperature: 0.7,
      },
    });

    // Directly access the .text property instead of calling it as a function
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Xin lỗi, đã có lỗi xảy ra khi kết nối với trợ lý AI. Vui lòng thử lại sau.";
  }
};
