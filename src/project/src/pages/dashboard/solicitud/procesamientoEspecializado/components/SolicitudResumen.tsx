import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TextArea } from 'components/TextArea';
import type { _Option } from 'models/components/select';
import type { _SolicitudRow } from 'models/dashboard/solicitud';
import type { _SolicitudProcesamientoEspecializado } from 'models/dashboard/solicitudProcesamientoEspecializado';
import { formatDateTime } from '../../helpers';
import { SectionTitle } from './SectionTitle';

type _Props = {
    activeHeader?: _SolicitudProcesamientoEspecializado;
    loading: boolean;
    medicoValidaBanco: string | number;
    procedimientoOptions: _Option[];
    solicitud: _SolicitudRow | null;
    unidadMedica: string;
};

export const SolicitudResumen = ({
    activeHeader,
    loading,
    medicoValidaBanco,
    procedimientoOptions,
    solicitud,
    unidadMedica,
}: _Props) => (
    <div className="grid gap-2">
        <SectionTitle text="Datos de solicitud" />
        <div className="grid grid-cols-1 gap-2 rounded-sm border border-base-200 bg-base-50/40 p-2 md:grid-cols-3">
            <Input
                disabled
                label="Unidad médica hospitalaria"
                name="unidadMedica"
                value={unidadMedica}
            />
            <Input disabled label="Número de solicitud" name="folio" value={solicitud?.folio ?? ''} />
            <Input disabled label="Servicio" name="servicio" value={solicitud?.servicio ?? ''} />
            <Input disabled label="Paciente" name="paciente" value={solicitud?.paciente ?? ''} />
            <Input disabled label="NSS y agregado médico" name="nss" value="" />
            <Input
                disabled
                label="Diagnóstico"
                name="diagnostico"
                value={solicitud?.diagnostico ?? ''}
            />
            <Input
                disabled
                label="Número de cama"
                name="numCama"
                value={solicitud?.numCama ?? ''}
            />
            <Input
                disabled
                label="Médico que solicita"
                name="medico"
                value={solicitud?.medico ?? ''}
            />
            <Input
                disabled
                label="Estatus FBS-30"
                name="estatusProcesamiento"
                value={activeHeader?.estatus ?? 'Sin captura'}
            />
            <Input
                disabled
                label="Médico valida banco"
                name="medicoValidaBanco"
                value={medicoValidaBanco}
            />
            <Input
                disabled
                label="Fecha/hora validación"
                name="fechaHoraValidacion"
                value={formatDateTime(activeHeader?.fechaHoraValidacion)}
            />
            <FormField
                component={Input}
                label="Fecha/hora solicitud"
                name="fechaHoraSolicitud"
                type="datetime-local"
            />
        </div>

        <SectionTitle text="Captura de procesamiento" />
        <div className="grid grid-cols-1 gap-2 rounded-sm border border-base-200 p-2 md:grid-cols-3">
            <FormField
                className="md:col-span-2"
                component={SelectConBusqueda}
                label="Procesamiento requerido"
                loading={loading}
                name="procedimientoFk"
                options={procedimientoOptions}
            />
            <FormField
                className="md:col-span-3"
                component={TextArea}
                label="Observaciones"
                name="observaciones"
            />
        </div>
    </div>
);
