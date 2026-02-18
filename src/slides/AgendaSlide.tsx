import Slide from '../components/Slide';
import BulletPoint from '../components/BulletPoint';
import { Coffee, GraduationCap, Shield, TrendingUp } from 'lucide-react';

interface AgendaSlideProps {
    isActive: boolean;
}

const AgendaSlide = ({ isActive }: AgendaSlideProps) => (
    <Slide isActive={isActive}>
        <h2 className="text-4xl font-bold mb-12 text-center border-b-2 border-sky-500 pb-4">The Four Pillars</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
            <BulletPoint isActive={isActive} delay="0.1s" className="p-6 rounded-xl bg-slate-800/50 flex items-center gap-4 border border-slate-700/50">
                <div className="bg-blue-500/20 p-3 rounded-lg"><Coffee className="text-blue-400 w-8 h-8" /></div>
                <div className="text-xl">Daily Life &amp; Satisfaction</div>
            </BulletPoint>
            <BulletPoint isActive={isActive} delay="0.2s" className="p-6 rounded-xl bg-slate-800/50 flex items-center gap-4 border border-slate-700/50">
                <div className="bg-purple-500/20 p-3 rounded-lg"><GraduationCap className="text-purple-400 w-8 h-8" /></div>
                <div className="text-xl">Education &amp; Ideology</div>
            </BulletPoint>
            <BulletPoint isActive={isActive} delay="0.3s" className="p-6 rounded-xl bg-slate-800/50 flex items-center gap-4 border border-slate-700/50">
                <div className="bg-red-500/20 p-3 rounded-lg"><Shield className="text-red-400 w-8 h-8" /></div>
                <div className="text-xl">Public Safety</div>
            </BulletPoint>
            <BulletPoint isActive={isActive} delay="0.4s" className="p-6 rounded-xl bg-slate-800/50 flex items-center gap-4 border border-slate-700/50">
                <div className="bg-green-500/20 p-3 rounded-lg"><TrendingUp className="text-green-400 w-8 h-8" /></div>
                <div className="text-xl">The Economy</div>
            </BulletPoint>
        </div>
    </Slide>
);

export default AgendaSlide;
