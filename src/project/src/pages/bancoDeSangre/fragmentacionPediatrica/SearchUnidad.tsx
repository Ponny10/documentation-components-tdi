import { useCallback, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import { useDebounce } from 'src/utils/hooks/useDebounce';
import { Input } from 'components/Input';
import type { RootState } from 'store/index';

export const SearchUnidad = () => {
    const { componentes, donador, sangre } = useSelector(
        (state: RootState) => state.bancoDeSangre.fragmentacionPediatrica.searchUnidad,
    );
    const { selectedComponenteFk } = useSelector(
        (state: RootState) => state.bancoDeSangre.fragmentacionPediatrica,
    );
    const [unidad, setUnidad] = useState<string | null>('');

    const dispatch = useDispatch();

    const _search = useCallback(
        (value: string) => {
            dispatch(
                actions.bancoDeSangre.fragmentacionPediatrica.searchUnidadFragmentacionPediatrica(
                    value,
                ),
            );
        },
        [dispatch],
    );

    const { debounced } = useDebounce(_search, 300);

    return (
        <>
            <Input
                name="unidad"
                label="Unidad"
                onChange={(event) => setUnidad(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                        const value = event.currentTarget.value;

                        if (value) {
                            debounced(value);
                        }
                    }
                }}
                placeholder="Clave unidad"
                type="number"
                value={unidad ?? ''}
            />
            <div className="col-span-4">
                <SelectConBusqueda
                    disabled={componentes.length <= 0}
                    name="componente"
                    label="Componente"
                    options={
                        componentes
                            ? componentes.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    value={selectedComponenteFk ?? ''}
                    onChange={(value) =>
                        value === ''
                            ? dispatch(
                                  actions.bancoDeSangre.fragmentacionPediatrica.resetComponentFk(),
                              )
                            : dispatch(
                                  actions.bancoDeSangre.fragmentacionPediatrica.searchTreeFragmentacionPediatrica(
                                      {
                                          componenteFk: Number(value),
                                          folioBolsa: unidad!,
                                      },
                                  ),
                              )
                    }
                />
            </div>
            <div className="col-span-5 col-start-1 row-start-2">
                <Input disabled name="donador" label="Donador" value={donador.donador} />
            </div>
            <div className="row-span-2 col-start-6 row-start-1">
                <TipoSangre
                    grupoRHFk={sangre?.grupoRhFk}
                    grupoSanguineoFk={sangre?.grupoSanguineoFk}
                    borderRadius={6}
                    size={120}
                    fontSize={44}
                />
            </div>
        </>
    );
};
