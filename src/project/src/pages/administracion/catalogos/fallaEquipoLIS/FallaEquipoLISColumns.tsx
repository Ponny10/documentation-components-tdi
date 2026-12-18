import Button from 'components/Button';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type {
    _FallaEquipoLIS,
    _TransicionFallaEquipoLIS,
} from 'models/administracion/catalogos/fallaEquipoLIS';
import type { _Column } from 'models/components/table';
import { formatDateTime } from 'utils/formatDates';
import lowerFirst from 'utils/lowerFirst';
import { normalizeHex } from 'utils/stateless/hexColor';

const getFallaCellStyle: NonNullable<_Column<_FallaEquipoLIS>['cellStyle']> = (falla) => {
    const color = normalizeHex(falla.estatusFallaEquipoLISColor);
    return color ? { color } : undefined;
};

const columnaAcciones: _OrderColumns = {
    nombre: 'acciones',
    field: 'Acciones',
    orden: 0,
    visible: true,
};

const columnasPredeterminadas: _OrderColumns[] = [
    { nombre: 'equipoLISClave', field: 'Equipo LIS', orden: 1, visible: true },
    { nombre: 'descripcion', field: 'Descripción', orden: 2, visible: true },
    { nombre: 'estatusFallaEquipoLISDescripcion', field: 'Estatus', orden: 3, visible: true },
    { nombre: 'fechaCreo', field: 'Fecha de registro', orden: 4, visible: true },
    { nombre: 'usuarioCreo', field: 'Registró', orden: 5, visible: true },
    { nombre: 'fechaModifico', field: 'Última modificación', orden: 6, visible: true },
    { nombre: 'usuarioModifico', field: 'Modificó', orden: 7, visible: true },
];

export function getFallaEquipoLISColumns({
    orderColumns,
    fallaIdEnviandoCorreo,
    onEditar,
    onConfirmar,
    onEnviarCorreo,
}: {
    orderColumns: _OrderColumns[];
    fallaIdEnviandoCorreo: number | null;
    onEditar: (falla: _FallaEquipoLIS) => void;
    onConfirmar: (falla: _FallaEquipoLIS, transicion: _TransicionFallaEquipoLIS) => void;
    onEnviarCorreo: (falla: _FallaEquipoLIS) => void;
}): _Column<_FallaEquipoLIS>[] {
    const columnas = orderColumns?.length ? [...orderColumns] : [...columnasPredeterminadas];
    if (!columnas.some(({ nombre }) => nombre.toLowerCase() === 'acciones')) {
        columnas.unshift(columnaAcciones);
    }

    return columnas
        .sort((a, b) => a.orden - b.orden)
        .map((columna) => {
            const accessor = lowerFirst(columna.nombre);
            const base = {
                ...columna,
                header: columna.field,
                accessor,
                cellStyle: getFallaCellStyle,
            };

            switch (accessor) {
                case 'acciones':
                    return {
                        ...base,
                        cellStyle: undefined,
                        sortable: false,
                        width: '168px',
                        render: (falla) => {
                            const estatus = falla.estatusFallaEquipoLISDescripcion
                                ?.trim()
                                .toLowerCase();
                            const cerrada = estatus === 'cerrada' || estatus === 'cerrado';
                            const cancelada = estatus === 'cancelada' || estatus === 'cancelado';
                            const bloqueo = {
                                disabled: cerrada || cancelada,
                                reasonDisabled: cerrada
                                    ? 'La falla ya está cerrada.'
                                    : cancelada
                                      ? 'La falla ya está cancelada.'
                                      : undefined,
                            };
                            const enviandoCorreo = fallaIdEnviandoCorreo === falla.fallaEquipoLISId;
                            const otroEnvioEnCurso =
                                fallaIdEnviandoCorreo !== null && !enviandoCorreo;

                            return (
                                <div className="flex items-center gap-1">
                                    <Button
                                        {...bloqueo}
                                        svgName="pencil"
                                        svgPosition="only"
                                        svgSize={18}
                                        tooltip="Editar falla"
                                        typeButton="custom"
                                        className="size-8 px-0 text-inherit hover:opacity-75"
                                        onClick={() => onEditar(falla)}
                                    />
                                    <Button
                                        {...bloqueo}
                                        svgName="check2_all"
                                        svgPosition="only"
                                        svgSize={18}
                                        tooltip="Cerrar falla"
                                        typeButton="custom"
                                        className="size-8 px-0 text-inherit hover:opacity-75"
                                        onClick={() => onConfirmar(falla, 'Cerrar')}
                                    />
                                    <Button
                                        {...bloqueo}
                                        svgName="ban"
                                        svgPosition="only"
                                        svgSize={18}
                                        tooltip="Cancelar falla"
                                        typeButton="custom"
                                        className="size-8 px-0 text-inherit hover:opacity-75"
                                        onClick={() => onConfirmar(falla, 'Cancelar')}
                                    />
                                    <Button
                                        disabled={bloqueo.disabled || otroEnvioEnCurso}
                                        reasonDisabled={
                                            bloqueo.reasonDisabled ??
                                            (otroEnvioEnCurso
                                                ? 'Hay un envío de correo en curso.'
                                                : undefined)
                                        }
                                        loading={enviandoCorreo}
                                        svgName="send"
                                        svgPosition="only"
                                        svgSize={18}
                                        tooltip={
                                            enviandoCorreo ? 'Enviando correo' : 'Enviar correo'
                                        }
                                        typeButton="custom"
                                        className="size-8 px-0 text-inherit hover:opacity-75"
                                        onClick={() => onEnviarCorreo(falla)}
                                    />
                                </div>
                            );
                        },
                    };
                case 'equipoLISFk':
                    return { ...base, accessor: 'equipoLISClave' };
                case 'estatusFallaEquipoLISFk':
                case 'estatusFallaEquipoLISDescripcion':
                    return {
                        ...base,
                        accessor: 'estatusFallaEquipoLISDescripcion',
                    };
                case 'fechaCreo':
                case 'fechaModifico':
                    return { ...base, render: (falla) => formatDateTime(falla[accessor]) };
                case 'descripcion':
                    return { ...base, width: '280px' };
                default:
                    return base;
            }
        });
}
