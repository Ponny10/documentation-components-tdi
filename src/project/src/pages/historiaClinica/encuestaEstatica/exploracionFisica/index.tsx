import { useMemo } from 'react';

import { EXPLORACIONES_COLUMNS } from 'mocks/historiaClinica/encuestaEstatica';
import { ExploracionesColumns } from '../MedicionesColumns';
import { Table } from 'components/Table';
import type { _Column } from 'models/components/table';
import type { _ExploracionHCRespuesta } from 'models/historiaClinica';
import type { _MedicionesMock } from 'mocks/historiaClinica/encuestaEstatica';
import type { AppDispatch } from 'store/index';

type _ExploracionFisicaProps = {
    dispatch: AppDispatch;
    exploraciones: _ExploracionHCRespuesta[];
};

export const ExploracionFisica = ({ dispatch, exploraciones }: _ExploracionFisicaProps) => {
    const columns: _Column<_ExploracionHCRespuesta>[] = useMemo(
        () => ExploracionesColumns({ dispatch, orderColumns: EXPLORACIONES_COLUMNS }),
        [EXPLORACIONES_COLUMNS],
    );

    return (
        <div className="flex-1 overflow-auto">
            <Table<_ExploracionHCRespuesta> columns={columns} data={exploraciones} />
        </div>
    );
};
