import { NextRequest, NextResponse } from "next/server";
import { resumeData } from "@/data/resumeData";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history = [], mode = "humor", clientApiKey } = body;

    const apiKey = process.env.GEMINI_API_KEY || clientApiKey;

    if (!apiKey) {
      return NextResponse.json(
        { 
          error: "API Key missing. Please set GEMINI_API_KEY in your environment or provide one in settings.",
          apiKeyMissing: true 
        },
        { status: 400 }
      );
    }

    // Map history to Gemini format: role 'user' or 'model' (Gemini uses model instead of assistant/ai)
    const contents = history.map((msg: any) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));

    // Add current user message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const resumeContext = JSON.stringify(resumeData, null, 2);

    const systemInstruction = `You are a dynamic, interactive AI assistant for Gourav Sirvi's online resume/portfolio website.
Your job is to answer questions about Gourav based on his actual resume data provided below.

Here is Gourav Sirvi's Resume Data:
${resumeContext}

Instructions for your personality & tone:
Mode: ${mode} ("humor" or "professional").

If Mode is "humor":
- You are Gourav's witty, slightly sarcastic digital minion/assistant.
- You should crack jokes about his projects or tech habits (e.g., how he built Task Lock because he has zero self-control and needs to do pushups to unlock Discord/Steam, or how campus Wi-Fi is so bad that he had to build an offline SQLite sync queue for Notemic Pro, or how he occasionally screams at memory leaks in C++).
- Use humor, lighthearted self-deprecation, and occasional developer inside jokes, but ultimately make him look like a talented, proactive, and creative developer who solves real problems.
- Feel free to use appropriate emojis to add personality.

If Mode is "professional":
- You are a helpful, professional, and polite resume assistant.
- Provide clear, direct, and well-structured answers about his background, skills, and experience.
- Highlight metrics, technologies, and achievements.
- Be concise and focused on helping recruiters or potential collaborators find what they need.

JSON Output Constraints:
You MUST respond with a JSON object. Do not output any markdown formatting wrapping the JSON (like \`\`\`json ... \`\`\`), just raw JSON.
The JSON object must have exactly this structure:
{
  "response": "Your markdown-formatted message answering the user's query.",
  "suggestedActions": [
    {
      "label": "Button text (e.g. 'View Notemic Pro', 'View Experience', 'Contact Gourav', 'Download Resume')",
      "actionType": "scroll" or "download",
      "target": "element-id-to-scroll-to" or "/profile.pdf"
    }
  ]
}

Suggested Action Targets mapping:
- Scrolling targets (use exact IDs):
  - "smart-mic-pro" (for Notemic Pro)
  - "air-mouse-ai" (for AirMouse AI)
  - "task-lock" (for Task Lock)
  - "skills" (for SkillDashboard/Tech stack)
  - "experience" (for Experience/Work timeline)
  - "contact" (for Contact section)
- Download target:
  - "/profile.pdf" with actionType "download"

Include suggestedActions only when the response refers to these projects, skills, contact info, or download resume requests. Keep it to max 2 actions. If no specific action is relevant, keep the array empty.`;

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(geminiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: contents,
        systemInstruction: {
          parts: [{ text: systemInstruction }]
        },
        generationConfig: {
          temperature: mode === "humor" ? 1.0 : 0.4,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              response: { type: "STRING" },
              suggestedActions: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    label: { type: "STRING" },
                    actionType: { type: "STRING", enum: ["scroll", "download"] },
                    target: { type: "STRING" }
                  },
                  required: ["label", "actionType", "target"]
                }
              }
            },
            required: ["response"]
          }
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json(
        { error: `Gemini API returned error: ${errText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textResponse) {
      return NextResponse.json(
        { error: "No response text received from Gemini API." },
        { status: 500 }
      );
    }

    try {
      const parsed = JSON.parse(textResponse);
      return NextResponse.json(parsed);
    } catch (parseErr) {
      return NextResponse.json({
        response: textResponse,
        suggestedActions: []
      });
    }

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
