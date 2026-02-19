import Slide from '../components/Slide';
import BulletPoint from '../components/BulletPoint';
import { TrendingDown } from 'lucide-react';

interface EconomyNarrativeSlideProps {
    isActive: boolean;
}

const EconomyNarrativeSlide = ({ isActive }: EconomyNarrativeSlideProps) => (
    <Slide isActive={isActive}>
        <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 4: Economy</div>
        <div className="text-center">
            <TrendingDown className="w-24 h-24 text-red-500 mx-auto mb-6" />
            <h2 className="text-5xl font-bold mb-6">The Narrative: "Collapse"</h2>
            <div className="text-2xl text-slate-300 max-w-3xl mx-auto space-y-4">
                <BulletPoint isActive={isActive} delay="0.1s">Predictions that the economy would be "cut in half."</BulletPoint>
                <BulletPoint isActive={isActive} delay="0.2s">Focus on fleeing Western companies.</BulletPoint>
                <BulletPoint isActive={isActive} delay="0.3s">Expectation of widespread poverty and ruin.</BulletPoint>
            </div>
        </div>
    </Slide>
);

export default EconomyNarrativeSlide;
