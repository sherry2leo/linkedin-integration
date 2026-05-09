import { GoogleGenAI, Type } from "@google/genai";
import { Job, JobScores, StrategicAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeJob(description: string): Promise<{
  title: string;
  company: string;
  location: string;
  scores: JobScores;
  analysis: StrategicAnalysis;
}> {
  const model = "gemini-3.1-pro-preview"; // Using pro for complex reasoning

  const systemInstruction = `
You are an expert Career Intelligence Analyst specializing in Energy and Infrastructure Finance.
Your task is to analyze job descriptions based on a "T-Shaped" model:
- Vertical Depth: Energy/Grid/Infra focus.
- Horizontal Breadth: Policy/AI/Strategy focus.
- Financial Complexity: CFA/CPA level modeling requirement.

You must also apply the "FORCE" framework (Focal Point, Opportunities, Risks, Capabilities, Execution) for strategic analysis.

Return the data in the specified JSON format.
`;

  const prompt = `
Analyze the following job information:
---
${description}
---

If a URL is provided above, use your internal knowledge about the company and typical roles if specific details are not present.

Provide a score (0-100) for each of these 5 dimensions:
1. verticalDepth: Focus on Energy, Grid, or Infrastructure finance.
2. horizontalBreadth: Focus on Policy, AI infrastructure, or Global Strategy.
3. financialComplexity: Depth of modeling and financial rigor required.
4. companyGrowth: Strategic momentum of the organization.
5. careerCompounding: How well this role bridges the gap from a current "Amazon DCIF" baseline to a strategic leadership position.

Apply the "FORCE" framework (Focal Point, Opportunities, Risks, Capabilities, Execution) for the strategic overview.
`;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          company: { type: Type.STRING },
          location: { type: Type.STRING },
          scores: {
            type: Type.OBJECT,
            properties: {
              verticalDepth: { type: Type.NUMBER },
              horizontalBreadth: { type: Type.NUMBER },
              financialComplexity: { type: Type.NUMBER },
              companyGrowth: { type: Type.NUMBER },
              careerCompounding: { type: Type.NUMBER },
              overall: { type: Type.NUMBER }
            },
            required: ["verticalDepth", "horizontalBreadth", "financialComplexity", "companyGrowth", "careerCompounding", "overall"]
          },
          analysis: {
            type: Type.OBJECT,
            properties: {
              roleComparison: { type: Type.STRING },
              gapAnalysis: { type: Type.STRING },
              forceAssessment: {
                type: Type.OBJECT,
                properties: {
                  focalPoint: { type: Type.STRING },
                  opportunities: { type: Type.STRING },
                  risks: { type: Type.STRING },
                  capabilities: { type: Type.STRING },
                  execution: { type: Type.STRING }
                }
              },
              preparationSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            }
          }
        },
        required: ["title", "company", "scores", "analysis"]
      }
    }
  });

  return JSON.parse(response.text);
}
