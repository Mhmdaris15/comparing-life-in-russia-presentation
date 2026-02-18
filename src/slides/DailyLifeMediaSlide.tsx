import Slide from '../components/Slide';
import BulletPoint from '../components/BulletPoint';
import { Newspaper } from 'lucide-react';

interface DailyLifeMediaSlideProps {
    isActive: boolean;
}

const DailyLifeMediaSlide = ({ isActive }: DailyLifeMediaSlideProps) => (
    <Slide isActive={isActive}>
        <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 1: Daily Life</div>
        <h2 className="text-5xl font-bold mb-10 text-red-400 flex items-center gap-3">
            <Newspaper className="w-10 h-10" /> Western Media Says...
        </h2>
        <div className="max-w-4xl text-2xl space-y-8 leading-relaxed">
            <BulletPoint isActive={isActive} delay="0.1s">
                "An atmosphere of fear and denunciation." <span className="text-slate-500 text-lg block mt-1">- The Guardian</span>
            </BulletPoint>
            <BulletPoint isActive={isActive} delay="0.2s">
                Reports of bleak existence, shortages, and empty shelves.
            </BulletPoint>
            <BulletPoint isActive={isActive} delay="0.3s">
                Claims that <span className="text-red-400 font-bold">30%</span> of people are too afraid to voice opinions.
            </BulletPoint>
        </div>
    </Slide>
);

export default DailyLifeMediaSlide;
