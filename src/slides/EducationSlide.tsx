import Slide from '../components/Slide';
import BulletPoint from '../components/BulletPoint';
import { Mic2, BookOpen } from 'lucide-react';

interface EducationSlideProps {
    isActive: boolean;
}

const EducationSlide = ({ isActive }: EducationSlideProps) => (
    <Slide isActive={isActive}>
        <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 2: Education</div>
        <h2 className="text-4xl font-bold mb-8">Education: Propaganda vs. Infrastructure</h2>

        <div className="flex flex-col md:flex-row w-full max-w-6xl gap-8">
            {/* Left: Media */}
            <BulletPoint isActive={isActive} delay="0.1s" className="flex-1 bg-slate-800/80 p-8 rounded-xl border border-red-500/20">
                <h3 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-2">
                    <Mic2 /> The Narrative
                </h3>
                <ul className="space-y-4 text-lg">
                    <li>• Schools as "Propaganda Machines."</li>
                    <li>• "Militarized" curricula &amp; grenade throwing contests.</li>
                    <li>• Mandatory "Important Conversations" and history rewritten by the state.</li>
                </ul>
            </BulletPoint>

            {/* Right: Reality */}
            <BulletPoint isActive={isActive} delay="0.3s" className="flex-1 bg-slate-800/80 p-8 rounded-xl border border-blue-500/20">
                <h3 className="text-2xl font-bold text-blue-400 mb-4 flex items-center gap-2">
                    <BookOpen /> The Reality
                </h3>
                <ul className="space-y-4 text-lg">
                    <li>• System remains intact: Universal free schooling &amp; <span className="text-blue-400">100% literacy</span>.</li>
                    <li>• Strong focus on STEM and Humanities continues.</li>
                    <li className="text-slate-400 italic">BUT: New ideological layer is real. "Wars are won by schoolteachers" - Putin.</li>
                </ul>
            </BulletPoint>
        </div>
    </Slide>
);

export default EducationSlide;
