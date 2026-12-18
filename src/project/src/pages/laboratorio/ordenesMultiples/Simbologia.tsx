import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { Badge } from 'components/Badge';
import { SimbologiaItem } from 'pages/laboratorio/ordenesMultiples/SimbologiaItem';
import { Text } from 'components/Text';
import type { RootState } from 'store/index';
import { TipoOrden } from 'src/utils/constants';
import { tipoOrdenStyles } from './tipoOrdenStyle';

type SimbologiaProps = {
    tipoOrdenId: number;
    onTipoOrdenSelect: (id: TipoOrden) => void;
};

export const Simbologia = ({ tipoOrdenId, onTipoOrdenSelect }: SimbologiaProps) => {
    const selector = useSelector((state: RootState) => state.laboratorio.ordenesMultiples);
    const dispatch = useDispatch();
    const casilla = selector.umbralCasillaResultados;

    useEffect(() => {
        dispatch(actions.laboratorio.ordenesMultiples.getUmbralCasillaResultados());
    }, [dispatch]);

    return (
        <div className="flex flex-row flex-wrap items-center gap-x-6 gap-y-2 my-2">
            <div className="flex flex-row flex-wrap items-center gap-2">
                <Text
                    custom
                    text="Tipo de orden"
                    className="text-base-700 text-center text-xs font-medium"
                />
                <div className="flex flex-wrap gap-2" role="group" aria-label="Tipo de orden">
                    {Object.values(TipoOrden).map((id) => {
                        const style = tipoOrdenStyles[id];
                        return (
                            <Badge
                                key={id}
                                text={style.label}
                                bgColor={`border-l-4 ${style.badge} ${style.border}`}
                                textColor="text-inherit"
                                selected={tipoOrdenId === id}
                                onClick={() => onTipoOrdenSelect(id)}
                            />
                        );
                    })}
                </div>
            </div>
            <div className="flex flex-row flex-wrap items-center gap-2">
                <Text
                    custom
                    text="Simbología de resultados"
                    className="text-base-700 text-center text-xs font-medium"
                />
                <div className="flex flex-wrap gap-2">
                    {casilla &&
                        casilla.map((item) => (
                            <SimbologiaItem
                                key={item.umbralResultadosId}
                                color={item.colorHex}
                                text={item.descripcion}
                            />
                        ))}
                </div>
            </div>
        </div>
    );
};
