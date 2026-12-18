import { Input } from 'components/Input';
import { Text } from 'components/Text';

type DisplayFieldProps = {
    className?: string;
    label: string;
    nameField: string;
    value: React.ReactNode;
};

export function DisplayField({ className, label, nameField, value }: DisplayFieldProps) {
    return (
        <div className={className}>
            <Text text={label} custom className="text-base-700 text-sm" />
            <Input name={nameField} value={value as string | number} disabled />
        </div>
    );
}
