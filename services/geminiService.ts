
import { GoogleGenAI } from "@google/genai";

/**
 * [安全性提示]
 * 如果您非常在意 API KEY 的安全性，建議不要在前端直接初始化 GoogleGenAI。
 * 較安全的做法是將此邏輯搬移至您的 Google Apps Script 中，
 * 由前端傳送內容給 GAS，再由 GAS 呼叫 Gemini 並回傳結果。
 */
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * 根據求職者簡歷產生面試建議問題
 */
export const getInterviewQuestions = async (candidateName: string, position: string, summary: string) => {
  try {
    // 確保 API_KEY 存在
    if (!process.env.API_KEY || process.env.API_KEY === "undefined") {
      throw new Error("API_KEY is not configured");
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `你是一位專業的技術面試官。
      求職者姓名：${candidateName}
      應徵職位：${position}
      簡歷摘要：${summary}
      
      請根據以上資訊，產生 3 個針對性的面試問題，並說明為什麼要問這些問題。用繁體中文回答。`,
    });
    return response.text;
  } catch (e) {
    console.error("Gemini API Error:", e);
    return "【系統提示】目前無法連線至 AI 建議模組，請根據應徵者資料手動準備問題。";
  }
};
