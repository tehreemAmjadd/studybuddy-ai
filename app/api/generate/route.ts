import { NextRequest, NextResponse } from "next/server";

// Gemini calls can take a while; allow up to 60s where the host permits it.
export const maxDuration = 60;

const MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash"] as const;

type SummaryLength = "short" | "detailed";

interface GenerateRequest {
  notes: string;
  summaryLength: SummaryLength;
  quizCount: number;
  flashcards: boolean;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface Flashcard {
  term: string;
  definition: string;
}

interface StudyKit {
  summary: string;
  keyPoints: string[];
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
}

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    summary: { type: "STRING" },
    keyPoints: { type: "ARRAY", items: { type: "STRING" } },
    quiz: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          question: { type: "STRING" },
          options: { type: "ARRAY", items: { type: "STRING" } },
          correctIndex: { type: "INTEGER" },
          explanation: { type: "STRING" },
        },
        required: ["question", "options", "correctIndex", "explanation"],
      },
    },
    flashcards: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          term: { type: "STRING" },
          definition: { type: "STRING" },
        },
        required: ["term", "definition"],
      },
    },
  },
  required: ["summary", "keyPoints", "quiz", "flashcards"],
};

function buildPrompt(notes: string, summaryLength: SummaryLength, quizCount: number, wantFlashcards: boolean) {
  const summaryInstruction =
    summaryLength === "short"
      ? "a SHORT summary of about 100-150 words"
      : "a DETAILED summary of about 250-350 words";
  const flashcardInstruction = wantFlashcards
    ? "8 flashcards: each with a key term from the notes and a clear one-or-two-sentence definition."
    : "an EMPTY flashcards array (the user turned flashcards off).";

  return `You are StudyBuddy AI, a friendly study assistant for students.
A student pasted their study notes below. Use ONLY the information in these notes.
Do not invent facts that are not in the notes. If the notes are thin on a point, say so briefly in the summary instead of guessing.

Produce:
1. ${summaryInstruction}, in clear simple language.
2. 5 to 8 key points, each one short sentence taken from the notes.
3. Exactly ${quizCount} multiple-choice questions that test understanding of the notes. Each question has exactly 4 options, exactly one correct answer, and a one-sentence explanation of why the answer is correct. Vary which option (A, B, C or D) is correct — do not always make the first option correct.
4. ${flashcardInstruction}

STUDY NOTES:
"""
${notes}
"""`;
}

async function callGemini(
  model: string,
  apiKey: string,
  prompt: string
): Promise<{ ok: boolean; status: number; json: unknown }> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
      },
    }),
  });
  const json: unknown = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, json };
}

function isValidStudyKit(value: unknown): value is StudyKit {
  if (!value || typeof value !== "object") return false;
  const kit = value as Partial<StudyKit>;
  if (typeof kit.summary !== "string" || kit.summary.trim().length === 0) return false;
  if (!Array.isArray(kit.keyPoints) || !kit.keyPoints.every((p) => typeof p === "string")) return false;
  if (!Array.isArray(kit.quiz) || kit.quiz.length === 0) return false;
  for (const q of kit.quiz as Partial<QuizQuestion>[]) {
    if (!q || typeof q.question !== "string") return false;
    if (!Array.isArray(q.options) || q.options.length !== 4) return false;
    if (typeof q.correctIndex !== "number" || q.correctIndex < 0 || q.correctIndex > 3) return false;
    if (typeof q.explanation !== "string") return false;
  }
  if (!Array.isArray(kit.flashcards)) return false;
  for (const f of kit.flashcards as Partial<Flashcard>[]) {
    if (!f || typeof f.term !== "string" || typeof f.definition !== "string") return false;
  }
  return true;
}

export async function POST(request: NextRequest) {
  let body: GenerateRequest;
  try {
    body = (await request.json()) as GenerateRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const notes = typeof body.notes === "string" ? body.notes.trim() : "";
  const summaryLength: SummaryLength = body.summaryLength === "detailed" ? "detailed" : "short";
  const quizCount = body.quizCount === 10 ? 10 : 5;
  const wantFlashcards = body.flashcards !== false;

  if (notes.length < 50) {
    return NextResponse.json(
      { error: "Your notes are too short. Paste at least a few sentences (about 50 characters) so the AI has something to work with." },
      { status: 400 }
    );
  }
  if (notes.length > 20000) {
    return NextResponse.json(
      { error: "Your notes are too long. Please keep them under 20,000 characters." },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        code: "MISSING_API_KEY",
        error:
          "No Gemini API key is set up yet. Get a free key from Google AI Studio (https://aistudio.google.com), then add GEMINI_API_KEY=your-key to a file named .env.local in the project folder and restart the dev server.",
      },
      { status: 503 }
    );
  }

  const prompt = buildPrompt(notes, summaryLength, quizCount, wantFlashcards);

  let lastError = "";
  for (const model of MODELS) {
    try {
      const { ok, status, json } = await callGemini(model, apiKey, prompt);
      if (!ok) {
        const message =
          json && typeof json === "object" && "error" in json
            ? String((json as { error: { message?: string } }).error?.message ?? "Gemini request failed")
            : `Gemini request failed with status ${status}`;
        lastError = message;
        // Try the next model (e.g. this model may be retired for this key/project).
        continue;
      }
      const text =
        json &&
        typeof json === "object" &&
        "candidates" in json &&
        Array.isArray((json as { candidates: unknown[] }).candidates) &&
        (json as { candidates: { content?: { parts?: { text?: string }[] } }[] }).candidates[0]?.content?.parts?.[0]?.text;
      if (typeof text !== "string" || text.trim().length === 0) {
        lastError = "Gemini returned an empty response.";
        continue;
      }
      let parsed: unknown;
      try {
        parsed = JSON.parse(text);
      } catch {
        lastError = "Gemini returned a response that could not be read. Please try again.";
        continue;
      }
      if (!isValidStudyKit(parsed)) {
        lastError = "Gemini returned an incomplete study kit. Please try again.";
        continue;
      }
      // If the user asked for no flashcards, make sure the array is empty.
      if (!wantFlashcards) parsed.flashcards = [];
      return NextResponse.json(parsed satisfies StudyKit);
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Network error while calling Gemini.";
      continue;
    }
  }

  return NextResponse.json(
    { error: `Could not generate your study kit. ${lastError || "Please try again."}` },
    { status: 502 }
  );
}
