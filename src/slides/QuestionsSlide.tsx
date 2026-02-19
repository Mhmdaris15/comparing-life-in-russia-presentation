import Slide from '../components/Slide';
import { MessageCircle } from 'lucide-react';

interface QuestionsSlideProps {
    isActive: boolean;
}

const QuestionsSlide = ({ isActive }: QuestionsSlideProps) => (
    <Slide isActive={isActive}>
        <MessageCircle className="w-24 h-24 text-sky-400 mb-6" />
        <h2 className="text-6xl font-bold mb-8">Questions?</h2>
        <p className="text-slate-500">Thank you.</p>
    </Slide>
);

export default QuestionsSlide;
