import { useEffect, useMemo } from 'react';

import { useFormContext, useWatch } from 'react-hook-form';

import { MEDICIONES_COLUMNS } from 'mocks/historiaClinica/encuestaEstatica';
import { MedicionesColumns } from 'pages/historiaClinica/encuestaEstatica/MedicionesColumns';
import { Table } from 'components/Table';
import { FECHA_DEPENDE_DE, MEDIDA_FK } from '../mediciones/mediciones.constants';
import type { _Column } from 'models/components/table';
import type { _MedidaHCRespuesta } from 'models/historiaClinica';
import type { AppDispatch } from 'store/index';
import type {
    _MedicionesFormValues,
    _RespuestaValue,
} from 'pages/historiaClinica/encuestaEstatica/mediciones/mediciones.schema';

type _MedicionesProps = {
    dispatch: AppDispatch;
    mediciones: _MedidaHCRespuesta[];
};

const CAMPOS_DEPENDIENTES_DE_GESTAS = [140, 141, 142, 144, 19, 149]; // medidasFk de los campos que dependen de "Número de gestas"
const MEDIDA_GESTAS_FK = 143;

const sortMedicionesConDependientes = (data: _MedidaHCRespuesta[]): _MedidaHCRespuesta[] => {
    const sorted = [...data].sort((a, b) => a.orden - b.orden);

    const gestas = sorted.find((m) => m.medidasFk === MEDIDA_GESTAS_FK);
    if (!gestas) {
        return sorted;
    }

    const dependientesSet = new Set(CAMPOS_DEPENDIENTES_DE_GESTAS);

    const dependientes = sorted
        .filter((m) => dependientesSet.has(m.medidasFk))
        .sort((a, b) => a.orden - b.orden);

    const resto = sorted.filter(
        (m) => m.medidasFk !== MEDIDA_GESTAS_FK && !dependientesSet.has(m.medidasFk),
    );

    const antes = resto.filter((m) => m.orden < gestas.orden);
    const despues = resto.filter((m) => m.orden >= gestas.orden);

    return [...antes, gestas, ...dependientes, ...despues];
};

export const AntecedentesGineco = ({ dispatch, mediciones }: _MedicionesProps) => {
    const filteredMedicionesGinecoObstreticos = useMemo(() => {
        const ginecoData = mediciones.filter((opcion) => opcion.sexoFk === 2);

        const gestas = ginecoData.find((m) => m.medidasFk === MEDIDA_GESTAS_FK);
        const gestasValue = Number(gestas?.respuesta);

        const hasGestas = Number.isInteger(gestasValue) && gestasValue > 0;
        const data = hasGestas
            ? ginecoData
            : ginecoData.filter((m) => !CAMPOS_DEPENDIENTES_DE_GESTAS.includes(m.medidasFk));

        return sortMedicionesConDependientes(data);
    }, [mediciones]);

    const respuestasValues = useMemo(
        () =>
            filteredMedicionesGinecoObstreticos.reduce<Record<string, _RespuestaValue>>(
                (acc, m) => {
                    acc[m.medidasRespuestasId] = m.respuesta?.toString() ?? null;
                    return acc;
                },
                {},
            ),
        [filteredMedicionesGinecoObstreticos],
    );

    const {
        control,
        trigger,
        reset,
        formState: { errors },
    } = useFormContext<_MedicionesFormValues>();
    const respuestasActuales = useWatch({ control, name: 'respuestas' });
    const valorDe = (fk: number) => {
        const medida = filteredMedicionesGinecoObstreticos.find((m) => m.medidasFk === fk);
        return respuestasActuales?.[medida?.medidasRespuestasId ?? ''];
    };
    const respuestaDe = (fk: number) => Number(valorDe(fk)) || 0;
    const gestasActuales = respuestaDe(MEDIDA_FK.GESTAS);
    const sumaActual = [MEDIDA_FK.CESAREAS, MEDIDA_FK.PARTOS, MEDIDA_FK.ABORTOS].reduce(
        (total, fk) => total + respuestaDe(fk),
        0,
    );
    const bloquearConteosVacios = gestasActuales > 1 && sumaActual === gestasActuales;
    const fechasBloqueadas = new Set(
        bloquearConteosVacios
            ? Object.entries(FECHA_DEPENDE_DE)
                  .filter(([, conteoFk]) => {
                      if (conteoFk === undefined) return false;
                      const valor = valorDe(conteoFk);
                      return valor === null || valor === undefined || valor === '';
                  })
                  .map(([fechaFk]) => Number(fechaFk))
            : [],
    );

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
                bloquearConteosVacios,
                fechasBloqueadas,
            }),
        [
            dispatch,
            control,
            errors,
            trigger,
            bloquearConteosVacios,
            respuestasActuales,
            filteredMedicionesGinecoObstreticos,
        ],
    );

    return (
        <div className="flex-1 overflow-auto h-full">
            <Table<_MedidaHCRespuesta>
                columns={columns}
                data={filteredMedicionesGinecoObstreticos}
            />
        </div>
    );
};
