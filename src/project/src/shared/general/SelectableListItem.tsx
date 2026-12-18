import Checkbox from 'components/CheckBox';
import { Text } from 'components/Text';

interface SelectableListItemProps {
    id: string | number;
    label: string;
    checked: boolean;
    onChange: (id: string | number, checked: boolean) => void;
    className?: string;
}

function SelectableListItem({ id, label, checked, onChange, className }: SelectableListItemProps) {
    return (
        <label
            className={`flex items-center gap-2 rounded-md border p-2 cursor-pointer transition-colors ${
                checked
                    ? 'border-base-200 bg-base-100'
                    : 'border-base-200 bg-white hover:bg-base-50'
            } ${className ?? ''}`.trim()}>
            <Checkbox
                checked={checked}
                name={`item-${id}`}
                onChange={(isChecked) => onChange(id, isChecked)}
            />
            <Text className="text-sm text-base-700" custom text={label} />
        </label>
    );
}

export default SelectableListItem;
