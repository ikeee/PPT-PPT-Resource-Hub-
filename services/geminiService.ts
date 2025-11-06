
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiAnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  console.warn("API_KEY environment variable not set. Using a placeholder. Please set your Gemini API Key.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || 'YOUR_API_KEY' });

export const analyzePPTContent = async (
  title: string,
  textContent: string
): Promise<GeminiAnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
          PPT标题: "${title}"
          PPT文本内容: """
          ${textContent}
          """

          请根据以上PPT的标题和文本内容，完成以下任务：
          1.  生成一段大约2-3句话的简明摘要。
          2.  提取5个最相关的核心关键词。
        `,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: "对PPT内容的简明摘要 (2-3句话)。",
              },
              keywords: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING,
                },
                description: "5个核心关键词的数组。",
              },
            },
            required: ["summary", "keywords"],
          },
        },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);

    if (result && result.summary && Array.isArray(result.keywords)) {
      return result as GeminiAnalysisResult;
    } else {
      throw new Error("Invalid JSON structure received from Gemini API.");
    }
  } catch (error) {
    console.error("Error analyzing PPT content with Gemini:", error);
    throw new Error("Failed to analyze content. Please check the API key and network connection.");
  }
};
