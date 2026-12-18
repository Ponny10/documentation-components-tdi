import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import Button from 'components/Button';
import Form from 'components/Form';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _InputProps } from 'models/components/input';
import type { _IngresoExterno } from 'models/dashboard/ingresosExterno';
import { schemaIngresoExterno, type _SchemaIngresoExterno } from './schemaIngresoExterno';
import { Divider } from 'components/Divider';

type _IngresoExternoDetalleModalProps = {
    ingreso: _IngresoExterno | null;
    isOpen: boolean;
    onClose: () => void;
};

type _ReadOnlyField = {
    label: string;
    name: string;
};

const emptyIngresoExterno: _SchemaIngresoExterno = {
    ingresoExternoId: '',
    clave: '',
    envia: '',
    unidadMedicaFk: '',
    unidadMedica: '',
    unidadMedicaOrigenFk: '',
    unidadMedicaOrigen: '',
    comentarios: '',
    usuarioCreoFk: '',
    usuarioCreo: '',
    fechaCreo: '',
    usuarioModificoFk: '',
    usuarioModifico: '',
    fechaModifico: '',
    totalBolsas: '',
    detalles: [],
};

const ingresoFields: _ReadOnlyField[] = [
    { name: 'ingresoExternoId', label: 'Id' },
    { name: 'clave', label: 'Ingreso' },
    { name: 'envia', label: 'Envia' },
    { name: 'unidadMedicaFk', label: 'Unidad medica id' },
    { name: 'unidadMedica', label: 'Unidad medica' },
    { name: 'unidadMedicaOrigenFk', label: 'Unidad origen id' },
    { name: 'unidadMedicaOrigen', label: 'Unidad origen' },
    { name: 'totalBolsas', label: 'Total bolsas' },
    { name: 'usuarioCreoFk', label: 'Usuario creo id' },
    { name: 'usuarioCreo', label: 'Usuario creo' },
    { name: 'fechaCreo', label: 'Fecha creo' },
    { name: 'usuarioModificoFk', label: 'Usuario modifico id' },
    { name: 'usuarioModifico', label: 'Usuario modifico' },
    { name: 'fechaModifico', label: 'Fecha modifico' },
    { name: 'comentarios', label: 'Comentarios' },
];

const detalleFields: _ReadOnlyField[] = [
    { name: 'ingresoExternoDetalleId', label: 'Detalle id' },
    { name: 'unidad', label: 'Unidad' },
    { name: 'nombre', label: 'Nombre' },
    { name: 'apPaterno', label: 'Primer apellido' },
    { name: 'apMaterno', label: 'Segundo apellido' },
    { name: 'grupoSanguineoFk', label: 'Grupo sanguineo id' },
    { name: 'grupoSanguineo', label: 'Grupo sanguineo' },
    { name: 'grupoRhFk', label: 'Grupo RH id' },
    { name: 'grupoRh', label: 'Grupo RH' },
    { name: 'sexoFk', label: 'Sexo id' },
    { name: 'sexo', label: 'Sexo' },
    { name: 'tipoExtraccionFk', label: 'Tipo extraccion id' },
    { name: 'tipoExtraccion', label: 'Tipo extraccion' },
    { name: 'tipoDonacionFk', label: 'Tipo donacion id' },
    { name: 'tipoDonacion', label: 'Tipo donacion' },
    { name: 'anticoagulanteFk', label: 'Anticoagulante id' },
    { name: 'anticoagulante', label: 'Anticoagulante' },
    { name: 'du', label: 'DU' },
    { name: 'fechaExt', label: 'Fecha extraccion' },
    { name: 'fechaNacimiento', label: 'Fecha nacimiento' },
    { name: 'hb', label: 'HB' },
    { name: 'hto', label: 'HTO' },
    { name: 'leu', label: 'LEU' },
    { name: 'plt', label: 'PLT' },
    { name: 'idee', label: 'IDEE' },
    { name: 'pacienteFk', label: 'Paciente id' },
    { name: 'paciente', label: 'Paciente' },
];

const toText = (value?: string | number | null) =>
    value === undefined || value === null ? '' : String(value);

const formatDate = (value?: string | null) => {
    if (!value) return '';

    const date = new Date(value);

    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('es-MX');
};

const formatDateTime = (value?: string | null) => {
    if (!value) return '';

    const date = new Date(value);

    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('es-MX');
};

const mapIngresoToForm = (ingreso: _IngresoExterno): _SchemaIngresoExterno => ({
    ingresoExternoId: toText(ingreso.ingresoExternoId),
    clave: toText(ingreso.clave),
    envia: toText(ingreso.envia),
    unidadMedicaFk: toText(ingreso.unidadMedicaFk),
    unidadMedica: toText(ingreso.unidadMedica),
    unidadMedicaOrigenFk: toText(ingreso.unidadMedicaOrigenFk),
    unidadMedicaOrigen: toText(ingreso.unidadMedicaOrigen),
    comentarios: toText(ingreso.comentarios),
    usuarioCreoFk: toText(ingreso.usuarioCreoFk),
    usuarioCreo: toText(ingreso.usuarioCreo),
    fechaCreo: formatDateTime(ingreso.fechaCreo),
    usuarioModificoFk: toText(ingreso.usuarioModificoFk),
    usuarioModifico: toText(ingreso.usuarioModifico),
    fechaModifico: formatDateTime(ingreso.fechaModifico),
    totalBolsas: toText(ingreso.totalBolsas),
    detalles: ingreso.detalles.map((detalle) => ({
        ingresoExternoDetalleId: toText(detalle.ingresoExternoDetalleId),
        unidad: toText(detalle.unidad),
        nombre: toText(detalle.nombre),
        apPaterno: toText(detalle.apPaterno),
        apMaterno: toText(detalle.apMaterno),
        grupoSanguineoFk: toText(detalle.grupoSanguineoFk),
        grupoSanguineo: toText(detalle.grupoSanguineo),
        grupoRhFk: toText(detalle.grupoRhFk),
        grupoRh: toText(detalle.grupoRh),
        sexoFk: toText(detalle.sexoFk),
        sexo: toText(detalle.sexo),
        tipoExtraccionFk: toText(detalle.tipoExtraccionFk),
        tipoExtraccion: toText(detalle.tipoExtraccion),
        tipoDonacionFk: toText(detalle.tipoDonacionFk),
        tipoDonacion: toText(detalle.tipoDonacion),
        anticoagulanteFk: toText(detalle.anticoagulanteFk),
        anticoagulante: toText(detalle.anticoagulante),
        du: toText(detalle.du),
        fechaExt: formatDate(detalle.fechaExt),
        fechaNacimiento: formatDate(detalle.fechaNacimiento),
        hb: toText(detalle.hb),
        hto: toText(detalle.hto),
        leu: toText(detalle.leu),
        plt: toText(detalle.plt),
        idee: toText(detalle.idee),
        pacienteFk: toText(detalle.pacienteFk),
        paciente: toText(detalle.paciente),
    })),
});

const ReadOnlyField = ({ label, name }: _ReadOnlyField) => (
    <FormField<_InputProps> component={Input} disabled label={label} name={name} />
);

export default function IngresoExternoDetalleModal({
    ingreso,
    isOpen,
    onClose,
}: _IngresoExternoDetalleModalProps) {
    const methods = useForm<_SchemaIngresoExterno>({
        defaultValues: emptyIngresoExterno,
        resolver: zodResolver(schemaIngresoExterno),
    });
    const { reset, watch } = methods;
    const detalles = watch('detalles');

    useEffect(() => {
        reset(ingreso ? mapIngresoToForm(ingreso) : emptyIngresoExterno);
    }, [ingreso, reset]);

    const handleSubmit = () => undefined;

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={960}>
            <Text
                custom
                className="text-center text-xl font-medium text-base-700"
                text="Visualizar ingreso externo"
                type="h2"
            />
            <Divider className="mt-3 mb-3" />
            <div className="flex max-h-[85vh] flex-col gap-4 overflow-y-auto pr-2">
                {!ingreso ? (
                    <p className="py-6 text-center text-sm text-base-700">
                        Cargando ingreso externo.
                    </p>
                ) : (
                    <Form methods={methods} onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                            {ingresoFields.map((field) => (
                                <ReadOnlyField key={field.name} {...field} />
                            ))}
                        </div>

                        <div className="mt-4 flex flex-col gap-3">
                            <Text
                                custom
                                className="text-lg font-semibold text-base-700"
                                text="Detalles"
                                type="h3"
                            />

                            {detalles.length === 0 ? (
                                <p className="rounded-sm border border-base-200 p-4 text-center text-sm text-base-700">
                                    No hay detalles registrados.
                                </p>
                            ) : (
                                detalles.map((_, index) => (
                                    <section
                                        className="rounded-sm border border-base-200 p-3"
                                        key={index}>
                                        <Text
                                            custom
                                            className="mb-3 font-semibold text-base-700"
                                            text={`Detalle ${index + 1}`}
                                            type="h4"
                                        />
                                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                                            {detalleFields.map((field) => (
                                                <ReadOnlyField
                                                    key={`${index}-${field.name}`}
                                                    label={field.label}
                                                    name={`detalles.${index}.${field.name}`}
                                                />
                                            ))}
                                        </div>
                                    </section>
                                ))
                            )}
                        </div>

                        <div className="mt-4 flex justify-end">
                            <Button
                                className="min-w-28"
                                onClick={onClose}
                                text="Cerrar"
                                type="button"
                                typeButton="outline"
                            />
                        </div>
                    </Form>
                )}
            </div>
        </Modal>
    );
}
