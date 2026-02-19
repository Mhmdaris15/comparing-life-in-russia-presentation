import Slide from '../components/Slide';
import { Globe } from 'lucide-react';

interface TitleSlideProps {
    isActive: boolean;
}

const TitleSlide = ({ isActive }: TitleSlideProps) => (
    <Slide isActive={isActive}>
        <div className="text-center max-w-4xl">
            <div className="mb-6 flex justify-center">
                <Globe className="w-20 h-20 text-sky-400" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Russia: Daily Life &amp; Economy
            </h1>
            <h2 className="text-2xl md:text-3xl text-slate-400 font-light mb-12">
                Western Media Portrayal <span className="text-sky-400 px-2">vs</span> Reality on the Ground
            </h2>
            <div className="text-lg text-slate-300 mt-8 font-light">
                Muhammad Aris Septanugroho
            </div>
            <div className="text-sm text-slate-500 uppercase tracking-widest mt-4">
                A Toastmasters Presentation
            </div>
        </div>
    </Slide>
);

export default TitleSlide;
