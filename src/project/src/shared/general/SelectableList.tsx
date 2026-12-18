import SelectableListItem from './SelectableListItem';

interface SelectableListOption {
    id: string | number;
    label: string;
}

interface SelectableListProps {
    options: SelectableListOption[];
    selectedIds: (string | number)[];
    onChange: (id: string | number, checked: boolean) => void;
    className?: string;
    itemClassName?: string;
}

function SelectableList({
    options,
    selectedIds,
    onChange,
    className,
    itemClassName,
}: SelectableListProps) {
    return (
        <div className={`${className ?? ''}`.trim()}>
            {options.map((option) => (
                <SelectableListItem
                    key={option.id}
                    id={option.id}
                    label={option.label}
                    checked={selectedIds.includes(option.id)}
                    onChange={onChange}
                    className={itemClassName}
                />
            ))}
        </div>
    );
}

export default SelectableList;
