import Slide from '../components/Slide';
import BulletPoint from '../components/BulletPoint';
import { Siren, ShieldCheck, Cctv } from 'lucide-react';

interface PublicSafetySlideProps {
    isActive: boolean;
}

const PublicSafetySlide = ({ isActive }: PublicSafetySlideProps) => (
    <Slide isActive={isActive}>
        <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 3: Public Safety</div>
        <h2 className="text-4xl font-bold mb-12">Public Safety: The Paradox</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
            <BulletPoint isActive={isActive} delay="0.1s" className="bg-slate-800 p-6 rounded-xl flex flex-col items-center text-center">
                <Siren className="w-12 h-12 text-red-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Media Focus</h3>
                <p className="text-slate-400">Repression, surveillance, and danger. A state where "enemies" are everywhere.</p>
            </BulletPoint>

            <BulletPoint isActive={isActive} delay="0.2s" className="bg-slate-800 p-6 rounded-xl flex flex-col items-center text-center">
                <ShieldCheck className="w-12 h-12 text-green-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Street Reality</h3>
                <p className="text-slate-400">Violent crime is declining. Expats report feeling safer in Moscow than many Western cities.</p>
            </BulletPoint>

            <BulletPoint isActive={isActive} delay="0.3s" className="bg-slate-800 p-6 rounded-xl flex flex-col items-center text-center">
                <Cctv className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">The Trade-off</h3>
                <p className="text-slate-400">Low crime is bought with heavy security. Metal detectors everywhere. Safety from thieves, not the state.</p>
            </BulletPoint>
        </div>
    </Slide>
);

export default PublicSafetySlide;
