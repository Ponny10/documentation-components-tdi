import { Svg } from 'components/Svg';

interface StatusBadgeProps {
    isValid: boolean;
    tooltip?: string;
}

function CheckBadge({ isValid, tooltip }: StatusBadgeProps) {
    return (
        <div
            className={`w-min h-auto p-2 rounded-md flex items-center ${
                isValid ? 'bg-green-600 text-green-100' : 'bg-red-600 text-red-100'
            }`}>
            <Svg name={isValid ? 'check2_all' : 'x'} size={40} tooltip={tooltip} />
        </div>
    );
}

export default CheckBadge;
