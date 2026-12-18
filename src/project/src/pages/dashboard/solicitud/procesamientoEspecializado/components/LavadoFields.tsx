import { FormField } from 'components/Form/FormField';
import CheckBox from 'components/CheckBox';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TextArea } from 'components/TextArea';
import type { _Option } from 'models/components/select';
import { SectionTitle } from './SectionTitle';

type _Props = {
    fragmentacionOptions: _Option[];
};

export const LavadoFields = ({ fragmentacionOptions }: _Props) => (
    <div className="grid gap-2">
        <SectionTitle text="Lavado" />
        <div className="grid grid-cols-1 gap-2 rounded-sm border border-base-200 p-2 md:grid-cols-3">
            <FormField
                className="md:col-span-3"
                component={TextArea}
                label="Motivo de solicitud"
                name="lavadoMotivoSolicitud"
            />
            <FormField
                component={SelectConBusqueda}
                label="Número de fracción"
                name="lavadoFragmentacionFk"
                options={fragmentacionOptions}
            />
            <FormField
                component={Input}
                label="Número de lavados"
                name="numeroLavados"
                type="number"
            />
            <FormField
                component={CheckBox}
                label="Lavado final invertido"
                name="lavadoFinalInvertido"
            />
        </div>
    </div>
);
