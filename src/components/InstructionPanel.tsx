interface InstructionPanelProps {
  step: number;
  totalSteps: number;
  title: string;
  description: string;
}

export const InstructionPanel = ({ step, totalSteps, title, description }: InstructionPanelProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200 sticky top-8">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            Step {step} of {totalSteps}
          </span>
          <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold">
            {Math.round((step / totalSteps) * 100)}%
          </div>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-500"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
        <p className="text-slate-600 leading-relaxed text-lg">{description}</p>
      </div>

      <div className="mt-8 pt-8 border-t border-slate-200">
        <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wide">
          Key Tips
        </h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3 text-sm text-slate-600">
            <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Work in a clean, sanitized environment</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-slate-600">
            <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Use slow, controlled movements</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-slate-600">
            <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Check measurements carefully</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-slate-600">
            <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Allow peptide to dissolve naturally</span>
          </li>
        </ul>
      </div>

      <div className="mt-8 p-4 bg-slate-50 rounded-lg border border-slate-200">
        <p className="text-xs text-slate-600 leading-relaxed">
          <strong className="text-slate-700">Disclaimer:</strong> This visualization is for educational purposes only.
          Always consult with qualified healthcare professionals before handling or administering any peptides or medications.
        </p>
      </div>
    </div>
  );
};
