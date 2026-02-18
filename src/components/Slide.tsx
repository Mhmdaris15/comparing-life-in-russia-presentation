import type { ReactNode } from 'react';

interface SlideProps {
    isActive: boolean;
    children: ReactNode;
}

const Slide = ({ isActive, children }: SlideProps) => (
    <div
        className={`absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center p-8 transition-all duration-700 ease-in-out transform ${isActive
                ? 'opacity-100 scale-100 z-10 visible'
                : 'opacity-0 scale-95 z-0 invisible'
            }`}
    >
        {children}
    </div>
);

export default Slide;
