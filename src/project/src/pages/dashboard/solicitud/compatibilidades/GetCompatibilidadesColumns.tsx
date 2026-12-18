import lowerFirst from 'src/utils/lowerFirst';
import type {
    _SolicitudCompatibilidadFila,
    _SolicitudCompatibilidadesColumnProps,
} from 'models/dashboard/solicitud';
import { Svg } from 'components/Svg';

export const GetCrearCompatibilidadesColumns = ({
    orderColumns,
    compatibilidadesBD,
    imprimirCompatibilidad,
    imprimirCruzada,
    impresionesEnProceso,
}: _SolicitudCompatibilidadesColumnProps) => {
    if (orderColumns === undefined) {
        return [];
    }

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);

    const mapperColumns = visibleColumnsOrder.map((col) => {
        switch (col.nombre) {
            case 'grupoSanguineoDisponente':
                return {
                    ...col,
                    accessor: col.nombre,
                    header: col.field,
                    render: (row: Partial<_SolicitudCompatibilidadFila>) =>
                        `${row.grupoSanguineoDisponente ?? ''}`,
                    width: '150px',
                };

            case 'compatible':
                return {
                    ...col,
                    accessor: col.nombre,
                    header: col.field,
                    render: (row: Partial<_SolicitudCompatibilidadFila>) =>
                        row.compatible ? 'Sí' : 'No',
                    width: '120px',
                };

            case 'transfundida':
                return {
                    ...col,
                    accessor: col.nombre,
                    header: col.field,
                    render: (row: Partial<_SolicitudCompatibilidadFila>) =>
                        row.transfundida ? 'Sí' : 'No',
                    width: '120px',
                };

            default:
                return {
                    ...col,
                    accessor: lowerFirst(col.nombre),
                    header: col.field,
                    width:
                        col.nombre === 'componente'
                            ? '180px'
                            : col.nombre === 'donadorNombre'
                              ? '200px'
                              : '',
                };
        }
    });

    return [
        {
            nombre: 'acciones',
            accessor: 'acciones',
            header: 'Acciones',
            visible: true,
            sortable: false,
            width: '100px',
            render: (row: _SolicitudCompatibilidadFila) => {
                const id = row.compatibilidadId;
                if (!compatibilidadesBD.includes(row) || !id || id <= 0) return null;
                const compatibilidadLoading = impresionesEnProceso.compatibilidad.includes(id);
                const cruzadaLoading = impresionesEnProceso.cruzada.includes(id);
                return (
                    <div className="flex items-center justify-center gap-3">
                        <Svg
                            name="printer_blood"
                            size={22}
                            tooltip="Reimprimir etiquetas de compatibilidad"
                            loading={compatibilidadLoading}
                            clickable={!compatibilidadLoading}
                            onClick={() => imprimirCompatibilidad(id)}
                        />
                        <Svg
                            name="printer"
                            size={22}
                            tooltip="Reimprimir etiquetas cruzadas"
                            loading={cruzadaLoading}
                            clickable={!cruzadaLoading}
                            onClick={() => imprimirCruzada(id)}
                        />
                    </div>
                );
            },
        },
        ...mapperColumns,
    ];
};
