"use client";

import { useRef, useState, type ReactNode } from "react";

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

/* Inline SVG icons (stroke style, currentColor) — no emojis in the UI. */
function Icon({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function BookIcon() {
  return (
    <Icon>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </Icon>
  );
}

function SparkleIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.1 6.1L20 10l-5.9 1.9L12 18l-2.1-6.1L4 10l5.9-1.9L12 2z" />
      <path d="M19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <Icon>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m17 8-5-5-5 5" />
      <path d="M12 3v12" />
    </Icon>
  );
}

function FileTextIcon() {
  return (
    <Icon>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
      <path d="M10 9H8" />
    </Icon>
  );
}

function XIcon() {
  return (
    <Icon>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </Icon>
  );
}

function CopyIcon() {
  return (
    <Icon>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </Icon>
  );
}

function CheckIcon() {
  return (
    <Icon>
      <path d="M20 6 9 17l-5-5" />
    </Icon>
  );
}

function CheckCircleIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  );
}

function XCircleIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </Icon>
  );
}

function HelpCircleIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </Icon>
  );
}

function LayersIcon() {
  return (
    <Icon>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </Icon>
  );
}

function KeyIcon() {
  return (
    <Icon>
      <circle cx="8" cy="15" r="4.5" />
      <path d="m11.2 11.8 8.3-8.3" />
      <path d="m16 7 2.5 2.5" />
      <path d="m19 4 2 2" />
    </Icon>
  );
}

function AlertIcon() {
  return (
    <Icon>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </Icon>
  );
}

function ArrowRightIcon() {
  return (
    <Icon>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </Icon>
  );
}

function ArrowLeftIcon() {
  return (
    <Icon>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </Icon>
  );
}

function RefreshIcon() {
  return (
    <Icon>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </Icon>
  );
}

function TrophyIcon() {
  return (
    <Icon>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </Icon>
  );
}

const SAMPLE_NOTES = `Photosynthesis is the process by which green plants, algae and some bacteria convert light energy into chemical energy stored in glucose. It takes place mainly in the leaves, inside organelles called chloroplasts. Chlorophyll, the green pigment in chloroplasts, absorbs sunlight, mostly blue and red light, and reflects green light — which is why plants look green.

Photosynthesis has two main stages. The light-dependent reactions take place in the thylakoid membranes of the chloroplast. Light energy splits water molecules (photolysis), releasing oxygen gas, protons and electrons. The electrons move through an electron transport chain, producing ATP and NADPH, the energy carriers of the cell.

The second stage is the Calvin cycle, also called the light-independent reactions, which takes place in the stroma of the chloroplast. Carbon dioxide from the air is fixed into an organic molecule using the ATP and NADPH from the first stage. The cycle produces G3P, a three-carbon sugar, and after two turns of the cycle one molecule of glucose is formed.

The overall word equation is: carbon dioxide + water —(light energy, chlorophyll)→ glucose + oxygen. The balanced chemical equation is 6CO2 + 6H2O → C6H12O6 + 6O2.

Several factors affect the rate of photosynthesis: light intensity, carbon dioxide concentration, temperature and water availability. As light intensity increases, the rate increases until another factor becomes limiting. The optimum temperature for most plants is around 25–35°C; above this, enzymes denature and the rate falls. Without enough water, stomata close, carbon dioxide cannot enter, and photosynthesis slows down.`;

const LETTERS = ["A", "B", "C", "D"];

export default function Home() {
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState("");
  const [summaryLength, setSummaryLength] = useState<"short" | "detailed">("short");
  const [quizCount, setQuizCount] = useState<5 | 10>(5);
  const [wantFlashcards, setWantFlashcards] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [missingKey, setMissingKey] = useState(false);
  const [kit, setKit] = useState<StudyKit | null>(null);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [quizDone, setQuizDone] = useState(false);

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const notesReady = notes.trim().length >= 50;

  function loadSample() {
    setNotes(SAMPLE_NOTES);
    setFileName("Sample notes: Photosynthesis");
    setError("");
    setMissingKey(false);
  }

  function handleFile(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? "");
      if (text.length > 20000) {
        setError("That file is too long. Please keep your notes under 20,000 characters.");
        return;
      }
      setNotes(text);
      setFileName(file.name);
      setError("");
      setMissingKey(false);
    };
    reader.onerror = () => setError("Could not read that file. Please try a .txt or .md file.");
    reader.readAsText(file);
  }

  async function generate() {
    if (!notesReady || loading) return;
    setLoading(true);
    setError("");
    setMissingKey(false);
    setKit(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes, summaryLength, quizCount, flashcards: wantFlashcards }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data?.code === "MISSING_API_KEY") {
          setMissingKey(true);
          setError(data.error ?? "No Gemini API key is set up yet.");
        } else {
          setError(data?.error ?? "Something went wrong. Please try again.");
        }
        return;
      }
      const newKit = data as StudyKit;
      setKit(newKit);
      setQuizIndex(0);
      setSelected(null);
      setAnswers(new Array(newKit.quiz.length).fill(null));
      setQuizDone(false);
      setCardIndex(0);
      setFlipped(false);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  function pickAnswer(index: number) {
    if (selected !== null || !kit) return;
    setSelected(index);
    setAnswers((prev) => {
      const next = [...prev];
      next[quizIndex] = index;
      return next;
    });
  }

  function nextQuestion() {
    if (!kit) return;
    if (quizIndex + 1 < kit.quiz.length) {
      setQuizIndex(quizIndex + 1);
      setSelected(null);
    } else {
      setQuizDone(true);
    }
  }

  function retakeQuiz() {
    if (!kit) return;
    setQuizIndex(0);
    setSelected(null);
    setAnswers(new Array(kit.quiz.length).fill(null));
    setQuizDone(false);
  }

  function score() {
    if (!kit) return 0;
    return kit.quiz.reduce((total, q, i) => total + (answers[i] === q.correctIndex ? 1 : 0), 0);
  }

  async function copyText(text: string, which: "summary" | "all") {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "summary") {
        setCopiedSummary(true);
        setTimeout(() => setCopiedSummary(false), 2000);
      } else {
        setCopiedAll(true);
        setTimeout(() => setCopiedAll(false), 2000);
      }
    } catch {
      setError("Copy did not work in this browser — you can select the text and copy it manually.");
    }
  }

  function copyWholeKit() {
    if (!kit) return;
    const lines: string[] = [`# StudyBuddy AI — Study Kit`, ``, `## Summary`, kit.summary, ``, `## Key points`];
    kit.keyPoints.forEach((p) => lines.push(`- ${p}`));
    lines.push(``, `## Quiz`);
    kit.quiz.forEach((q, i) => {
      lines.push(``, `${i + 1}. ${q.question}`);
      q.options.forEach((opt, j) => lines.push(`   ${LETTERS[j]}. ${opt}`));
      lines.push(`   Answer: ${LETTERS[q.correctIndex]} — ${q.explanation}`);
    });
    if (kit.flashcards.length > 0) {
      lines.push(``, `## Flashcards`);
      kit.flashcards.forEach((f) => lines.push(`- ${f.term}: ${f.definition}`));
    }
    copyText(lines.join("\n"), "all");
  }

  const currentQuestion = kit?.quiz[quizIndex];

  return (
    <main className="page">
      <header className="hero reveal reveal-1">
        <div className="logo">
          <BookIcon /> StudyBuddy AI
        </div>
        <h1>Turn your notes into a study kit.</h1>
        <p className="subtitle">
          Paste your study notes and AI writes a summary, builds a quiz and makes flashcards —
          so you can revise faster and test yourself.
        </p>
        <div className="hero-chips">
          <span className="chip">
            <FileTextIcon /> Smart summary
          </span>
          <span className="chip">
            <HelpCircleIcon /> Interactive quiz
          </span>
          <span className="chip">
            <LayersIcon /> Flashcards
          </span>
        </div>
      </header>

      <section className="card input-card reveal reveal-2">
        <label className="label" htmlFor="notes">
          Your study notes
        </label>
        <textarea
          id="notes"
          className="textarea"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Paste your notes here — a chapter, lecture notes, a revision sheet… (at least a few sentences)"
          rows={10}
        />
        <div className="input-row">
          <span className="char-count">
            {notes.length.toLocaleString()} / 20,000 characters
            {fileName ? ` · ${fileName}` : ""}
          </span>
          <div className="input-actions">
            <button type="button" className="btn btn-ghost" onClick={() => fileInputRef.current?.click()}>
              <UploadIcon /> Upload .txt / .md
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,text/plain,text/markdown"
              hidden
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <button type="button" className="btn btn-ghost" onClick={loadSample}>
              <FileTextIcon /> Try sample notes
            </button>
            {notes && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setNotes("");
                  setFileName("");
                }}
              >
                <XIcon /> Clear
              </button>
            )}
          </div>
        </div>

        <div className="options">
          <fieldset className="option-group">
            <legend>Summary length</legend>
            <label>
              <input
                type="radio"
                name="summaryLength"
                checked={summaryLength === "short"}
                onChange={() => setSummaryLength("short")}
              />
              Short
            </label>
            <label>
              <input
                type="radio"
                name="summaryLength"
                checked={summaryLength === "detailed"}
                onChange={() => setSummaryLength("detailed")}
              />
              Detailed
            </label>
          </fieldset>

          <fieldset className="option-group">
            <legend>Quiz questions</legend>
            <label>
              <input
                type="radio"
                name="quizCount"
                checked={quizCount === 5}
                onChange={() => setQuizCount(5)}
              />
              5 questions
            </label>
            <label>
              <input
                type="radio"
                name="quizCount"
                checked={quizCount === 10}
                onChange={() => setQuizCount(10)}
              />
              10 questions
            </label>
          </fieldset>

          <label className="option-check">
            <input
              type="checkbox"
              checked={wantFlashcards}
              onChange={(e) => setWantFlashcards(e.target.checked)}
            />
            Include flashcards
          </label>
        </div>

        <button type="button" className="btn btn-primary btn-generate" onClick={generate} disabled={!notesReady || loading}>
          {loading ? (
            <>
              <span className="spinner" aria-hidden="true" />
              <span>Generating your study kit…</span>
            </>
          ) : (
            <>
              <SparkleIcon />
              <span>Generate my study kit</span>
            </>
          )}
        </button>
        {!notesReady && notes.trim().length > 0 && (
          <p className="hint">Add a little more — at least a few sentences — so the AI has something to work with.</p>
        )}
        {loading && <p className="hint">Reading your notes, writing the summary, quiz and flashcards… this takes about 10–20 seconds.</p>}
      </section>

      {error && !missingKey && (
        <section className="card error-card reveal" role="alert">
          <strong>
            <AlertIcon /> Something went wrong
          </strong>
          <p>{error}</p>
        </section>
      )}

      {missingKey && (
        <section className="card setup-card reveal" role="alert">
          <strong>
            <KeyIcon /> A free Gemini API key is needed
          </strong>
          <p>{error}</p>
          <ol>
            <li>
              Go to{" "}
              <a href="https://aistudio.google.com" target="_blank" rel="noreferrer">
                Google AI Studio
              </a>{" "}
              and click <strong>Get API key</strong> — it is free.
            </li>
            <li>
              In the project folder, create a file named <code>.env.local</code> with this line:
              <br />
              <code>GEMINI_API_KEY=paste-your-key-here</code>
            </li>
            <li>
              Restart the dev server (<code>npm run dev</code>) and generate again.
            </li>
          </ol>
          <p className="hint">Your key stays on the server — it is never sent to the browser.</p>
        </section>
      )}

      {kit && (
        <div ref={resultsRef} className="results reveal reveal-3">
          <section className="card">
            <div className="section-head">
              <h2 className="section-title">
                <FileTextIcon /> Summary
              </h2>
              <button type="button" className="btn btn-ghost" onClick={() => copyText(kit.summary, "summary")}>
                {copiedSummary ? (
                  <>
                    <CheckIcon /> Copied
                  </>
                ) : (
                  <>
                    <CopyIcon /> Copy summary
                  </>
                )}
              </button>
            </div>
            <p className="summary-text">{kit.summary}</p>
            <h3>Key points</h3>
            <ul className="key-points">
              {kit.keyPoints.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </section>

          <section className="card">
            <div className="section-head">
              <h2 className="section-title">
                <HelpCircleIcon /> Quiz
              </h2>
              <button type="button" className="btn btn-ghost" onClick={retakeQuiz}>
                <RefreshIcon /> Retake
              </button>
            </div>
            {!quizDone && currentQuestion ? (
              <div className="quiz">
                <p className="quiz-progress">
                  Question {quizIndex + 1} of {kit.quiz.length}
                </p>
                <p className="quiz-question">{currentQuestion.question}</p>
                <div className="quiz-options">
                  {currentQuestion.options.map((option, i) => {
                    const isCorrect = i === currentQuestion.correctIndex;
                    const isPicked = i === selected;
                    let cls = "quiz-option";
                    if (selected !== null) {
                      if (isCorrect) cls += " correct";
                      else if (isPicked) cls += " wrong";
                      else cls += " dim";
                    }
                    return (
                      <button key={i} type="button" className={cls} onClick={() => pickAnswer(i)} disabled={selected !== null}>
                        <span className="quiz-letter">{LETTERS[i]}</span> {option}
                      </button>
                    );
                  })}
                </div>
                {selected !== null && (
                  <div className="quiz-feedback">
                    {selected === currentQuestion.correctIndex ? (
                      <p className="feedback-line ok">
                        <CheckCircleIcon /> Correct!
                      </p>
                    ) : (
                      <p className="feedback-line no">
                        <XCircleIcon /> Not quite — the answer is {LETTERS[currentQuestion.correctIndex]}.
                      </p>
                    )}
                    <p className="quiz-explanation">{currentQuestion.explanation}</p>
                    <button type="button" className="btn btn-primary" onClick={nextQuestion}>
                      {quizIndex + 1 < kit.quiz.length ? (
                        <>
                          Next question <ArrowRightIcon />
                        </>
                      ) : (
                        "See my score"
                      )}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="quiz-score">
                <p className="score-big">
                  {score()} / {kit.quiz.length}
                </p>
                <p>
                  {score() === kit.quiz.length ? (
                    <span className="score-line">
                      <TrophyIcon /> Perfect score — you know this topic!
                    </span>
                  ) : score() >= kit.quiz.length / 2 ? (
                    "Good work — review the ones you missed and try again."
                  ) : (
                    "Keep going — read the summary again and retake the quiz."
                  )}
                </p>
                <button type="button" className="btn btn-primary" onClick={retakeQuiz}>
                  <RefreshIcon /> Retake quiz
                </button>
              </div>
            )}
          </section>

          {kit.flashcards.length > 0 && (
            <section className="card">
              <h2 className="section-title">
                <LayersIcon /> Flashcards
              </h2>
              <p className="hint">Click the card to flip it.</p>
              <div className="flashcard-scene">
                <button
                  type="button"
                  className={`flashcard ${flipped ? "flipped" : ""}`}
                  onClick={() => setFlipped(!flipped)}
                  aria-label="Flip flashcard"
                >
                  <span className="flashcard-inner">
                    <span className="flashcard-face flashcard-front">
                      <span className="flashcard-tag">TERM</span>
                      {kit.flashcards[cardIndex].term}
                    </span>
                    <span className="flashcard-face flashcard-back">
                      <span className="flashcard-tag">DEFINITION</span>
                      {kit.flashcards[cardIndex].definition}
                    </span>
                  </span>
                </button>
              </div>
              <div className="flashcard-nav">
                <button
                  type="button"
                  className="btn btn-ghost"
                  disabled={cardIndex === 0}
                  onClick={() => {
                    setCardIndex(cardIndex - 1);
                    setFlipped(false);
                  }}
                >
                  <ArrowLeftIcon /> Previous
                </button>
                <span>
                  Card {cardIndex + 1} of {kit.flashcards.length}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  disabled={cardIndex === kit.flashcards.length - 1}
                  onClick={() => {
                    setCardIndex(cardIndex + 1);
                    setFlipped(false);
                  }}
                >
                  Next <ArrowRightIcon />
                </button>
              </div>
            </section>
          )}

          <button type="button" className="btn btn-primary btn-copy-all" onClick={copyWholeKit}>
            {copiedAll ? (
              <>
                <CheckIcon /> Copied whole kit
              </>
            ) : (
              <>
                <CopyIcon /> Copy the whole study kit
              </>
            )}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setKit(null);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <RefreshIcon /> Start over with new notes
          </button>
        </div>
      )}

      <footer className="footer">
        <p>
          Built with Next.js + the Google Gemini API. Your notes are sent to Gemini to generate the
          summary, quiz and flashcards — your API key stays on the server and is never sent to the
          browser.
        </p>
      </footer>
    </main>
  );
}
