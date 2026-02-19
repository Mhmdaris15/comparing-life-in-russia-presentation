import TitleSlide from './TitleSlide';
import AgendaSlide from './AgendaSlide';
import DailyLifeMediaSlide from './DailyLifeMediaSlide';
import DailyLifeRealitySlide from './DailyLifeRealitySlide';
import EducationSlide from './EducationSlide';
import PublicSafetySlide from './PublicSafetySlide';
import EconomyNarrativeSlide from './EconomyNarrativeSlide';
import EconomyRealitySlide from './EconomyRealitySlide';
import VerdictSlide from './VerdictSlide';
import ConclusionSlide from './ConclusionSlide';
import QuestionsSlide from './QuestionsSlide';
import type { ComponentType } from 'react';

export interface SlideComponentProps {
    isActive: boolean;
}

export const slides: ComponentType<SlideComponentProps>[] = [
    TitleSlide,
    AgendaSlide,
    DailyLifeMediaSlide,
    DailyLifeRealitySlide,
    EducationSlide,
    PublicSafetySlide,
    EconomyNarrativeSlide,
    EconomyRealitySlide,
    VerdictSlide,
    ConclusionSlide,
    QuestionsSlide,
];
