import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TextArea } from 'components/TextArea';
import type { _Option } from 'models/components/select';
import { SectionTitle } from './SectionTitle';

type _Props = {
    grupoRhOptions: _Option[];
    grupoSanguineoOptions: _Option[];
    paqueteOptions: _Option[];
    plasmaOptions: _Option[];
};

export const ReconstituidoFields = ({
    grupoRhOptions,
    grupoSanguineoOptions,
    paqueteOptions,
    plasmaOptions,
}: _Props) => (
    <div className="grid gap-2">
        <SectionTitle text="Paquete reconstituido" />
        <div className="grid grid-cols-1 gap-2 rounded-sm border border-base-200 p-2 md:grid-cols-4">
            <FormField
                className="md:col-span-4"
                component={TextArea}
                label="Motivo de solicitud"
                name="reconstituidoMotivoSolicitud"
            />
            <FormField
                component={Input}
                label="Hora entrega fraccionamiento"
                name="horaEntregaFraccionamiento"
                type="time"
            />
            <FormField
                component={SelectConBusqueda}
                label="Grupo sanguíneo madre"
                name="grupoSanguineoMadreFk"
                options={grupoSanguineoOptions}
            />
            <FormField
                component={SelectConBusqueda}
                label="Rh madre"
                name="grupoRhMadreFk"
                options={grupoRhOptions}
            />
            <FormField
                component={SelectConBusqueda}
                label="Grupo sanguíneo hijo"
                name="grupoSanguineoHijoFk"
                options={grupoSanguineoOptions}
            />
            <FormField
                component={SelectConBusqueda}
                label="Rh hijo"
                name="grupoRhHijoFk"
                options={grupoRhOptions}
            />
            <FormField
                component={SelectConBusqueda}
                label="Número de paquete"
                name="paqueteFragmentacionFk"
                options={paqueteOptions}
            />
            <FormField
                component={SelectConBusqueda}
                label="Número de plasma"
                name="plasmaFragmentacionFk"
                options={plasmaOptions}
            />
        </div>
    </div>
);
