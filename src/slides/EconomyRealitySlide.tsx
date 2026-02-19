import Slide from '../components/Slide';
import BulletPoint from '../components/BulletPoint';
import { TrendingUp } from 'lucide-react';

interface EconomyRealitySlideProps {
    isActive: boolean;
}

const EconomyRealitySlide = ({ isActive }: EconomyRealitySlideProps) => (
    <Slide isActive={isActive}>
        <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 4: Economy</div>
        <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
            <TrendingUp className="text-green-400" /> The Reality: Resilience
        </h2>
        <div className="w-full max-w-5xl">
            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                <BulletPoint isActive={isActive} delay="0.1s" className="bg-slate-800 p-4 rounded text-center">
                    <div className="text-3xl font-bold text-green-400">+3.6%</div>
                    <div className="text-sm text-slate-400">GDP Growth (2023)</div>
                </BulletPoint>
                <BulletPoint isActive={isActive} delay="0.2s" className="bg-slate-800 p-4 rounded text-center">
                    <div className="text-3xl font-bold text-green-400">9th</div>
                    <div className="text-sm text-slate-400">Largest Economy</div>
                </BulletPoint>
                <BulletPoint isActive={isActive} delay="0.3s" className="bg-slate-800 p-4 rounded text-center">
                    <div className="text-3xl font-bold text-green-400">2-3%</div>
                    <div className="text-sm text-slate-400">Unemployment</div>
                </BulletPoint>
            </div>

            {/* Analysis */}
            <BulletPoint isActive={isActive} delay="0.4s" className="bg-slate-800/50 p-6 rounded-xl border-l-4 border-yellow-500">
                <h3 className="text-xl font-bold text-yellow-400 mb-2">But it's not all rosy...</h3>
                <p className="mb-2">The economy didn't collapse, but it is overheating.</p>
                <ul className="list-disc list-inside text-slate-300">
                    <li>Inflation is real: Food prices up <span className="text-red-400">~19%</span> (2024-2026).</li>
                    <li>Sales tax (VAT) raised to pay for the war.</li>
                    <li>Spending power is shrinking despite growth.</li>
                </ul>
            </BulletPoint>
        </div>
    </Slide>
);

export default EconomyRealitySlide;
