import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormCatalogo } from 'pages/administracion/catalogos/general/FormCatalogo';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { schemaCuentaAcceso, type _SchemaCuentaAcceso } from './schemaCuentaAcceso';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Checkbox from 'components/CheckBox';
import ModalMotivo from './ModalMotivo';
import type { _FormCuentaAccesoProps } from 'models/seguridad/cuentaAcceso';
import type { RootState } from 'store/index';

export const FormCuentaAcceso = ({ onClose, catalog }: _FormCuentaAccesoProps) => {
    const dispatch = useDispatch();

    const { perfilCombo } = useSelector((state: RootState) => state.dashboard.perfil);

    const { turnoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.turnoReducer,
    );

    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    const [isMotivoModalOpen, setIsMotivoModalOpen] = useState(false);
    const [pendingData, setPendingData] = useState<_SchemaCuentaAcceso | null>(null);

    useEffect(() => {
        dispatch(actions.dashboard.perfil.getCombo());
    }, [dispatch]);

    const handleAdd = (data: _SchemaCuentaAcceso) => {
        setPendingData(data);
        setIsMotivoModalOpen(true);
    };

    const handleUpdate = (data: _SchemaCuentaAcceso) => {
        console.log(
            JSON.stringify(
                {
                    ...data,
                    fechaFinalVigencia:
                        data.fechaFinalVigencia === '' ? null : data.fechaFinalVigencia,
                    fechaInicialVigencia:
                        data.fechaInicialVigencia === '' ? null : data.fechaInicialVigencia,
                },
                null,
                4,
            ),
        );

        dispatch(
            actions.seguridad.cuentaAcceso.updateCuentaAcceso({
                catalogItemId: catalog!.usuarioId,
                ...data,
                fechaFinalVigencia: data.fechaFinalVigencia === '' ? null : data.fechaFinalVigencia,
                fechaInicialVigencia:
                    data.fechaFinalVigencia === '' ? null : data.fechaFinalVigencia,
            }),
        );
    };

    const handleSendMotivo = (motivo: string) => {
        if (!pendingData) return;

        dispatch(
            actions.seguridad.cuentaAcceso.addCuentaAcceso({
                ...pendingData,
                fechaFinalVigencia:
                    pendingData.fechaFinalVigencia === '' ? null : pendingData.fechaFinalVigencia,
                fechaInicialVigencia:
                    pendingData.fechaInicialVigencia === ''
                        ? null
                        : pendingData.fechaInicialVigencia,
                motivoRegistroManual: motivo,
            }),
        );

        setIsMotivoModalOpen(false);
        setPendingData(null);
    };

    return (
        <FormCatalogo
            schema={schemaCuentaAcceso}
            defaultValues={{
                activo: catalog?.activo ?? false,
                vigencia: catalog?.vigencia ?? false,
                apMaterno: catalog?.apMaterno ?? '',
                apPaterno: catalog?.apPaterno ?? '',
                cedulaProfesional: catalog?.cedulaProfesional ?? '',
                clave: catalog?.clave ?? '',
                contraseña: catalog?.contraseña ?? '',
                delegacional: catalog?.delegacional ?? false,
                esExterno: catalog?.esExterno ?? false,
                fechaFinalVigencia: catalog?.fechaFinalVigencia ?? null,
                fechaInicialVigencia: catalog?.fechaInicialVigencia ?? null,
                matricula: catalog?.matricula ?? '',
                nombre: catalog?.nombre ?? '',
                perfilFk: catalog?.perfilFk,
                turnoFk: catalog?.turnoFk,
                unidadFk: catalog?.unidadFk,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="matricula"
                    label="Matrícula"
                    placeholder="01 95 88 2014 1"
                    required
                />
                <FormField
                    component={Input}
                    name="nombre"
                    maskType="nombrePersona"
                    label="Nombre"
                    placeholder="Luis Eduardo"
                    required
                />
                <FormField
                    component={Input}
                    name="apPaterno"
                    maskType="nombrePersona"
                    label="Primer apellido"
                    placeholder="Flores"
                    className=""
                    required
                />
                <FormField
                    component={Input}
                    name="apMaterno"
                    maskType="nombrePersona"
                    label="Segundo apellido"
                    placeholder="Torres"
                    className=""
                    required
                />
                <FormField
                    component={Input}
                    name="contraseña"
                    label="Contraseña"
                    placeholder="123456"
                    className=""
                    type="password"
                    required
                />
                <FormField
                    component={Input}
                    name="cedulaProfesional"
                    label="Cédula Profesional"
                    placeholder="1284985"
                    className=""
                    required
                />
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="LETD22"
                    className=""
                    required
                />
                <FormField
                    component={Input}
                    name="fechaInicialVigencia"
                    label="Fecha inicial de vigencia"
                    placeholder="LETD22"
                    type="date"
                />
                <FormField
                    component={Input}
                    name="fechaFinalVigencia"
                    label="Fecha final de vigencia"
                    placeholder="LETD22"
                    type="date"
                />
                <FormField
                    component={SelectConBusqueda}
                    name="perfilFk"
                    label="Perfil"
                    options={
                        perfilCombo
                            ? perfilCombo.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                />
                <FormField
                    component={SelectConBusqueda}
                    name="turnoFk"
                    label="Turno"
                    options={
                        turnoCombo
                            ? turnoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />
                <FormField
                    component={SelectConBusqueda}
                    name="unidadFk"
                    label="Unidad Médica"
                    options={
                        unidadMedicaCombo
                            ? unidadMedicaCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />
                <div className="flex gap-6">
                    <FormField component={Checkbox} name="activo" label="Activo" />
                    <FormField component={Checkbox} name="vigencia" label="Vigencia" />
                    <FormField component={Checkbox} name="delegacional" label="Delegacional" />
                    <FormField component={Checkbox} name="esExterno" label="Externo" />
                </div>
            </div>
            <ModalMotivo
                onClosedModal={() => {
                    setIsMotivoModalOpen(false);
                    setPendingData(null);
                }}
                isOpenModal={isMotivoModalOpen}
                onSend={handleSendMotivo}
            />
        </FormCatalogo>
    );
};
