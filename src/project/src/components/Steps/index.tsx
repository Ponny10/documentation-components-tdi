import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _StepsProps } from 'models/components/steps';

export const Steps = ({ steps, title, style, nextStep }: _StepsProps) => {
    return (
        <div className="flex flex-col items-center" style={style}>
            {title && (
                <Text
                    text={title}
                    custom
                    className="text-sm text-base-700 font-semibold text-center"
                />
            )}
            <ol aria-label={title || 'Pasos'} className="flex flex-row my-1.5 list-none p-0">
                {steps.map((step, index) => (
                    <li key={step.number} className="flex relative">
                        <div className="flex justify-around z-1 mx-4">
                            <div className="flex flex-col items-center w-30">
                                {step.current && (
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inline-flex h-8 w-10 rounded-full bg-base-200 opacity-75 animate-spin motion-reduce:animate-none"
                                    />
                                )}
                                <button
                                    type="button"
                                    aria-label={`${step.label}${step.completed ? ', completado' : ''}`}
                                    aria-current={step.current ? 'step' : undefined}
                                    onClick={() => nextStep(step.number)}
                                    className="relative rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2">
                                    <span aria-hidden="true">
                                        <Svg
                                            name={step.iconName ?? 'x'}
                                            clickable={false}
                                            tooltip=""
                                            className={`${step.current ? 'bg-transparent border-none' : step.completed ? 'bg-success-300 border-success-300' : 'bg-white border-base-200'} text-base-700 rounded-full border w-8 h-8 p-1`}
                                        />
                                    </span>
                                </button>
                                <Text
                                    text={step.label}
                                    custom
                                    className="text-[10px] text-center text-base-700"
                                />
                            </div>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                aria-hidden="true"
                                className={`absolute top-4 ml-18 h-px w-full z-0 ${step.completed ? 'bg-success-300' : 'bg-base-200'}`}
                            />
                        )}
                    </li>
                ))}
            </ol>
        </div>
    );
};
