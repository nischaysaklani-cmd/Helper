import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const geminiModel = "gemini-3-flash-preview";

export interface ProjectTask {
  title: string;
  description: string;
  estimatedTime: string;
}

export interface ProjectPlan {
  projectName: string;
  overview: string;
  tasks: ProjectTask[];
}

export const getHomeworkHelp = async (question: string, imageBase64?: string) => {
  const parts: any[] = [{ text: question }];
  
  if (imageBase64) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: imageBase64.split(",")[1] || imageBase64,
      },
    });
  }

  const response = await ai.models.generateContent({
    model: geminiModel,
    contents: [{ parts }],
    config: {
      systemInstruction: "You are a helpful, encouraging, and clear educational assistant. Explain concepts simply, provide step-by-step solutions, and encourage the student to think critically. If an image is provided, analyze it carefully (e.g., a math problem, a diagram, or text).",
    },
  });

  return response.text;
};

export const generateProjectPlan = async (projectDescription: string): Promise<ProjectPlan> => {
  const response = await ai.models.generateContent({
    model: geminiModel,
    contents: [{ text: `Create a detailed project plan for: ${projectDescription}` }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          projectName: { type: Type.STRING },
          overview: { type: Type.STRING },
          tasks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                estimatedTime: { type: Type.STRING },
              },
              required: ["title", "description", "estimatedTime"],
            },
          },
        },
        required: ["projectName", "overview", "tasks"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
};

export const generateStudyResources = async (topic: string, type: 'summary' | 'flashcards' | 'quiz') => {
  const prompts = {
    summary: `Create a comprehensive but concise summary of the topic: ${topic}. Use bullet points and bold text for key terms.`,
    flashcards: `Create a set of 5-10 flashcards for the topic: ${topic}. Format as Question: [Question] \nAnswer: [Answer]`,
    quiz: `Create a 5-question multiple choice quiz for the topic: ${topic}. Include the correct answers at the end.`,
  };

  const response = await ai.models.generateContent({
    model: geminiModel,
    contents: [{ text: prompts[type] }],
    config: {
      systemInstruction: "You are an expert educator. Create high-quality study materials that help students master a topic.",
    },
  });

  return response.text;
};
