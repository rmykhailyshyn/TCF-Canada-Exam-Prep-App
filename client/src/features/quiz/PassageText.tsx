// spec: docs/specs/reading-quiz-ui.md §Layout.3a — the OCR'd passage text, shown in the RIGHT
// (question) panel below the question and its options. It sits beside the question it answers, and
// scrolls with the question panel; the original scan stays in the left passage panel.
type Props = { text: string };

export function PassageText({ text }: Props): JSX.Element {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card sm:p-6">
      <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
        Extracted text
      </h2>
      {/* French content → lang="fr" so the browser hyphenates/speaks it correctly. */}
      <p
        lang="fr"
        className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-slate-700"
      >
        {text}
      </p>
    </section>
  );
}
