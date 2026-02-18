import type { ReactNode } from 'react';

interface BulletPointProps {
    children: ReactNode;
    delay: string;
    isActive: boolean;
    className?: string;
}

const BulletPoint = ({ children, delay, isActive, className = '' }: BulletPointProps) => (
    <div
        className={`transition-all duration-700 ease-out transform ${className} ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        style={{ transitionDelay: isActive ? delay : '0s' }}
    >
        {children}
    </div>
);

export default BulletPoint;
