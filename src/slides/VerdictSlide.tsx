import Slide from '../components/Slide';
import BulletPoint from '../components/BulletPoint';

interface VerdictSlideProps {
    isActive: boolean;
}

const VerdictSlide = ({ isActive }: VerdictSlideProps) => (
    <Slide isActive={isActive}>
        <h2 className="text-5xl font-bold mb-12">The Verdict</h2>
        <div className="flex flex-col gap-6 max-w-4xl w-full text-xl">
            <BulletPoint isActive={isActive} delay="0.1s" className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-lg border border-slate-700">
                <span className="font-bold text-sky-400">Media Focus:</span> Primarily on the <span className="text-white font-bold">Political Reality</span> (Repression, War, Isolation).
            </BulletPoint>
            <BulletPoint isActive={isActive} delay="0.2s" className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-lg border border-slate-700">
                <span className="font-bold text-green-400">Lived Experience:</span> Primarily on the <span className="text-white font-bold">Physical Reality</span> (Safety, Consumption, Routine).
            </BulletPoint>
            <BulletPoint isActive={isActive} delay="0.4s" className="mt-8 text-center">
                <p className="text-3xl font-serif italic text-slate-300">
                    "A nation of high security and economic resilience, but tightening ideological control."
                </p>
            </BulletPoint>
        </div>
    </Slide>
);

export default VerdictSlide;
