import { Text } from 'components/Text';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import { FormField } from 'components/Form/FormField';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import type { _PacienteResponse } from 'models/administracion/catalogos/paciente';

type DatosPacienteProps = {
    paciente: _PacienteResponse | undefined;
};

const DatosPaciente = ({ paciente }: DatosPacienteProps) => (
    <div className="flex flex-1 flex-col gap-y-2">
        <Text className="text-base-700 font-medium text-sm" custom>
            Datos del Paciente
        </Text>
        <Divider className="mb-1" />

        <FormField
            component={Input}
            name="nombrePaciente"
            label="Nombre"
            placeholder="Nombre del paciente"
            disabled
        />
        <FormField component={Input} name="edadPaciente" label="Edad" placeholder="Edad" disabled />

        <div className="flex-1" />

        <div className="flex justify-center">
            <TipoSangre
                grupoSanguineoFk={paciente?.grupoSanguineoFk ?? undefined}
                grupoRHFk={paciente?.grupoRhfk ?? undefined}
                padding={30}
                fontSize={24}
                borderRadius={10}
            />
        </div>
    </div>
);

export default DatosPaciente;
