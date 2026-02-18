import Slide from '../components/Slide';
import BulletPoint from '../components/BulletPoint';
import { MapPin, Quote } from 'lucide-react';

interface DailyLifeRealitySlideProps {
    isActive: boolean;
}

const DailyLifeRealitySlide = ({ isActive }: DailyLifeRealitySlideProps) => (
    <Slide isActive={isActive}>
        <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 1: Daily Life</div>
        <h2 className="text-5xl font-bold mb-10 text-green-400 flex items-center gap-3">
            <MapPin className="w-10 h-10" /> The Reality
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl">
            <div className="space-y-6 text-xl">
                <BulletPoint isActive={isActive} delay="0.1s" className="bg-slate-800 p-6 rounded-lg border-l-4 border-green-500">
                    <h3 className="font-bold text-white mb-2">Life Goes On</h3>
                    <p className="text-slate-300">Shops, parks, and restaurants are open. Western brands have been replaced by domestic substitutes (e.g., "Vkusno i Tochka" for McDonald's).</p>
                </BulletPoint>
                <BulletPoint isActive={isActive} delay="0.2s" className="bg-slate-800 p-6 rounded-lg border-l-4 border-green-500">
                    <h3 className="font-bold text-white mb-2">High Satisfaction</h3>
                    <p className="text-slate-300">Levada Center (2024): <span className="text-green-400 font-bold">54%</span> satisfied with life (record high), only 12% dissatisfied.</p>
                </BulletPoint>
            </div>
            <div className="flex flex-col justify-center space-y-6">
                <BulletPoint isActive={isActive} delay="0.3s">
                    <Quote className="text-slate-600 mb-2 w-8 h-8" />
                    <p className="italic text-2xl text-slate-300">"Walking around Moscow is very exciting... parks are absolutely beautiful."</p>
                    <p className="text-right text-slate-500 mt-2">— Expat Blogger</p>
                </BulletPoint>
                <BulletPoint isActive={isActive} delay="0.4s" className="p-4 bg-yellow-900/30 border border-yellow-700/50 rounded text-yellow-200 text-sm">
                    <span className="font-bold">The Catch:</span> Normalcy exists, but personal freedoms and free speech are indeed shrinking.
                </BulletPoint>
            </div>
        </div>
    </Slide>
);

export default DailyLifeRealitySlide;
