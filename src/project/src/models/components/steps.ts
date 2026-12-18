import type { _typeSvg } from './svg';

type _StepItem = {
    completed: boolean;
    current: boolean;
    iconName?: _typeSvg;
    label: string;
    number: number;
};

type _StepsProps = {
    steps: _StepItem[];
    nextStep: (step: number) => void;
    title?: string;
    style?: React.CSSProperties;
};

export type { _StepItem, _StepsProps };
