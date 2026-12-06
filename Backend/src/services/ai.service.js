const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod")

const interviewJsonSchema = {
    type: "object",
    description:
        "Generate a comprehensive interview preparation report by comparing the candidate's resume, self-description, and the provided job description.",

    properties: {
        matchScore: {
            type: "number",
            description:
                `Calculate a realistic compatibility score between 0 and 100 by comparing the candidate's resume, self-description, and the job description. The score must never default to 0 unless there is absolutely no relevant information. Consider years of experience, technical skills, projects, domain knowledge, soft skills, and missing skills. Return an integer.Calculate a realistic match score.

Guidelines:
90-100: Excellent match
75-89: Strong match
60-74: Moderate match
40-59: Weak match
0-39: Poor match

Do not return 0 unless the candidate has almost no relevant qualifications.`
        },

        technicalQuestions: {
            type: "array",
            description:
                "Generate 8–10 technical interview questions tailored specifically to the candidate's experience and the target job. Questions should focus on technologies listed in both the resume and job description. Include conceptual, practical, debugging, system design, database, API, authentication, deployment, and coding-related questions when applicable.",

            items: {
                type: "object",
                description:
                    "One technical interview question along with the reason it is being asked and guidance for answering it.",

                properties: {
                    question: {
                        type: "string",
                        description:
                            "A realistic technical interview question that an experienced interviewer would ask for this specific role."
                    },

                    intention: {
                        type: "string",
                        description:
                            "Explain what skill, knowledge, or competency the interviewer wants to evaluate with this question."
                    },

                    answer: {
                        type: "string",
                        description:
                            "Provide a detailed model answer or guidance describing the important concepts, best practices, and points that should be included in a strong interview response."
                    }
                },

                required: ["question", "intention", "answer"]
            }
        },

        behavioralQuestions: {
            type: "array",
            description:
                "Generate 5–6 behavioral interview questions relevant to the role, company expectations, and candidate profile. Questions should evaluate communication, teamwork, leadership, ownership, conflict resolution, adaptability, time management, and decision making.",

            items: {
                type: "object",
                description:
                    "One behavioral interview question with its purpose and an ideal response strategy.",

                properties: {
                    question: {
                        type: "string",
                        description:
                            "A realistic HR or behavioral interview question."
                    },

                    intention: {
                        type: "string",
                        description:
                            "Explain which personality trait, soft skill, or workplace competency this question is intended to assess."
                    },

                    answer: {
                        type: "string",
                        description:
                            "Explain how the candidate should answer. Recommend using the STAR (Situation, Task, Action, Result) framework whenever appropriate, and mention the important points that should be covered."
                    }
                },

                required: ["question", "intention", "answer"]
            }
        },

        skillGaps: {
            type: "array",
            description:
                "Identify the important skills, technologies, tools, certifications, or experiences required by the job description but missing or weak in the candidate's profile. Include only meaningful gaps.",

            items: {
                type: "object",

                description:
                    "Represents one missing or weak skill.",

                properties: {
                    skill: {
                        type: "string",
                        description:
                            "The missing or insufficient skill, technology, framework, tool, cloud platform, programming language, or experience."
                    },

                    severity: {
                        type: "string",

                        enum: ["low", "medium", "high"],

                        description:
                            "Importance of this missing skill for the target role. High means critical for the job, medium means beneficial, and low means optional or nice-to-have."
                    }
                },

                required: ["skill", "severity"]
            }
        },

        preparationPlan: {
            type: "array",

            description:
                "Generate a practical day-by-day interview preparation roadmap. Each day should focus on improving weak areas while reinforcing existing strengths. Include coding practice, theory revision, mock interviews, project revision, and behavioral preparation where appropriate.",

            items: {
                type: "object",

                description:
                    "Represents one day of the preparation schedule.",

                properties: {
                    day: {
                        type: "number",

                        description:
                            "Sequential day number beginning from 1."
                    },

                    focus: {
                        type: "string",

                        description:
                            "Primary objective or theme for that day's preparation."
                    },

                    tasks: {
                        type: "array",

                        description:
                            "A list of concrete, actionable tasks to complete during the day. Tasks should be specific and measurable rather than generic.",

                        items: {
                            type: "string",

                            description:
                                "One actionable preparation task."
                        }
                    }
                },

                required: ["day", "focus", "tasks"]
            }
        }
    },

    required: [
        "matchScore",
        "technicalQuestions",
        "behavioralQuestions",
        "skillGaps",
        "preparationPlan"
    ]
};

const interviewSchema = z.fromJSONSchema(interviewJsonSchema)


async function generateInterviewReport({ resume, selfDescription, jobDescription,apiKey }) {
    const client = new GoogleGenAI({
    apiKey
})
    try {
        const prompt = `
You are an expert software engineering interviewer.

Analyze the candidate based ONLY on the information below.

================ RESUME ================
${resume}

================ SELF DESCRIPTION ================
${selfDescription}

================ JOB DESCRIPTION ================
${jobDescription}

Return a JSON object matching the provided schema.


Do not return 0 unless the candidate has almost no relevant qualifications. 
Important:
- Do NOT ask for more information.
- Assume all information above is complete.
- Calculate a realistic match score.
- Generate technical questions specific to the MERN stack and this job.
- Generate behavioral questions.
- Identify missing skills.
- Create a 7-day preparation plan.
`;

        const result = await client.models.generateContent({
            model: "gemini-3.1-flash-lite",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: interviewJsonSchema,
            },
        });

        const response = interviewSchema.parse(JSON.parse(result.text));
        return response
    } catch (err) {
        console.error(err)
    }
}
module.exports = generateInterviewReport
