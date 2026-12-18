import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions, type RootState } from 'store/slices';
import { FormCatalogo } from '../general/FormCatalogo';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { schemaEquipo, type _SchemaEquipo } from './schemaEquipo';
import Checkbox from 'components/CheckBox';
import { Svg } from 'components/Svg';
import type { _FormEquipoProps } from 'models/administracion/catalogos/equipoLIS';

type _FileInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> & {
    onChange?: (file: File | undefined) => void;
    value?: unknown;
};

const FileInput = ({ onChange, value: _value, ...props }: _FileInputProps) => (
    <Input
        {...props}
        type="file"
        onChange={(event) => onChange?.(event.currentTarget.files?.[0])}
    />
);

export const FormEquipo = ({ onClose, catalog }: _FormEquipoProps) => {
    const dispatch = useDispatch();
    const { loading } = useSelector(
        (state: RootState) => state.administracion.catalogos.equipoReducer,
    );
    const manualPdfDeleted = useSelector(
        (state: RootState) => state.administracion.catalogos.equipoReducer.manualPdfDeleted,
    );
    const hasManualPdf = Boolean(catalog?.urlManualPdf) && !manualPdfDeleted;

    useEffect(() => {
        dispatch(actions.administracion.catalogos.equipoActions.setManualPdfDeleted(false));
    }, [catalog?.equipoLISId, dispatch]);

    const handleAdd = (data: _SchemaEquipo) => {
        dispatch(actions.administracion.catalogos.equipoActions.addEquipo(data));
    };

    const handleUpdate = (data: _SchemaEquipo) => {
        dispatch(
            actions.administracion.catalogos.equipoActions.updateEquipo({
                catalogItemId: catalog!.equipoLISId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaEquipo}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                correo: catalog?.correo ?? '',
                telefono: catalog?.telefono ?? '',
                noSerie: catalog?.noSerie ?? '',
                bitDatos: catalog?.bitDatos ?? 0,
                bitStop: catalog?.bitStop ?? '',
                paridad: catalog?.paridad ?? '',
                puerto: catalog?.puerto ?? '',
                handshaking: catalog?.handshaking ?? '',
                parReplace: catalog?.parReplace ?? false,
                baudRate: catalog?.baudRate ?? 0,
                activo: catalog?.activo ?? false,
                ManualPdf: undefined,
            }}
            isEditing={!!catalog}
            loading={loading}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave Equipo"
                    required
                />
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-2"
                    required
                />
                <FormField
                    component={Input}
                    name="noSerie"
                    label="Número de serie"
                    placeholder="Número de serie"
                    required
                />
                <FormField
                    component={Input}
                    name="correo"
                    label="Correo electrónico"
                    placeholder="Correo electrónico"
                    type="email"
                    required
                />
                <FormField
                    component={Input}
                    name="telefono"
                    label="Teléfono"
                    placeholder="Teléfono"
                    type="number"
                    required
                />
                <div className="col-span-2 flex flex-row gap-2">
                    <div className="flex-1">
                        <FormField component={FileInput} name="ManualPdf" label="Archivo" />
                    </div>
                    {catalog && hasManualPdf && (
                        <div className="flex items-center gap-2 mt-3">
                            <Svg
                                className="text-base-700  bg-base-100 p-1 rounded-sm"
                                name="eye"
                                size={30}
                                tooltip="Visualizar manual"
                                onClick={() =>
                                    dispatch(
                                        actions.administracion.catalogos.equipoActions.viewManualPdf(
                                            catalog.equipoLISId,
                                        ),
                                    )
                                }
                            />
                            <Svg
                                className="text-red-600 bg-red-200 p-1.5 rounded-sm"
                                name="trash"
                                size={30}
                                tooltip="Eliminar manual"
                                onClick={() =>
                                    dispatch(
                                        actions.administracion.catalogos.equipoActions.deleteManualPdf(
                                            catalog.equipoLISId,
                                        ),
                                    )
                                }
                            />
                        </div>
                    )}
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mt-0">
                <FormField
                    component={Input}
                    name="bitDatos"
                    label="Bit de datos"
                    placeholder="Bit datos"
                    type="number"
                    required
                />
                <FormField
                    component={Input}
                    name="bitStop"
                    label="Bit parada"
                    placeholder="Bit parada"
                    type="text"
                    required
                />
                <FormField
                    component={Input}
                    name="paridad"
                    label="Paridad"
                    placeholder="Paridad"
                    type="text"
                    required
                />
                <FormField
                    component={Input}
                    name="puerto"
                    label="Puerto"
                    placeholder="Puerto"
                    type="text"
                    required
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mt-0">
                <FormField
                    component={Input}
                    name="handshaking"
                    label="Solicitud registro"
                    placeholder="Solicitud registro"
                    type="text"
                    required
                />
                <FormField
                    component={Input}
                    name="baudRate"
                    label="Tasa de baudios"
                    placeholder="Tasa de baudios"
                    type="number"
                    required
                />
                <FormField component={Checkbox} name="parReplace" label="Reemplazo parámetro" />
                <FormField component={Checkbox} name="activo" label="Activo" />
            </div>
        </FormCatalogo>
    );
};
