import Slide from '../components/Slide';
import BulletPoint from '../components/BulletPoint';

interface ConclusionSlideProps {
    isActive: boolean;
}

const ConclusionSlide = ({ isActive }: ConclusionSlideProps) => (
    <Slide isActive={isActive}>
        <h2 className="text-4xl font-bold mb-6">Conclusion</h2>
        <div className="max-w-3xl text-center space-y-6 text-xl text-slate-300">
            <BulletPoint isActive={isActive} delay="0.1s">The Western narrative of "collapse" and "chaos" is exaggerated.</BulletPoint>
            <BulletPoint isActive={isActive} delay="0.2s">The Russian reality is stable and functional, but costly.</BulletPoint>
            <BulletPoint isActive={isActive} delay="0.3s">Citizens have traded civil liberties for economic stability and physical safety.</BulletPoint>
        </div>
    </Slide>
);

export default ConclusionSlide;
