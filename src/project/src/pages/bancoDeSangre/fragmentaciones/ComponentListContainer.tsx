import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { fragmentacionesSelectors } from 'store/slices/bancoDeSangre/fragmentaciones';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import SelectableList from 'src/shared/general/SelectableList';
import SelectedCounter from 'src/shared/general/SelectedCounter';
import { Text } from 'components/Text';
import type { RootState } from 'store/index';
import { Skeleton } from 'components/Skeleton';

const ITEM_HEIGHT = 'h-10';
const SKELETON_TEXT_WIDTHS = [
    'w-3/4',
    'w-2/3',
    'w-5/6',
    'w-1/2',
    'w-3/4',
    'w-2/3',
    'w-5/6',
    'w-1/2',
];

const ComponentesSkeleton = () => (
    <div className="flex flex-col gap-2" aria-busy="true">
        {SKELETON_TEXT_WIDTHS.map((textWidth, i) => (
            <div
                key={i}
                className={`flex ${ITEM_HEIGHT} items-center gap-3 rounded-sm border border-base-100 px-3`}>
                <Skeleton variant="circle" className="h-5 w-5 shrink-0" />
                <Skeleton className={`h-4 ${textWidth}`} />
            </div>
        ))}
    </div>
);

const ComponentListContainer = () => {
    const componentesUI = useSelector((state: RootState) =>
        fragmentacionesSelectors.selectComponentesUI(state),
    );
    const selectedCount = useSelector((state: RootState) =>
        fragmentacionesSelectors.selectSelectedComponentesCount(state),
    );
    const selectedFoliosCount = useSelector((state: RootState) =>
        fragmentacionesSelectors.selectSelectedFoliosCount(state),
    );
    const loadingFragmentar = useSelector((state: RootState) =>
        fragmentacionesSelectors.selectLoadingFragmentar(state),
    );
    const dispatch = useDispatch();

    const reasonsDisabled: string[] = [];
    if (selectedCount === 0) {
        reasonsDisabled.push('Selecciona al menos un componente');
    }
    if (selectedFoliosCount === 0) {
        reasonsDisabled.push('Selecciona al menos una bolsa');
    }

    const canFragmentar = reasonsDisabled.length === 0;

    return (
        <div className="flex flex-col min-h-0 w-full p-2 border rounded-sm border-base-100">
            <Text
                text="Componentes"
                className="text-center text-2xl font-semibold text-base-700 mb-2"
                custom
            />
            <div className="flex-1 min-h-0 overflow-y-auto">
                {componentesUI.length === 0 ? (
                    <ComponentesSkeleton />
                ) : (
                    <SelectableList
                        className="flex flex-col gap-2 "
                        options={componentesUI.map((componente) => ({
                            id: componente.id,
                            label: componente.descripcion,
                        }))}
                        selectedIds={componentesUI
                            .filter((componente) => componente.checked)
                            .map((componente) => componente.id)}
                        onChange={(id) => {
                            dispatch(
                                actions.bancoDeSangre.fragmentaciones.toggleComponenteChecked(id),
                            );
                        }}
                    />
                )}
            </div>
            <Divider />
            <div className="p-2 flex flex-row items-center justify-between">
                <SelectedCounter count={selectedCount} />
                <Button
                    text="Fragmentar"
                    disabled={!canFragmentar}
                    reasonDisabled={reasonsDisabled}
                    loading={loadingFragmentar}
                    onClick={() => dispatch(actions.bancoDeSangre.fragmentaciones.fragmentar())}
                    typeButton="secondary"
                />
            </div>
        </div>
    );
};

export default ComponentListContainer;
