import { useState, useMemo } from 'react';
import { Calculator, Beaker } from 'lucide-react';

interface CalculatorProps {
  onCalculate: (peptideMg: number, bacWaterMl: number, desiredDosageMcg: number) => void;
}

export const ReconstitutionCalculator = ({ onCalculate }: CalculatorProps) => {
  const [syringeVolume, setSyringeVolume] = useState(1.0);
  const [peptideAmount, setPeptideAmount] = useState(10);
  const [bacWater, setBacWater] = useState(2);
  const [desiredDosage, setDesiredDosage] = useState(250);

  const calculations = useMemo(() => {
    const concentrationMcgPerMl = (peptideAmount * 1000) / bacWater;
    const injectionVolumeMl = desiredDosage / concentrationMcgPerMl;
    const injectionVolumeUnits = injectionVolumeMl * 100;
    const dosesPerVial = Math.floor((peptideAmount * 1000) / desiredDosage);

    return {
      concentrationMcgPerMl,
      injectionVolumeMl,
      injectionVolumeUnits,
      dosesPerVial,
    };
  }, [peptideAmount, bacWater, desiredDosage]);

  const handleUseInVisualizer = () => {
    onCalculate(peptideAmount, bacWater, desiredDosage);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-emerald-100 p-3 rounded-xl">
          <Calculator className="w-6 h-6 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Reconstitution Calculator</h2>
          <p className="text-slate-600 text-sm">Calculate accurate dosing and injection volumes</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Syringe Volume
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[0.3, 0.5, 1.0].map((vol) => (
              <button
                key={vol}
                onClick={() => setSyringeVolume(vol)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  syringeVolume === vol
                    ? 'bg-emerald-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {vol} ml
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Peptide Amount (mg)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[5, 10, 20].map((amount) => (
              <button
                key={amount}
                onClick={() => setPeptideAmount(amount)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  peptideAmount === amount
                    ? 'bg-emerald-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {amount} mg
              </button>
            ))}
          </div>
          <input
            type="number"
            value={peptideAmount}
            onChange={(e) => setPeptideAmount(Number(e.target.value))}
            className="mt-2 w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none"
            min="1"
            max="100"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Bacteriostatic Water (ml)
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 5].map((ml) => (
              <button
                key={ml}
                onClick={() => setBacWater(ml)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  bacWater === ml
                    ? 'bg-emerald-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {ml} ml
              </button>
            ))}
          </div>
          <input
            type="number"
            value={bacWater}
            onChange={(e) => setBacWater(Number(e.target.value))}
            className="mt-2 w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none"
            min="0.5"
            max="10"
            step="0.5"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Desired Dosage (mcg)
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[50, 100, 250, 500].map((dose) => (
              <button
                key={dose}
                onClick={() => setDesiredDosage(dose)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  desiredDosage === dose
                    ? 'bg-emerald-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {dose} mcg
              </button>
            ))}
          </div>
          <input
            type="number"
            value={desiredDosage}
            onChange={(e) => setDesiredDosage(Number(e.target.value))}
            className="mt-2 w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-emerald-500 focus:outline-none"
            min="1"
            max="5000"
          />
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-sky-50 rounded-xl p-6 border-2 border-emerald-200">
          <div className="flex items-center gap-2 mb-4">
            <Beaker className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-bold text-slate-800">Results</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border border-emerald-100">
              <div className="text-sm text-slate-600 mb-1">Concentration</div>
              <div className="text-2xl font-bold text-emerald-600">
                {calculations.concentrationMcgPerMl.toFixed(0)}
              </div>
              <div className="text-xs text-slate-500">mcg/ml</div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-sky-100">
              <div className="text-sm text-slate-600 mb-1">Injection Volume</div>
              <div className="text-2xl font-bold text-sky-600">
                {calculations.injectionVolumeMl.toFixed(3)}
              </div>
              <div className="text-xs text-slate-500">ml ({calculations.injectionVolumeUnits.toFixed(0)} units)</div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-indigo-100">
              <div className="text-sm text-slate-600 mb-1">Doses Per Vial</div>
              <div className="text-2xl font-bold text-indigo-600">
                {calculations.dosesPerVial}
              </div>
              <div className="text-xs text-slate-500">at {desiredDosage} mcg each</div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-amber-100">
              <div className="text-sm text-slate-600 mb-1">Total Volume</div>
              <div className="text-2xl font-bold text-amber-600">
                {bacWater.toFixed(1)}
              </div>
              <div className="text-xs text-slate-500">ml reconstituted</div>
            </div>
          </div>
        </div>

        <button
          onClick={handleUseInVisualizer}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-emerald-500 to-sky-500 text-white rounded-xl hover:from-emerald-600 hover:to-sky-600 transition-all font-bold text-lg shadow-lg shadow-emerald-500/30"
        >
          <Play className="w-5 h-5" />
          Use in Visualizer
        </button>

        <div className="bg-sky-50 border border-sky-200 rounded-lg p-4">
          <h4 className="font-semibold text-sky-900 mb-2 text-sm">Understanding the Calculation</h4>
          <ul className="space-y-1 text-xs text-sky-800">
            <li>• <strong>Concentration:</strong> Total peptide (in mcg) ÷ Total water (in ml)</li>
            <li>• <strong>Injection Volume:</strong> Desired dose (mcg) ÷ Concentration (mcg/ml)</li>
            <li>• <strong>Units:</strong> Most insulin syringes measure in units (1 unit = 0.01 ml)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

function Play(props: { className: string }) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
