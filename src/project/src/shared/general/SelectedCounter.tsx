import { Text } from 'components/Text';

interface SelectedCounterProps {
    count: number;
    formatLabel?: (count: number) => string;
    className?: string;
}

function SelectedCounter({
    count,
    formatLabel = (n) => (n === 1 ? '1 componente seleccionado' : `${n} componentes seleccionados`),
    className,
}: SelectedCounterProps) {
    return (
        <Text
            className={`text-sm text-base-700 font-medium ${className}`}
            custom
            text={formatLabel(count)}
        />
    );
}

export default SelectedCounter;
