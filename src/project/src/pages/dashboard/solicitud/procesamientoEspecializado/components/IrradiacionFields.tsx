import { FormField } from 'components/Form/FormField';
import CheckBox from 'components/CheckBox';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Text } from 'components/Text';
import { TextArea } from 'components/TextArea';
import type { _Option } from 'models/components/select';
import { SectionTitle } from './SectionTitle';

type _Props = {
    componenteOptions: _Option[];
    errorMessage?: string;
    fragmentacionOptions: _Option[];
    indicacionesAbsolutas: _ItemCatalog[];
    indicacionesRelativas: _ItemCatalog[];
    indicacionesSeleccionadas: number[];
    showOtraIndicacion: boolean;
    toggleIndicacion: (id: number, checked: boolean) => void;
};

export const IrradiacionFields = ({
    componenteOptions,
    errorMessage,
    fragmentacionOptions,
    indicacionesAbsolutas,
    indicacionesRelativas,
    indicacionesSeleccionadas,
    showOtraIndicacion,
    toggleIndicacion,
}: _Props) => (
    <div className="grid gap-2">
        <SectionTitle text="Irradiación" />
        <div className="grid grid-cols-1 gap-2 rounded-sm border border-base-200 p-2 md:grid-cols-3">
            <FormField
                component={SelectConBusqueda}
                label="Número de fracción"
                name="irradiacionFragmentacionFk"
                options={fragmentacionOptions}
            />
            <FormField
                component={SelectConBusqueda}
                label="Componente a irradiar"
                name="componenteFk"
                options={componenteOptions}
            />
            <FormField
                component={Input}
                label="Fecha/hora entrega irradiación"
                name="fechaHoraEntregaIrradiacion"
                type="datetime-local"
            />
            <div className="grid gap-2 md:col-span-3">
                <SectionTitle text="Indicaciones" />
                <div className="grid gap-4 md:grid-cols-2">
                    <IndicacionesColumn
                        items={indicacionesAbsolutas}
                        selected={indicacionesSeleccionadas}
                        title="Absolutas"
                        toggleIndicacion={toggleIndicacion}
                    />
                    <IndicacionesColumn
                        items={indicacionesRelativas}
                        selected={indicacionesSeleccionadas}
                        title="Relativas"
                        toggleIndicacion={toggleIndicacion}
                    />
                </div>
                {errorMessage && (
                    <Text text={errorMessage} custom className="text-xs text-red-500" />
                )}
            </div>
            {showOtraIndicacion && (
                <FormField
                    className="md:col-span-3"
                    component={TextArea}
                    label="Otra indicación"
                    name="otraIndicacion"
                />
            )}
        </div>
    </div>
);

type _IndicacionesColumnProps = {
    items: _ItemCatalog[];
    selected: number[];
    title: string;
    toggleIndicacion: (id: number, checked: boolean) => void;
};

const IndicacionesColumn = ({
    items,
    selected,
    title,
    toggleIndicacion,
}: _IndicacionesColumnProps) => (
    <div className="grid content-start gap-2 rounded-sm bg-base-50/60 p-2">
        <Text text={title} custom className="text-xs font-semibold text-base-700" />
        {items.map((item) => (
            <CheckBox
                checked={selected.includes(item.id)}
                key={item.id}
                label={item.descripcion}
                name={`indicacion-${item.id}`}
                onChange={(checked) => toggleIndicacion(item.id, checked)}
            />
        ))}
    </div>
);
