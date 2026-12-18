import { Text } from 'components/Text';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import type { _Sangre } from 'models/bancoDeSangre/fragmentacionPediatrica';
import type { _Option } from 'models/components/select';
import type { KeyboardEventHandler, RefObject } from 'react';

type DatosFragmentacionProps = {
    componentes: _ItemCatalog[];
    sangre?: _Sangre | undefined;
    donador?: _Option | undefined;
    onFolioKeyDown?: KeyboardEventHandler<HTMLInputElement>;
    componenteRef?: RefObject<HTMLInputElement | null>;
    folioRef?: RefObject<HTMLInputElement | null>;
};

const DatosFragmentacion = ({
    componentes,
    sangre,
    onFolioKeyDown,
    componenteRef,
    folioRef,
}: DatosFragmentacionProps) => (
    <div className="flex flex-1 flex-col gap-y-2">
        <Text className="text-base-700 font-medium text-sm" custom>
            Datos de la Fragmentación
        </Text>
        <Divider className="mb-1" />

        <div className="grid grid-cols-2 gap-x-3">
            <FormField
                component={Input}
                ref={folioRef}
                name="folioBolsa"
                label="Bolsa"
                placeholder="Folio de la bolsa"
                onKeyDown={onFolioKeyDown}
            />
            <FormField
                component={SelectConBusqueda}
                ref={componenteRef}
                name="componenteFk"
                label="Componente"
                placeholder="Componente"
                options={componentes.map((componente) => ({
                    label: componente.descripcion,
                    value: componente.id,
                }))}
            />
        </div>
        <div className="grid grid-cols-3 gap-x-3">
            <FormField
                component={Input}
                name="donador"
                label="Donador"
                placeholder="Donador"
                disabled
            />
            <FormField
                component={Input}
                name="fechaExtraccion"
                label="Fecha extracción"
                type="date"
                disabled
            />
            <FormField
                component={Input}
                name="fechaCaducidad"
                label="Fecha caducidad"
                type="date"
                disabled
            />
        </div>

        <div className="flex-1" />

        <div className="flex justify-center mt-1">
            <TipoSangre
                grupoSanguineoFk={sangre?.grupoSanguineoFk ?? undefined}
                grupoRHFk={sangre?.grupoRhFk ?? undefined}
                padding={30}
                fontSize={24}
                borderRadius={10}
            />
        </div>
    </div>
);

export default DatosFragmentacion;
