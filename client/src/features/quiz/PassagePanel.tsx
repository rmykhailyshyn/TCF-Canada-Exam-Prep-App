import { useState } from "react";
import { passageImageUrl } from "../../lib/api";

// spec: docs/specs/reading-quiz-ui.md §Layout.3–4 + §Layout.3a–3c — the passage panel shows the
// ORIGINAL passage image only, scrollable independently of the question panel. The OCR'd text that
// used to sit beneath the image now lives in the right-hand question panel (PassageText), so the
// scan gets the full panel width. If the image can't be loaded (missing on disk), the panel shows a
// short note rather than a broken-image placeholder (Behaviour.3c) — the text is unaffected, it is
// in the question panel. Keyed by question id in QuizScreen, so the failed-image state resets when
// the question changes.
type Props = { questionId: number; hasPassage: boolean };

export function PassagePanel({ questionId, hasPassage }: Props): JSX.Element {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="flex h-full flex-col">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
        Passage
      </h2>
      <div className="min-h-0 flex-1 overflow-y-auto rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card sm:p-6">
        {!hasPassage ? (
          <p className="italic text-slate-400">No passage for this question.</p>
        ) : imageFailed ? (
          // Behaviour.3c — no broken-image placeholder; the extracted text is still on the right.
          <p className="italic text-slate-400">
            Original passage image unavailable. The extracted text is shown with
            the question.
          </p>
        ) : (
          <img
            src={passageImageUrl(questionId)}
            alt="Original passage document"
            onError={() => setImageFailed(true)}
            className="w-full rounded-xl border border-slate-200/80"
          />
        )}
      </div>
    </div>
  );
}
