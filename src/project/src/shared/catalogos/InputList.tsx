import { useState } from 'react';

import Button from 'components/Button';
import { Input } from 'components/Input';
import { Text } from 'components/Text';

type _InputListProps = {
    inputName: string;
    isEditable: boolean;
    items: string[];
    label: string;
    onAdd: (item: string) => void;
    onDelete: (item: string) => void;
    placeholder: string;
};

export const InputList = ({
    inputName,
    isEditable,
    items,
    label,
    onAdd,
    onDelete,
    placeholder,
}: _InputListProps) => {
    const [value, setValue] = useState('');

    const addItem = () => {
        const item = value.trim();
        if (!item || items.includes(item)) return;

        onAdd(item);
        setValue('');
    };

    return (
        <>
            <Text text={label} custom className="mt-2 text-xs font-semibold text-base-700" />
            <div className="col-span-full overflow-y-auto h-60">
                <ul className="bg-base-50 mt-2 divide-y divide-base-200 rounded border border-base-200">
                    {items.map((item) => (
                        <li key={item} className="flex items-center justify-between bg-base-50 p-2">
                            <Text text={item} custom className="text-sm text-base-700" />
                            {
                                isEditable &&
                                <Button
                                    aria-label={`Eliminar ${item}`}
                                    className="text-error"
                                    onClick={() => onDelete(item)}
                                    svgName="trash"
                                    svgPosition="only"
                                    svgSize={18}
                                    type="button"
                                    typeButton="custom"
                                />
                            }
                        </li>
                    ))}
                    {
                        isEditable && (
                            <li className="p-2">
                                <Input
                                    aria-label={`Nuevo ${label.toLowerCase()}`}
                                    className='bg-white'
                                    name={inputName}
                                    onBlur={addItem}
                                    onChange={(event) => setValue(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (event.key !== 'Enter') return;
                                        event.preventDefault();
                                        addItem();
                                    }}
                                    placeholder={placeholder}
                                    value={value}
                                />
                            </li>
                        )
                    }
                </ul>
            </div>
        </>
    );
};
