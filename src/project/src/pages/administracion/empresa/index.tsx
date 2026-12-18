import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef } from 'react';
import type { ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import Button from 'components/Button';
import Form from 'components/Form';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { schemaEmpresa, type _SchemaEmpresa } from './schemaEmpresa';

const toOptions = (items: _ItemCatalog[] = []) =>
    items.map((item) => ({ label: item.descripcion, value: item.id }));

export default function EmpresaPage() {
    const dispatch = useDispatch();
    const imageInputRef = useRef<HTMLInputElement>(null);
    const { combos, data, loading } = useSelector(
        (state: RootState) => state.administracion.catalogos.empresaReducer,
    );

    const methods = useForm<_SchemaEmpresa>({
        resolver: zodResolver(schemaEmpresa),
        defaultValues: {
            nombreComercial: '',
            razonSocial: '',
            calle: '',
            noExterior: '',
            noInterior: '',
            colonia: '',
            paisFk: 0,
            estadoFk: 0,
            municipioFk: 0,
            codigoPostal: '',
            telefono: '',
            rfc: '',
            jefeServicioFk: 0,
            delegacionFk: 0,
            servicioFk: 0,
            unidadMedicaFk: 0,
            tipoBancoSangreFk: 0,
            claveAplicacion: '',
            clavePresupuestal: '',
            contrato: '',
            version: '',
            instalacionIsbt: null,
            puestoSangrado: false,
            edadMinPaciente: null,
            edadMaxPaciente: 0,
            edadMinDonador: 0,
            edadMaxDonador: 0,
            imagenBase64: null,
        },
    });

    const imagen = methods.watch('imagenBase64');

    useEffect(() => {
        dispatch(actions.administracion.catalogos.empresaActions.getEmpresaCombos());
        dispatch(actions.administracion.catalogos.empresaActions.getEmpresaConfiguracion());
    }, [dispatch]);

    useEffect(() => {
        if (!data) return;

        methods.reset({
            nombreComercial: data.nombreComercial ?? '',
            razonSocial: data.razonSocial ?? '',
            calle: data.calle ?? '',
            noExterior: data.noExterior ?? '',
            noInterior: data.noInterior ?? '',
            colonia: data.colonia ?? '',
            paisFk: data.paisFk,
            estadoFk: data.estadoFk,
            municipioFk: data.municipioFk,
            codigoPostal: data.codigoPostal ?? '',
            telefono: data.telefono ?? '',
            rfc: data.rfc ?? '',
            jefeServicioFk: data.jefeServicioFk,
            delegacionFk: data.delegacionFk,
            servicioFk: data.servicioFk,
            unidadMedicaFk: data.unidadMedicaFk,
            tipoBancoSangreFk: data.tipoBancoSangreFk,
            claveAplicacion: data.claveAplicacion ?? '',
            clavePresupuestal: data.clavePresupuestal ?? '',
            contrato: data.contrato ?? '',
            version: data.version ?? '',
            instalacionIsbt: data.instalacionIsbt,
            puestoSangrado: data.puestoSangrado,
            edadMinPaciente: data.edadMinPaciente,
            edadMaxPaciente: data.edadMaxPaciente,
            edadMinDonador: data.edadMinDonador,
            edadMaxDonador: data.edadMaxDonador,
            imagenBase64: data.imagen,
        });

        if (data.paisFk) {
            dispatch(
                actions.administracion.catalogos.empresaActions.getEmpresaEstados(data.paisFk),
            );
        }

        if (data.estadoFk) {
            dispatch(
                actions.administracion.catalogos.empresaActions.getEmpresaMunicipios(data.estadoFk),
            );
        }
    }, [data, methods]);

    const handlePaisChange = (value: string | number | boolean) => {
        const paisId = Number(value) || 0;
        methods.setValue('paisFk', paisId, { shouldValidate: true });
        methods.setValue('estadoFk', 0, { shouldValidate: true });
        methods.setValue('municipioFk', 0, { shouldValidate: true });
        dispatch(actions.administracion.catalogos.empresaActions.resetEmpresaMunicipios());

        if (paisId) {
            dispatch(actions.administracion.catalogos.empresaActions.getEmpresaEstados(paisId));
        } else {
            dispatch(actions.administracion.catalogos.empresaActions.resetEmpresaEstados());
        }
    };

    const handleEstadoChange = (value: string | number | boolean) => {
        const estadoId = Number(value) || 0;
        methods.setValue('estadoFk', estadoId, { shouldValidate: true });
        methods.setValue('municipioFk', 0, { shouldValidate: true });

        if (estadoId) {
            dispatch(
                actions.administracion.catalogos.empresaActions.getEmpresaMunicipios(estadoId),
            );
        } else {
            dispatch(actions.administracion.catalogos.empresaActions.resetEmpresaMunicipios());
        }
    };

    const handleSelectChange =
        (field: keyof _SchemaEmpresa) => (value: string | number | boolean) => {
            methods.setValue(field, Number(value) || 0, { shouldValidate: true });
        };

    const onImageChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => methods.setValue('imagenBase64', reader.result as string);
        reader.readAsDataURL(file);
    };

    const onSubmit = (values: _SchemaEmpresa) => {
        dispatch(
            actions.administracion.catalogos.empresaActions.updateEmpresaConfiguracion({
                ...values,
                calle: values.calle,
                noExterior: values.noExterior,
                noInterior: values.noInterior,
                colonia: values.colonia,
                codigoPostal: values.codigoPostal,
                telefono: values.telefono,
                rfc: values.rfc,
                version: values.version,
                imagenBase64: values.imagenBase64 ?? null,
            }),
        );
    };

    return (
        <div className="h-full overflow-auto bg-white p-4">
            <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-semibold text-base-700">Empresa</h2>
                    <p className="text-sm text-base-500">
                        Configuración general de la empresa y datos visibles del sistema.
                    </p>
                </div>
                <Button
                    disabled={loading}
                    onClick={methods.handleSubmit(onSubmit)}
                    text="Guardar"
                    typeButton="primary"
                />
            </div>

            <div className="mb-3 flex justify-end px-1">
                <p className="text-xs font-medium text-base-700">
                    Los campos marcados con <span className="text-error">*</span> son obligatorios.
                </p>
            </div>

            <Form className="gap-4" methods={methods} onSubmit={onSubmit}>
                <section className="rounded-md border border-base-200 p-3">
                    <h3 className="mb-3 text-sm font-semibold text-base-700">Identidad</h3>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                        <FormField
                            component={Input}
                            name="nombreComercial"
                            label="Nombre"
                            required
                        />
                        <FormField
                            component={Input}
                            name="razonSocial"
                            label="Razón social"
                            required
                        />
                        <FormField component={Input} name="rfc" label="RFC" />
                        <FormField component={Input} name="telefono" label="Teléfono" />
                    </div>
                </section>

                <section className="rounded-md border border-base-200 p-3">
                    <h3 className="mb-3 text-sm font-semibold text-base-700">Imagen</h3>
                    <div className="flex flex-col gap-3 md:flex-row md:items-center">
                        <div className="flex h-28 w-40 items-center justify-center rounded-md border border-base-200 bg-base-50">
                            {imagen ? (
                                <img
                                    alt="Logo de la empresa"
                                    className="max-h-24 max-w-36 object-contain"
                                    src={imagen}
                                />
                            ) : (
                                <span className="text-xs text-base-500">Sin imagen</span>
                            )}
                        </div>
                        <div className="flex flex-col gap-2">
                            <Button
                                className="w-fit border-primary bg-primary/10 px-4 text-primary hover:bg-primary/20"
                                onClick={() => imageInputRef.current?.click()}
                                text="Seleccionar imagen"
                                type="button"
                                typeButton="custom"
                            />
                            <span className="text-xs text-base-500">
                                Formatos permitidos: imágenes JPG, PNG o similares.
                            </span>
                            <input
                                ref={imageInputRef}
                                accept="image/*"
                                className="hidden"
                                onChange={onImageChange}
                                type="file"
                            />
                        </div>
                    </div>
                </section>

                <section className="rounded-md border border-base-200 p-3">
                    <h3 className="mb-3 text-sm font-semibold text-base-700">Domicilio</h3>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                        <FormField component={Input} name="calle" label="Calle" />
                        <FormField component={Input} name="noExterior" label="Número exterior" />
                        <FormField component={Input} name="noInterior" label="Número interior" />
                        <FormField component={Input} name="colonia" label="Colonia" />
                        <FormField component={Input} name="codigoPostal" label="Código postal" />
                        <SelectConBusqueda
                            error={methods.formState.errors.paisFk?.message}
                            label="País"
                            name="paisFk"
                            onChange={handlePaisChange}
                            options={toOptions(combos.paises)}
                            placeholder="Seleccione un país"
                            value={methods.watch('paisFk')}
                        />
                        <SelectConBusqueda
                            disabled={!methods.watch('paisFk')}
                            error={methods.formState.errors.estadoFk?.message}
                            label="Estado"
                            name="estadoFk"
                            onChange={handleEstadoChange}
                            options={toOptions(combos.estados)}
                            placeholder="Seleccione un estado"
                            required
                            value={methods.watch('estadoFk')}
                        />
                        <SelectConBusqueda
                            disabled={!methods.watch('estadoFk')}
                            error={methods.formState.errors.municipioFk?.message}
                            label="Municipio"
                            name="municipioFk"
                            onChange={handleSelectChange('municipioFk')}
                            options={toOptions(combos.municipios)}
                            placeholder="Seleccione un municipio"
                            required
                            value={methods.watch('municipioFk')}
                        />
                    </div>
                </section>

                <section className="rounded-md border border-base-200 p-3">
                    <h3 className="mb-3 text-sm font-semibold text-base-700">Configuración</h3>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                        <SelectConBusqueda
                            error={methods.formState.errors.unidadMedicaFk?.message}
                            label="Unidad médica"
                            name="unidadMedicaFk"
                            onChange={handleSelectChange('unidadMedicaFk')}
                            options={toOptions(combos.unidadesMedicas)}
                            required
                            placeholder="Seleccione una unidad médica"
                            value={methods.watch('unidadMedicaFk')}
                        />
                        <SelectConBusqueda
                            error={methods.formState.errors.tipoBancoSangreFk?.message}
                            label="Tipo de banco de sangre"
                            name="tipoBancoSangreFk"
                            onChange={handleSelectChange('tipoBancoSangreFk')}
                            options={toOptions(combos.tiposBancoSangre)}
                            placeholder="Seleccione un tipo"
                            required
                            value={methods.watch('tipoBancoSangreFk')}
                        />
                        <SelectConBusqueda
                            error={methods.formState.errors.jefeServicioFk?.message}
                            label="Jefe de servicio"
                            name="jefeServicioFk"
                            onChange={handleSelectChange('jefeServicioFk')}
                            options={toOptions(combos.jefesServicio)}
                            placeholder="Seleccione un jefe"
                            required
                            value={methods.watch('jefeServicioFk')}
                        />
                        <SelectConBusqueda
                            label="Delegación"
                            name="delegaciónFk"
                            error={methods.formState.errors.delegacionFk?.message}
                            onChange={handleSelectChange('delegacionFk')}
                            options={toOptions(combos.delegaciones)}
                            placeholder="Seleccione una delegacion"
                            required
                            value={methods.watch('delegacionFk')}
                        />
                        <SelectConBusqueda
                            error={methods.formState.errors.servicioFk?.message}
                            label="Servicio"
                            name="servicioFk"
                            onChange={handleSelectChange('servicioFk')}
                            options={toOptions(combos.servicios)}
                            placeholder="Seleccione un servicio"
                            required
                            value={methods.watch('servicioFk')}
                        />
                        <FormField
                            component={Input}
                            name="claveAplicacion"
                            label="Clave de aplicación"
                            required
                        />
                        <FormField
                            component={Input}
                            name="clavePresupuestal"
                            label="Clave presupuestal"
                            required
                        />
                        <FormField component={Input} name="contrato" label="Contrato" required />
                        <FormField
                            component={Input}
                            name="instalacionIsbt"
                            label="Instalación ISBT"
                            type="number"
                        />
                    </div>
                    <label className="mt-3 flex items-center gap-2 text-xs font-semibold text-base-700">
                        <input
                            checked={methods.watch('puestoSangrado')}
                            onChange={(event) =>
                                methods.setValue('puestoSangrado', event.target.checked)
                            }
                            type="checkbox"
                        />
                        Puesto de sangrado
                    </label>
                </section>

                <section className="rounded-md border border-base-200 p-3">
                    <h3 className="mb-3 text-sm font-semibold text-base-700">Edades</h3>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                        <FormField
                            component={Input}
                            name="edadMinPaciente"
                            label="Edad mínima del paciente"
                            type="number"
                        />
                        <FormField
                            component={Input}
                            name="edadMaxPaciente"
                            label="Edad máxima del paciente"
                            required
                            type="number"
                        />
                        <FormField
                            component={Input}
                            name="edadMinDonador"
                            label="Edad mínima del donador"
                            required
                            type="number"
                        />
                        <FormField
                            component={Input}
                            name="edadMaxDonador"
                            label="Edad máxima del donador"
                            required
                            type="number"
                        />
                    </div>
                </section>
            </Form>
        </div>
    );
}
