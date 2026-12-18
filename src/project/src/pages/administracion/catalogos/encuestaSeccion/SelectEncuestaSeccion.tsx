import { Select } from 'components/Select';
import { Svg } from 'components/Svg';
import type { _SeccionOption } from 'models/administracion/catalogos/encuestaSeccion';

type SelectEncuestaSeccionProps = {
    onChange: (val: string | number | boolean) => void;
    onClick: () => void;
    onRemove: () => void;
    options: _SeccionOption[];
    selectedValue: string;
    seccionName: string;
    selected: boolean;
    readOnly: boolean;
};

const SelectEncuestaSeccion = ({
    onChange,
    onClick,
    onRemove,
    options,
    selectedValue,
    seccionName,
    selected,
    readOnly = false,
}: SelectEncuestaSeccionProps) => {
    const label = options.find((o) => o.value === selectedValue)?.label ?? seccionName;

    return (
        <div
            className={`flex items-center gap-x-3 w-full p-1 px-3 ${
                selected ? 'bg-base-100' : ''
            }`}>
            {!readOnly && (
                <div className="flex items-center space-x-1 text-base-600 shrink-0">
                    <Svg
                        name="eye"
                        size={20}
                        className={`transition-all hover:cursor-pointer hover:text-base-700 hover:scale-120 ${
                            selected ? 'scale-120 text-base-800' : ''
                        } ${!label ? 'opacity-30 pointer-events-none' : ''}`}
                        onClick={onClick}
                    />
                    <Svg
                        name="trash"
                        size={20}
                        className={`hover:cursor-pointer hover:text-base-700 ${
                            !label ? 'opacity-30 pointer-events-none' : ''
                        }`}
                        onClick={onRemove}
                    />
                </div>
            )}

            <div className="flex-1 min-w-0">
                {readOnly ? (
                    <span
                        onClick={onClick}
                        className={`block w-full text-sm px-2 py-2 rounded cursor-pointer transition-colors
                        ${
                            selected
                                ? 'text-base-800 font-semibold'
                                : 'text-base-700 hover:text-base-800'
                        }`}>
                        {label}
                    </span>
                ) : (
                    <Select
                        options={options}
                        onChange={onChange}
                        defaultValue="Seleccione una sección..."
                        value={selectedValue}
                    />
                )}
            </div>
        </div>
    );
};

export default SelectEncuestaSeccion;
