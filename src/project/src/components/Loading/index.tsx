import { Svg } from 'components/Svg';
import type { _Loading } from 'models/components/loading';

export const Loading = ({ size = 60, className = '', text = 'Cargando datos...' }: _Loading) => {
    return (
        <div role="status" aria-atomic="true" className="flex items-center justify-center h-full">
            <div className="flex flex-col items-center justify-center bg-base-50/80 rounded p-4">
                <span aria-hidden="true">
                    <Svg
                        name="loading"
                        size={size}
                        clickable={false}
                        tooltip=""
                        className={`animate-spin motion-reduce:animate-none text-base-700 ${className}`}
                    />
                </span>
                <span className="text-base-700 text-sm mt-2">{text}</span>
            </div>
        </div>
    );
};
