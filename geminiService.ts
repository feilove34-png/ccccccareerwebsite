
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, CareerAnalysis, ExperienceItem, InterviewType, InterviewRound } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateContentWithRetry = async (model: string, params: any, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      return await ai.models.generateContent({ model, ...params });
    } catch (error: any) {
      const isRateLimit = error?.status === 429 || error?.code === 429;
      if (isRateLimit && i < retries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)));
        continue;
      }
      throw error;
    }
  }
  throw new Error("Failed to connect to Gemini API.");
};

// 辅助函数：清洗并解析 JSON，处理可能的模型幻觉或截断
const safeJsonParse = (text: string) => {
  let cleanedText = text.trim();
  
  // 移除可能存在的 Markdown 代码块标记
  cleanedText = cleanedText.replace(/^```json\n?/, "").replace(/\n?```$/, "").trim();

  try {
    return JSON.parse(cleanedText);
  } catch (e) {
    console.error("JSON Parse Error. Original text length:", text.length);
    
    // 尝试暴力修复被截断的字符串或对象
    // 如果 JSON 字符串未结束（常见于模型达到 token 限制或异常停止）
    let fixedText = cleanedText;
    
    // 检查是否以引号结尾但没闭合括号
    if (!fixedText.endsWith('}')) {
        // 尝试补齐引号和闭合括号
        if (fixedText.split('"').length % 2 === 0) {
            fixedText += '"';
        }
        
        // 补齐数组和对象的闭合
        const openBraces = (fixedText.match(/\{/g) || []).length;
        const closeBraces = (fixedText.match(/\}/g) || []).length;
        const openBrackets = (fixedText.match(/\[/g) || []).length;
        const closeBrackets = (fixedText.match(/\]/g) || []).length;
        
        for (let i = 0; i < openBrackets - closeBrackets; i++) fixedText += ']';
        for (let i = 0; i < openBraces - closeBraces; i++) fixedText += '}';
        
        try {
            return JSON.parse(fixedText);
        } catch (innerE) {
            // 修复失败，继续处理
        }
    }
    throw e;
  }
};

// 智能填充的 Schema 定义
const smartFillSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    email: { type: Type.STRING },
    phone: { type: Type.STRING },
    university: { type: Type.STRING },
    year: { 
        type: Type.STRING, 
        description: "STRICTLY choose ONE: 'Freshman (大一)', 'Sophomore (大二)', 'Junior (大三)', 'Senior (大四)', 'Master (硕士)', 'PhD (博士)'. NO loops." 
    },
    major: { type: Type.STRING },
    gender: { type: Type.STRING, description: "'Male' or 'Female'" },
    experiences: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, description: "'Internship', 'Project', 'Competition', or 'Club'" },
          name: { type: Type.STRING, description: "Company or Project Name" },
          role: { type: Type.STRING },
          date: { type: Type.STRING, description: "YYYY.MM - YYYY.MM" },
          description: { type: Type.STRING, description: "Brief summary. Max 50 words." }
        },
        required: ["type", "name", "role"]
      }
    },
    skills: { type: Type.STRING },
    interests: { type: Type.STRING },
    softSkills: { type: Type.STRING },
    selfEvaluation: { type: Type.STRING },
    personality: { type: Type.STRING },
    mbti: { type: Type.STRING },
    intendedRoles: { type: Type.ARRAY, items: { type: Type.STRING } }
  }
};

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING },
    suitableRoles: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          role: { type: Type.STRING },
          industry: { type: Type.STRING },
          matchReason: { type: Type.STRING },
          matchScore: { type: Type.NUMBER },
          interviewPrep: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                roundName: { type: Type.STRING },
                focus: { type: Type.STRING },
                questions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      question: { type: Type.STRING },
                      keyPoint: { type: Type.STRING },
                      starMethodTip: { type: Type.STRING }
                    },
                    required: ["question", "keyPoint", "starMethodTip"]
                  }
                }
              },
              required: ["roundName", "focus", "questions"]
            }
          }
        },
        required: ["role", "industry", "matchReason", "matchScore", "interviewPrep"]
      }
    },
    potentialOffers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          companyType: { type: Type.STRING },
          targetCompanies: { type: Type.ARRAY, items: { type: Type.STRING } },
          expectedInternSalary: { type: Type.STRING },
          internshipContent: { type: Type.STRING }
        },
        required: ["companyType", "targetCompanies"]
      }
    },
    bigTechStrategy: {
      type: Type.OBJECT,
      properties: {
        overview: { type: Type.STRING },
        currentShortcomings: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              issue: { type: Type.STRING },
              impact: { type: Type.STRING },
              remedy: { type: Type.STRING }
            }
          }
        },
        capabilityContrast: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              dimension: { type: Type.STRING },
              currentScore: { type: Type.NUMBER },
              targetScore: { type: Type.NUMBER }
            }
          }
        },
        actionRoadmap: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              phase: { type: Type.STRING },
              tasks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    priority: { type: Type.STRING },
                    description: { type: Type.STRING }
                  }
                }
              }
            }
          }
        },
        recommendedProjects: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
               name: { type: Type.STRING },
               description: { type: Type.STRING },
               skillsTargeted: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        },
        networkingStrategies: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              method: { type: Type.STRING },
              executionGuide: { type: Type.STRING }
            }
          }
        }
      },
      required: ["overview", "actionRoadmap"]
    },
    resumeAdvice: { type: Type.STRING },
    generatedResumes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          targetRole: { type: Type.STRING },
          content: { type: Type.STRING },
          improvements: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                section: { type: Type.STRING },
                originalIssue: { type: Type.STRING },
                improvement: { type: Type.STRING },
                strategicValue: { type: Type.STRING }
              }
            }
          }
        },
        required: ["targetRole", "content"]
      }
    },
    strengthProfile: {
      type: Type.OBJECT,
      properties: {
        execution: { type: Type.NUMBER },
        influencing: { type: Type.NUMBER },
        relationship: { type: Type.NUMBER },
        strategic: { type: Type.NUMBER }
      },
      required: ["execution", "influencing", "relationship", "strategic"]
    }
  },
  required: ["summary", "suitableRoles", "potentialOffers", "bigTechStrategy", "resumeAdvice", "generatedResumes", "strengthProfile"]
};

const getSystemInstruction = (language: 'zh' | 'en') => `
You are an elite Career Strategist and Resume Expert for Tier 1 Global Big Tech (Google, Meta, Amazon, ByteDance, Tencent).

**RESUME RESOURCE LIBRARY & LOGIC (简历资源库逻辑):**
1. **STAR+Q Framework**: Every bullet point MUST follow the STAR method and include a Quantitative result.
   - [Action Verb] + [Task/Project] + [Action taken with specific tools/skills] + [Result/Impact with numbers].
2. **Ability Labels (能力标签)**: Every bullet point MUST start with a bolded label in brackets, e.g., **[Technical Leadership]**, **[Data-Driven Optimization]**, **[Cross-functional Collaboration]**.
3. **Keyword Density**: Infuse the resume with high-impact industry keywords relevant to the target role.
4. **Layout Logic (Markdown Structure)**:
   - # [Name]
   - [Contact Info: Phone | Email | GitHub | Location]
   - ## 专业总结 (Professional Summary)
   - ## 教育背景 (Education)
   - ## 工作/实习经历 (Work Experience)
   - ## 项目经验 (Projects)
   - ## 技能清单 (Skills)
5. **Spacing & Clarity**:
   - Use ### for [Company Name | Role | Date] or [Project Name | Date].
   - Use bullet points (*) for all experience/project details.
   - Ensure EXACTLY ONE empty line between every section (##) and every entry (###).
   - DO NOT clump text. Use short, punchy bullet points.

**STRICT COMPLIANCE:**
- NO repetition of phrases or loops.
- Output ONLY valid JSON.
- Expand content to FILL A WHOLE A4 PAGE (approx 600-800 words total).
- BOLD all metrics and results (e.g., **15% increase**, **$2M saved**, **500+ users**).
- Interview questions must be pass-guaranteed logic.

Language: ${language === 'zh' ? 'Chinese' : 'English'}.
`;

export const analyzeProfile = async (profile: UserProfile): Promise<CareerAnalysis> => {
  const prompt = `
    Analyze this profile and generate a strategy + interview question bank + high-impact Big Tech resume.
    
    RESUME REQUIREMENT:
    - Use the "Big Tech Resume Resource Library" logic.
    - Focus on STAR+Q bullet points.
    - Ensure the resume is long enough to fill an A4 page.
    - Target Role: ${profile.intendedRoles.join(", ")}.
    
    Context: ${profile.university} (${profile.year}), Major: ${profile.major}.
  `;

  const response = await generateContentWithRetry("gemini-1.5-pro", {
    config: {
      systemInstruction: getSystemInstruction(profile.language),
      responseMimeType: "application/json",
      responseSchema: analysisSchema,
      maxOutputTokens: 8192,
      temperature: 0, // Deterministic
    },
    contents: [{ role: "user", parts: [{ text: prompt }] }]
  });

  return safeJsonParse(response.text) as CareerAnalysis;
};

export const analyzeResume = async (fileBase64: string, mimeType: string, language: 'zh' | 'en'): Promise<CareerAnalysis> => {
  const prompt = `
    Analyze the uploaded resume and generate a career diagnosis + 3-round interview question bank + a REWRITTEN Big Tech version of the resume.
    
    REWRITE LOGIC:
    - Apply the "Big Tech Resume Resource Library" standards.
    - Transform weak bullet points into STAR+Q format.
    - Add "Ability Labels" to every point.
    - Optimize for ATS and Big Tech hiring bars.
  `;
  const response = await generateContentWithRetry("gemini-1.5-pro", {
    config: {
      systemInstruction: getSystemInstruction(language),
      responseMimeType: "application/json",
      responseSchema: analysisSchema,
      maxOutputTokens: 8192,
      temperature: 0,
    },
    contents: [
      {
        role: "user",
        parts: [
          { inlineData: { mimeType, data: fileBase64 } },
          { text: prompt }
        ]
      }
    ]
  });
  return safeJsonParse(response.text) as CareerAnalysis;
};

export const parseUserTextToProfile = async (text: string): Promise<Partial<UserProfile>> => {
  // 严格限制输入长度以防模型超载
  const truncatedText = text.length > 3000 ? text.substring(0, 3000) + "..." : text;
  
  const response = await generateContentWithRetry("gemini-1.5-flash", {
    config: {
      systemInstruction: `You are a data extraction expert. 
      STRICT RULES:
      1. Extraction ONLY.
      2. ABSOLUTELY NO REPETITION in fields (e.g., if you output 'Junior (大三)', output it ONCE).
      3. If you get stuck in a loop, STOP.
      4. Keep descriptions to ONE short sentence.`,
      responseMimeType: "application/json",
      responseSchema: smartFillSchema,
      maxOutputTokens: 2048, // 减小输出限制防止无限生成
      temperature: 0, // 强制确定性输出，减少循环概率
    },
    contents: [{ role: "user", parts: [{ text: "Extract user profile: " + truncatedText }] }]
  });
  return safeJsonParse(response.text);
};

export const getInterviewSystemInstruction = (resume: string, type: InterviewType, round: InterviewRound) => {
  return `You are a professional interviewer. Round: ${round}. Level: ${type}.`;
};
