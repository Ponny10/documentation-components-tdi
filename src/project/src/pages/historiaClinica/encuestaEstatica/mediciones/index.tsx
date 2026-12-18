// Mediciones.tsx
import { useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

import { MEDICIONES_COLUMNS } from 'mocks/historiaClinica/encuestaEstatica';
import { MedicionesColumns } from 'pages/historiaClinica/encuestaEstatica/MedicionesColumns';
import { Table } from 'components/Table';
import type { _MedidaHCRespuesta } from 'models/historiaClinica';
import type { AppDispatch } from 'store/index';
import type { _Column } from 'models/components/table';
import type {
    _MedicionesFormValues,
    _RespuestaValue,
} from 'pages/historiaClinica/encuestaEstatica/mediciones/mediciones.schema';

type _MedicionesProps = {
    dispatch: AppDispatch;
    mediciones: _MedidaHCRespuesta[];
};

export const Mediciones = ({ dispatch, mediciones }: _MedicionesProps) => {
    const visibleMediciones = useMemo(
        () => mediciones.filter((medicion) => medicion.sexoFk === null),
        [mediciones],
    );

    const respuestasValues = useMemo(
        () =>
            visibleMediciones.reduce<Record<string, _RespuestaValue>>((acc, m) => {
                acc[m.medidasRespuestasId] = m.respuesta?.toString() ?? null;
                return acc;
            }, {}),
        [visibleMediciones],
    );

    const {
        control,
        trigger,
        reset,
        formState: { errors },
    } = useFormContext<_MedicionesFormValues>();

    useEffect(() => {
        reset({ respuestas: respuestasValues });
    }, [respuestasValues, reset]);

    useEffect(() => {
        trigger();
    }, [respuestasValues, trigger]);

    const columns: _Column<_MedidaHCRespuesta>[] = useMemo(
        () =>
            MedicionesColumns({
                orderColumns: MEDICIONES_COLUMNS,
                dispatch,
                control,
                errors,
                trigger,
            }),
        [control, errors, dispatch, trigger],
    );

    return (
        <div className="flex-1 overflow-auto">
            <Table<_MedidaHCRespuesta> columns={columns} data={visibleMediciones} />
        </div>
    );
};
