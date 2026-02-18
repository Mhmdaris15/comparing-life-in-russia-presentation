import React, { useState, useEffect } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Globe,
    Coffee,
    GraduationCap,
    Shield,
    TrendingUp,
    Newspaper,
    MapPin,
    Mic2,
    BookOpen,
    Siren,
    ShieldCheck,
    Cctv,
    TrendingDown,
    MessageCircle,
    Quote
} from 'lucide-react';

// --- Helper Components ---

const Slide = ({ isActive, children }) => (
    <div
        className={`absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center p-8 transition-all duration-700 ease-in-out transform ${isActive ? 'opacity-100 scale-100 z-10 visible' : 'opacity-0 scale-95 z-0 invisible'
            }`}
    >
        {children}
    </div>
);

const BulletPoint = ({ children, delay, isActive, className = "" }) => (
    <div
        className={`transition-all duration-700 ease-out transform ${className} ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        style={{ transitionDelay: isActive ? delay : '0s' }}
    >
        {children}
    </div>
);

// --- Main Application ---

export default function App() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = 11;

    // Keyboard Navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                prevSlide();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentSlide]);

    const nextSlide = () => setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
    const prevSlide = () => setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));

    // Progress Percentage
    const progress = ((currentSlide + 1) / totalSlides) * 100;

    return (
        <div className="relative w-full h-screen bg-slate-900 text-slate-50 overflow-hidden font-sans selection:bg-sky-500/30">

            {/* Styles for Google Fonts */}
            <style>
                {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=Merriweather:ital,wght@0,700;1,400&display=swap');
          body { font-family: 'Inter', sans-serif; }
          h1, h2, h3 { font-family: 'Merriweather', serif; }
        `}
            </style>

            {/* Progress Bar */}
            <div className="fixed bottom-0 left-0 w-full h-1.5 bg-white/10 z-50">
                <div
                    className="h-full bg-sky-400 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Slide Counter */}
            <div className="fixed bottom-10 left-8 text-slate-400 z-50 font-mono text-sm">
                {currentSlide + 1} / {totalSlides}
            </div>

            {/* Navigation Buttons */}
            <button
                onClick={prevSlide}
                className="fixed bottom-8 right-20 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all z-50 disabled:opacity-30"
                disabled={currentSlide === 0}
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={nextSlide}
                className="fixed bottom-8 right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all z-50 disabled:opacity-30"
                disabled={currentSlide === totalSlides - 1}
            >
                <ChevronRight size={24} />
            </button>

            {/* --- SLIDES --- */}

            <div className="w-full h-full relative">

                {/* SLIDE 1: Title */}
                <Slide isActive={currentSlide === 0}>
                    <div className="text-center max-w-4xl">
                        <div className="mb-6 flex justify-center">
                            <Globe className="w-20 h-20 text-sky-400" />
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Russia: Daily Life & Economy
                        </h1>
                        <h2 className="text-2xl md:text-3xl text-slate-400 font-light mb-12">
                            Western Media Portrayal <span className="text-sky-400 px-2">vs</span> Reality on the Ground
                        </h2>
                        <div className="text-sm text-slate-500 uppercase tracking-widest mt-12">
                            A Toastmasters Presentation
                        </div>
                    </div>
                </Slide>

                {/* SLIDE 2: Agenda */}
                <Slide isActive={currentSlide === 1}>
                    <h2 className="text-4xl font-bold mb-12 text-center border-b-2 border-sky-500 pb-4">The Four Pillars</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
                        <BulletPoint isActive={currentSlide === 1} delay="0.1s" className="p-6 rounded-xl bg-slate-800/50 flex items-center gap-4 border border-slate-700/50">
                            <div className="bg-blue-500/20 p-3 rounded-lg"><Coffee className="text-blue-400 w-8 h-8" /></div>
                            <div className="text-xl">Daily Life & Satisfaction</div>
                        </BulletPoint>
                        <BulletPoint isActive={currentSlide === 1} delay="0.2s" className="p-6 rounded-xl bg-slate-800/50 flex items-center gap-4 border border-slate-700/50">
                            <div className="bg-purple-500/20 p-3 rounded-lg"><GraduationCap className="text-purple-400 w-8 h-8" /></div>
                            <div className="text-xl">Education & Ideology</div>
                        </BulletPoint>
                        <BulletPoint isActive={currentSlide === 1} delay="0.3s" className="p-6 rounded-xl bg-slate-800/50 flex items-center gap-4 border border-slate-700/50">
                            <div className="bg-red-500/20 p-3 rounded-lg"><Shield className="text-red-400 w-8 h-8" /></div>
                            <div className="text-xl">Public Safety</div>
                        </BulletPoint>
                        <BulletPoint isActive={currentSlide === 1} delay="0.4s" className="p-6 rounded-xl bg-slate-800/50 flex items-center gap-4 border border-slate-700/50">
                            <div className="bg-green-500/20 p-3 rounded-lg"><TrendingUp className="text-green-400 w-8 h-8" /></div>
                            <div className="text-xl">The Economy</div>
                        </BulletPoint>
                    </div>
                </Slide>

                {/* SLIDE 3: Daily Life (Media) */}
                <Slide isActive={currentSlide === 2}>
                    <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 1: Daily Life</div>
                    <h2 className="text-5xl font-bold mb-10 text-red-400 flex items-center gap-3">
                        <Newspaper className="w-10 h-10" /> Western Media Says...
                    </h2>
                    <div className="max-w-4xl text-2xl space-y-8 leading-relaxed">
                        <BulletPoint isActive={currentSlide === 2} delay="0.1s">
                            "An atmosphere of fear and denunciation." <span className="text-slate-500 text-lg block mt-1">- The Guardian</span>
                        </BulletPoint>
                        <BulletPoint isActive={currentSlide === 2} delay="0.2s">
                            Reports of bleak existence, shortages, and empty shelves.
                        </BulletPoint>
                        <BulletPoint isActive={currentSlide === 2} delay="0.3s">
                            Claims that <span className="text-red-400 font-bold">30%</span> of people are too afraid to voice opinions.
                        </BulletPoint>
                    </div>
                </Slide>

                {/* SLIDE 4: Daily Life (Reality) */}
                <Slide isActive={currentSlide === 3}>
                    <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 1: Daily Life</div>
                    <h2 className="text-5xl font-bold mb-10 text-green-400 flex items-center gap-3">
                        <MapPin className="w-10 h-10" /> The Reality
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl">
                        <div className="space-y-6 text-xl">
                            <BulletPoint isActive={currentSlide === 3} delay="0.1s" className="bg-slate-800 p-6 rounded-lg border-l-4 border-green-500">
                                <h3 className="font-bold text-white mb-2">Life Goes On</h3>
                                <p className="text-slate-300">Shops, parks, and restaurants are open. Western brands have been replaced by domestic substitutes (e.g., "Vkusno i Tochka" for McDonald's).</p>
                            </BulletPoint>
                            <BulletPoint isActive={currentSlide === 3} delay="0.2s" className="bg-slate-800 p-6 rounded-lg border-l-4 border-green-500">
                                <h3 className="font-bold text-white mb-2">High Satisfaction</h3>
                                <p className="text-slate-300">Levada Center (2024): <span className="text-green-400 font-bold">54%</span> satisfied with life (record high), only 12% dissatisfied.</p>
                            </BulletPoint>
                        </div>
                        <div className="flex flex-col justify-center space-y-6">
                            <BulletPoint isActive={currentSlide === 3} delay="0.3s">
                                <Quote className="text-slate-600 mb-2 w-8 h-8" />
                                <p className="italic text-2xl text-slate-300">"Walking around Moscow is very exciting... parks are absolutely beautiful."</p>
                                <p className="text-right text-slate-500 mt-2">— Expat Blogger</p>
                            </BulletPoint>
                            <BulletPoint isActive={currentSlide === 3} delay="0.4s" className="p-4 bg-yellow-900/30 border border-yellow-700/50 rounded text-yellow-200 text-sm">
                                <span className="font-bold">The Catch:</span> Normalcy exists, but personal freedoms and free speech are indeed shrinking.
                            </BulletPoint>
                        </div>
                    </div>
                </Slide>

                {/* SLIDE 5: Education */}
                <Slide isActive={currentSlide === 4}>
                    <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 2: Education</div>
                    <h2 className="text-4xl font-bold mb-8">Education: Propaganda vs. Infrastructure</h2>

                    <div className="flex flex-col md:flex-row w-full max-w-6xl gap-8">
                        {/* Left: Media */}
                        <BulletPoint isActive={currentSlide === 4} delay="0.1s" className="flex-1 bg-slate-800/80 p-8 rounded-xl border border-red-500/20">
                            <h3 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-2">
                                <Mic2 /> The Narrative
                            </h3>
                            <ul className="space-y-4 text-lg">
                                <li>• Schools as "Propaganda Machines."</li>
                                <li>• "Militarized" curricula & grenade throwing contests.</li>
                                <li>• Mandatory "Important Conversations" and history rewritten by the state.</li>
                            </ul>
                        </BulletPoint>

                        {/* Right: Reality */}
                        <BulletPoint isActive={currentSlide === 4} delay="0.3s" className="flex-1 bg-slate-800/80 p-8 rounded-xl border border-blue-500/20">
                            <h3 className="text-2xl font-bold text-blue-400 mb-4 flex items-center gap-2">
                                <BookOpen /> The Reality
                            </h3>
                            <ul className="space-y-4 text-lg">
                                <li>• System remains intact: Universal free schooling & <span className="text-blue-400">100% literacy</span>.</li>
                                <li>• Strong focus on STEM and Humanities continues.</li>
                                <li className="text-slate-400 italic">BUT: New ideological layer is real. "Wars are won by schoolteachers" - Putin.</li>
                            </ul>
                        </BulletPoint>
                    </div>
                </Slide>

                {/* SLIDE 6: Public Safety */}
                <Slide isActive={currentSlide === 5}>
                    <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 3: Public Safety</div>
                    <h2 className="text-4xl font-bold mb-12">Public Safety: The Paradox</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
                        <BulletPoint isActive={currentSlide === 5} delay="0.1s" className="bg-slate-800 p-6 rounded-xl flex flex-col items-center text-center">
                            <Siren className="w-12 h-12 text-red-400 mb-4" />
                            <h3 className="text-xl font-bold mb-2">Media Focus</h3>
                            <p className="text-slate-400">Repression, surveillance, and danger. A state where "enemies" are everywhere.</p>
                        </BulletPoint>

                        <BulletPoint isActive={currentSlide === 5} delay="0.2s" className="bg-slate-800 p-6 rounded-xl flex flex-col items-center text-center">
                            <ShieldCheck className="w-12 h-12 text-green-400 mb-4" />
                            <h3 className="text-xl font-bold mb-2">Street Reality</h3>
                            <p className="text-slate-400">Violent crime is declining. Expats report feeling safer in Moscow than many Western cities.</p>
                        </BulletPoint>

                        <BulletPoint isActive={currentSlide === 5} delay="0.3s" className="bg-slate-800 p-6 rounded-xl flex flex-col items-center text-center">
                            <Cctv className="w-12 h-12 text-blue-400 mb-4" />
                            <h3 className="text-xl font-bold mb-2">The Trade-off</h3>
                            <p className="text-slate-400">Low crime is bought with heavy security. Metal detectors everywhere. Safety from thieves, not the state.</p>
                        </BulletPoint>
                    </div>
                </Slide>

                {/* SLIDE 7: Economy Narrative */}
                <Slide isActive={currentSlide === 6}>
                    <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 4: Economy</div>
                    <div className="text-center">
                        <TrendingDown className="w-24 h-24 text-red-500 mx-auto mb-6" />
                        <h2 className="text-5xl font-bold mb-6">The Narrative: "Collapse"</h2>
                        <div className="text-2xl text-slate-300 max-w-3xl mx-auto space-y-4">
                            <BulletPoint isActive={currentSlide === 6} delay="0.1s">Predictions that the economy would be "cut in half."</BulletPoint>
                            <BulletPoint isActive={currentSlide === 6} delay="0.2s">Focus on fleeing Western companies.</BulletPoint>
                            <BulletPoint isActive={currentSlide === 6} delay="0.3s">Expectation of widespread poverty and ruin.</BulletPoint>
                        </div>
                    </div>
                </Slide>

                {/* SLIDE 8: Economy Reality */}
                <Slide isActive={currentSlide === 7}>
                    <div className="absolute top-10 left-10 text-slate-500 font-bold uppercase tracking-widest">Part 4: Economy</div>
                    <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
                        <TrendingUp className="text-green-400" /> The Reality: Resilience
                    </h2>
                    <div className="w-full max-w-5xl">
                        {/* Stats Row */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <BulletPoint isActive={currentSlide === 7} delay="0.1s" className="bg-slate-800 p-4 rounded text-center">
                                <div className="text-3xl font-bold text-green-400">+3.6%</div>
                                <div className="text-sm text-slate-400">GDP Growth (2023)</div>
                            </BulletPoint>
                            <BulletPoint isActive={currentSlide === 7} delay="0.2s" className="bg-slate-800 p-4 rounded text-center">
                                <div className="text-3xl font-bold text-green-400">9th</div>
                                <div className="text-sm text-slate-400">Largest Economy</div>
                            </BulletPoint>
                            <BulletPoint isActive={currentSlide === 7} delay="0.3s" className="bg-slate-800 p-4 rounded text-center">
                                <div className="text-3xl font-bold text-green-400">2-3%</div>
                                <div className="text-sm text-slate-400">Unemployment</div>
                            </BulletPoint>
                        </div>

                        {/* Analysis */}
                        <BulletPoint isActive={currentSlide === 7} delay="0.4s" className="bg-slate-800/50 p-6 rounded-xl border-l-4 border-yellow-500">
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

                {/* SLIDE 9: Verdict */}
                <Slide isActive={currentSlide === 8}>
                    <h2 className="text-5xl font-bold mb-12">The Verdict</h2>
                    <div className="flex flex-col gap-6 max-w-4xl w-full text-xl">
                        <BulletPoint isActive={currentSlide === 8} delay="0.1s" className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-lg border border-slate-700">
                            <span className="font-bold text-sky-400">Media Focus:</span> Primarily on the <span className="text-white font-bold">Political Reality</span> (Repression, War, Isolation).
                        </BulletPoint>
                        <BulletPoint isActive={currentSlide === 8} delay="0.2s" className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-lg border border-slate-700">
                            <span className="font-bold text-green-400">Lived Experience:</span> Primarily on the <span className="text-white font-bold">Physical Reality</span> (Safety, Consumption, Routine).
                        </BulletPoint>
                        <BulletPoint isActive={currentSlide === 8} delay="0.4s" className="mt-8 text-center">
                            <p className="text-3xl font-serif italic text-slate-300">
                                "A nation of high security and economic resilience, but tightening ideological control."
                            </p>
                        </BulletPoint>
                    </div>
                </Slide>

                {/* SLIDE 10: Conclusion */}
                <Slide isActive={currentSlide === 9}>
                    <h2 className="text-4xl font-bold mb-6">Conclusion</h2>
                    <div className="max-w-3xl text-center space-y-6 text-xl text-slate-300">
                        <BulletPoint isActive={currentSlide === 9} delay="0.1s">The Western narrative of "collapse" and "chaos" is exaggerated.</BulletPoint>
                        <BulletPoint isActive={currentSlide === 9} delay="0.2s">The Russian reality is stable and functional, but costly.</BulletPoint>
                        <BulletPoint isActive={currentSlide === 9} delay="0.3s">Citizens have traded civil liberties for economic stability and physical safety.</BulletPoint>
                    </div>
                </Slide>

                {/* SLIDE 11: Questions */}
                <Slide isActive={currentSlide === 10}>
                    <MessageCircle className="w-24 h-24 text-sky-400 mb-6" />
                    <h2 className="text-6xl font-bold mb-8">Questions?</h2>
                    <p className="text-slate-500">Thank you.</p>
                </Slide>

            </div>
        </div>
    );
}