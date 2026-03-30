import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CALCULATORS, ARTICLES } from '../constants';
import { PlanLock } from '../components/PlanLock';
import { AdBanner } from '../components/AdBanner';
import { ArrowLeft, BookOpen, Info } from 'lucide-react';
import { motion } from 'motion/react';

// Import all calculators (to be created)
const BasicCalculator = React.lazy(() => import('../components/calculators/BasicCalculator'));
const ScientificCalculator = React.lazy(() => import('../components/calculators/ScientificCalculator'));
const BMICalculator = React.lazy(() => import('../components/calculators/BMICalculator'));
const AgeCalculator = React.lazy(() => import('../components/calculators/AgeCalculator'));
const EMICalculator = React.lazy(() => import('../components/calculators/EMICalculator'));
const GPACalculator = React.lazy(() => import('../components/calculators/GPACalculator'));
const PercentageCalculator = React.lazy(() => import('../components/calculators/PercentageCalculator'));
const UnitConverter = React.lazy(() => import('../components/calculators/UnitConverter'));
const DiscountCalculator = React.lazy(() => import('../components/calculators/DiscountCalculator'));
const TipCalculator = React.lazy(() => import('../components/calculators/TipCalculator'));
const CurrencyConverter = React.lazy(() => import('../components/calculators/CurrencyConverter'));
const InvestmentCalculator = React.lazy(() => import('../components/calculators/InvestmentCalculator'));
const MortgageCalculator = React.lazy(() => import('../components/calculators/MortgageCalculator'));
const PasswordGenerator = React.lazy(() => import('../components/calculators/PasswordGenerator'));
const BinaryHexConverter = React.lazy(() => import('../components/calculators/BinaryHexConverter'));
const BMRCalculator = React.lazy(() => import('../components/calculators/BMRCalculator'));

const CALCULATOR_COMPONENTS: Record<string, React.ComponentType> = {
  basic: BasicCalculator,
  scientific: ScientificCalculator,
  bmi: BMICalculator,
  age: AgeCalculator,
  emi: EMICalculator,
  gpa: GPACalculator,
  percentage: PercentageCalculator,
  unit: UnitConverter,
  discount: DiscountCalculator,
  tip: TipCalculator,
  currency: CurrencyConverter,
  investment: InvestmentCalculator,
  mortgage: MortgageCalculator,
  password: PasswordGenerator,
  binary: BinaryHexConverter,
  bmr: BMRCalculator,
};

const CalculatorDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const calculator = CALCULATORS.find(c => c.id === id);
  const article = ARTICLES.find(a => a.id === id);

  if (!calculator) return <Navigate to="/calculators" replace />;

  const CalculatorComponent = CALCULATOR_COMPONENTS[calculator.id];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <Link to="/calculators" className="inline-flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-emerald-500 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Calculators
        </Link>
        <Link to={`/articles/${calculator.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-emerald-500 hover:text-emerald-600 transition-colors">
          <BookOpen className="w-4 h-4" /> Read Guide
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 md:p-12 border border-black/5 dark:border-white/10 shadow-xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                <Info className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">{calculator.name}</h1>
                <p className="text-zinc-500 dark:text-zinc-400">{calculator.description}</p>
              </div>
            </div>

            <PlanLock minPlan={calculator.minPlan}>
              <React.Suspense fallback={<div className="h-64 flex items-center justify-center">Loading Calculator...</div>}>
                <CalculatorComponent />
              </React.Suspense>
            </PlanLock>
          </div>

          <AdBanner />
        </div>

        <div className="space-y-8">
          <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl p-8 border border-black/5 dark:border-white/10">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">Quick Guide</h3>
            <div 
              className="text-sm text-zinc-600 dark:text-zinc-400 prose dark:prose-invert prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: article?.content || '' }}
            />
          </div>

          <div className="bg-emerald-500 rounded-3xl p-8 text-white shadow-xl shadow-emerald-500/20">
            <h3 className="text-xl font-bold mb-2">Need Help?</h3>
            <p className="text-sm text-emerald-100 mb-6 leading-relaxed">
              If you're having trouble with this calculator, check out our FAQ or contact support.
            </p>
            <Link to="/contact" className="inline-block px-6 py-2 bg-white text-emerald-500 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalculatorDetail;
