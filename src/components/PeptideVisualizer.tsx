import { useState, useMemo } from 'react';
import { Play, RotateCcw, ChevronRight, ChevronLeft } from 'lucide-react';
import { Syringe } from './Syringe';
import { Vial } from './Vial';
import { BacteriostaticWater } from './BacteriostaticWater';
import { InstructionPanel } from './InstructionPanel';
import { ReconstitutionCalculator } from './ReconstitutionCalculator';

interface VisualizerConfig {
  totalBacWaterMl: number;
  peptideAmountMg: number;
  drawAmountMl: number;
  desiredDosageMcg: number;
}

function generateSteps(config: VisualizerConfig) {
  const { totalBacWaterMl, peptideAmountMg, drawAmountMl } = config;
  return [
    {
      title: "Prepare Your Workspace",
      description: "Wash hands thoroughly and prepare a clean workspace. Gather your peptide vial, bacteriostatic water, and syringe.",
      syringeY: 100,
      syringeX: 150,
      waterY: 100,
      vialY: 100,
      syringeMl: 0,
      vialMl: 0,
      bacWaterMl: totalBacWaterMl,
      needleInWater: false,
      needleInVial: false,
    },
    {
      title: "Draw Air into Syringe",
      description: "Pull the plunger back to draw air into the syringe equal to the amount of liquid you plan to draw.",
      syringeY: 100,
      syringeX: 150,
      waterY: 100,
      vialY: 100,
      syringeMl: 0,
      vialMl: 0,
      bacWaterMl: totalBacWaterMl,
      needleInWater: false,
      needleInVial: false,
      plungerPull: 30,
    },
    {
      title: "Insert Needle into Water Vial",
      description: "Insert the needle through the rubber stopper of the bacteriostatic water vial.",
      syringeY: 180,
      syringeX: 150,
      waterY: 100,
      vialY: 100,
      syringeMl: 0,
      vialMl: 0,
      bacWaterMl: totalBacWaterMl,
      needleInWater: true,
      needleInVial: false,
      plungerPull: 30,
    },
    {
      title: "Inject Air into Water Vial",
      description: "Push the plunger to inject air into the water vial. This creates positive pressure for easier liquid withdrawal.",
      syringeY: 180,
      syringeX: 150,
      waterY: 100,
      vialY: 100,
      syringeMl: 0,
      vialMl: 0,
      bacWaterMl: totalBacWaterMl,
      needleInWater: true,
      needleInVial: false,
      plungerPull: 0,
    },
    {
      title: "Draw Bacteriostatic Water",
      description: "Invert the vial and slowly pull the plunger to draw the desired amount of bacteriostatic water.",
      syringeY: 180,
      syringeX: 150,
      waterY: 100,
      vialY: 100,
      syringeMl: drawAmountMl,
      vialMl: 0,
      bacWaterMl: totalBacWaterMl - drawAmountMl,
      needleInWater: true,
      needleInVial: false,
      plungerPull: 80,
    },
    {
      title: "Remove from Water Vial",
      description: "Carefully remove the needle from the bacteriostatic water vial.",
      syringeY: 100,
      syringeX: 150,
      waterY: 100,
      vialY: 100,
      syringeMl: drawAmountMl,
      vialMl: 0,
      bacWaterMl: totalBacWaterMl - drawAmountMl,
      needleInWater: false,
      needleInVial: false,
      plungerPull: 80,
    },
    {
      title: "Insert Needle into Peptide Vial",
      description: "Insert the needle through the rubber stopper of the peptide vial. Aim for the side of the vial wall.",
      syringeY: 180,
      syringeX: 450,
      waterY: 100,
      vialY: 100,
      syringeMl: drawAmountMl,
      vialMl: 0,
      bacWaterMl: totalBacWaterMl - drawAmountMl,
      needleInWater: false,
      needleInVial: true,
      plungerPull: 80,
    },
    {
      title: "Reconstitute the Peptide",
      description: "Slowly inject the bacteriostatic water into the peptide vial. Let it run down the side of the vial to avoid damaging the peptide powder.",
      syringeY: 180,
      syringeX: 450,
      waterY: 100,
      vialY: 100,
      syringeMl: 0,
      vialMl: drawAmountMl,
      bacWaterMl: totalBacWaterMl - drawAmountMl,
      needleInWater: false,
      needleInVial: true,
      plungerPull: 0,
    },
    {
      title: "Remove Needle",
      description: "Remove the needle from the peptide vial. Gently swirl (do not shake) the vial to mix the solution.",
      syringeY: 100,
      syringeX: 450,
      waterY: 100,
      vialY: 100,
      syringeMl: 0,
      vialMl: drawAmountMl,
      bacWaterMl: totalBacWaterMl - drawAmountMl,
      needleInWater: false,
      needleInVial: false,
      plungerPull: 0,
    },
    {
      title: "Complete!",
      description: "Your peptide is now reconstituted and ready for use. Store in refrigerator as directed.",
      syringeY: 100,
      syringeX: 150,
      waterY: 100,
      vialY: 100,
      syringeMl: 0,
      vialMl: drawAmountMl,
      bacWaterMl: totalBacWaterMl - drawAmountMl,
      needleInWater: false,
      needleInVial: false,
      plungerPull: 0,
    },
  ];
}

export const PeptideVisualizer = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [config, setConfig] = useState<VisualizerConfig>({
    totalBacWaterMl: 5.0,
    peptideAmountMg: 10,
    drawAmountMl: 2.0,
    desiredDosageMcg: 250,
  });

  const handleCalculatorUpdate = (peptideMg: number, bacWaterMl: number, desiredDosageMcg: number) => {
    setConfig({
      totalBacWaterMl: 5.0,
      peptideAmountMg: peptideMg,
      drawAmountMl: bacWaterMl,
      desiredDosageMcg,
    });
    setCurrentStep(0);
  };

  const steps = useMemo(() => generateSteps(config), [config]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setIsAnimating(false);
      }, 600);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(currentStep - 1);
        setIsAnimating(false);
      }, 600);
    }
  };

  const handleReset = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(0);
      setIsAnimating(false);
    }, 600);
  };

  const handleAutoPlay = () => {
    setIsAnimating(true);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step >= steps.length) {
        clearInterval(interval);
        setIsAnimating(false);
      } else {
        setCurrentStep(step);
      }
    }, 2500);
  };

  const step = steps[currentStep];

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-emerald-500 to-sky-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
            🧪 FREE Calculator
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-4">
            Peptide Reconstitution Calculator
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Peptide vials contain lyophilized (freeze-dried) powder. Use our calculator to accurately prepare and dose your peptide solutions, maximizing potency and reliability for your research needs.
          </p>
        </header>

        <div className="mb-12">
          <ReconstitutionCalculator onCalculate={handleCalculatorUpdate} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
              <div className="relative h-[500px] bg-gradient-to-b from-slate-50 to-white rounded-xl border-2 border-slate-200 overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 600 500">
                  <defs>
                    <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#7dd3fc" />
                      <stop offset="100%" stopColor="#0ea5e9" />
                    </linearGradient>
                    <linearGradient id="peptideGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#c7d2fe" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>

                  <BacteriostaticWater
                    y={step.waterY}
                    fillMl={step.bacWaterMl}
                    totalMl={config.totalBacWaterMl}
                  />

                  <Vial
                    x={450}
                    y={step.vialY}
                    fillMl={step.vialMl}
                    peptideMg={config.peptideAmountMg}
                    label="Peptide"
                  />

                  <Syringe
                    x={step.syringeX}
                    y={step.syringeY}
                    fillMl={step.syringeMl}
                    needleInWater={step.needleInWater}
                    needleInVial={step.needleInVial}
                    plungerPull={step.plungerPull || (step.syringeMl / config.drawAmountMl * 80)}
                    isAnimating={isAnimating}
                  />
                </svg>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="text-center">
                  <div className="text-sm font-semibold text-slate-600 mb-1">Bacteriostatic Water</div>
                  <div className="text-2xl font-bold text-sky-600">{step.bacWaterMl.toFixed(1)} mL</div>
                  <div className="text-xs text-slate-500">of {config.totalBacWaterMl.toFixed(1)} mL</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-slate-600 mb-1">Syringe</div>
                  <div className="text-2xl font-bold text-emerald-600">{step.syringeMl.toFixed(1)} mL</div>
                  <div className="text-xs text-slate-500">drawn</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-slate-600 mb-1">Peptide Vial</div>
                  <div className="text-2xl font-bold text-indigo-600">{step.vialMl.toFixed(1)} mL</div>
                  <div className="text-xs text-slate-500">{config.peptideAmountMg} mg peptide</div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={handlePrevious}
                  disabled={currentStep === 0 || isAnimating}
                  className="flex items-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Previous
                </button>

                <div className="flex gap-3">
                  <button
                    onClick={handleReset}
                    disabled={isAnimating}
                    className="flex items-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium"
                  >
                    <RotateCcw className="w-5 h-5" />
                    Reset
                  </button>
                  <button
                    onClick={handleAutoPlay}
                    disabled={isAnimating || currentStep === steps.length - 1}
                    className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium shadow-lg shadow-emerald-500/30"
                  >
                    <Play className="w-5 h-5" />
                    Auto Play
                  </button>
                </div>

                <button
                  onClick={handleNext}
                  disabled={currentStep === steps.length - 1 || isAnimating}
                  className="flex items-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium"
                >
                  Next
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 flex gap-2">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setIsAnimating(true);
                      setTimeout(() => {
                        setCurrentStep(index);
                        setIsAnimating(false);
                      }, 600);
                    }}
                    className={`flex-1 h-2 rounded-full transition-all ${
                      index === currentStep
                        ? 'bg-emerald-500'
                        : index < currentStep
                        ? 'bg-emerald-300'
                        : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <InstructionPanel
              step={currentStep + 1}
              totalSteps={steps.length}
              title={step.title}
              description={step.description}
            />
          </div>
        </div>

        <div className="mt-12 bg-amber-50 border-2 border-amber-200 rounded-xl p-6">
          <h3 className="text-lg font-bold text-amber-900 mb-3 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Important Safety Information
          </h3>
          <ul className="space-y-2 text-amber-900">
            <li className="flex items-start gap-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>Always maintain sterile technique when handling peptides and reconstitution materials</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>Inject water slowly down the side of the vial to avoid foaming and peptide degradation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>Never shake the vial - gently swirl to mix the solution</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>Store reconstituted peptides in the refrigerator and use within recommended timeframe</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 font-bold">•</span>
              <span>This is for educational purposes only - consult healthcare professionals for medical advice</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
