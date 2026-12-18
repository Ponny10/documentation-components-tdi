import { useEffect, useMemo, useState } from 'react';

import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetMunicipioColumns } from './MunicipioColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalMunicipio } from './ModalMunicipio';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _Municipio } from 'models/administracion/catalogos/municipio';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';

export default () => {
    const [estadoIdSelect, setEstadoIdSelect] = useState<number | string>('');
    const [paisIdSelect, setPaisIdSelect] = useState<number>(143);

    const { estadoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estadoReducer,
    );
    const { paisCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.paisReducer,
    );

    useGetCatalogosDependiente({
        context: 'Municipios',
        selector: (state: RootState) => state.administracion.catalogos.municipioReducer,
        catalogosDependientes: {
            Estados: estadoCombo,
            Pais: paisCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.municipioActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.municipioActions.getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.municipioActions.getCatalogs,
        },
    });

    useEffect(() => {
        if ((paisIdSelect === 0 && paisIdSelect === null) || !paisIdSelect) {
            setEstadoIdSelect('');
            return;
        }
    }, [paisIdSelect]);

    const {
        catalogSelect,
        columns,
        deleteFlag,
        handleItemsPerPageChange,
        handleRefresh,
        handlePageChange,
        info,
        orderColumns,
        results,
        search,
        setCatalogSelect,
        setDeleteFlag,
        setSearch,
        setShowModal,
        showModal,
    } = useCatalog<_Municipio>({
        actions: {
            getSearch: actions.administracion.catalogos.municipioActions.getSearchMunicipio,
            setCurrentPage: actions.administracion.catalogos.municipioActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.municipioActions.setPageSize,
        },
        autoSearch: estadoIdSelect !== '',
        extraParams: { estadoId: estadoIdSelect },
        getColumns: GetMunicipioColumns,
        selector: (state) => state.administracion.catalogos.municipioReducer,
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
    });

    const estadosPorPais = useMemo(() => {
        return estadoCombo && estadoCombo.data.filter((item) => item.fk === paisIdSelect);
    }, [estadoCombo?.data, paisIdSelect, estadoIdSelect]);

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'País',
                        name: 'paisIdSelect',
                        onChange: (value) => setPaisIdSelect(value as number),
                        options: paisCombo
                            ? paisCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : [],
                        type: 'select',
                        value: paisIdSelect,
                    },
                    {
                        disabled: (paisIdSelect === 0 && paisIdSelect === null) || !paisIdSelect,
                        label: 'Estado',
                        name: 'estadoIdSelect',
                        onChange: (value) => setEstadoIdSelect(value as number),
                        options: estadosPorPais
                            ? estadosPorPais.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : [],
                        type: 'select',
                        value: estadoIdSelect,
                    },
                    {
                        disabled:
                            (estadoIdSelect === 0 && estadoIdSelect === null) || !estadoIdSelect,
                        label: 'Buscar',
                        name: 'search',
                        onChange: (e) => setSearch(e.target.value),
                        placeholder: 'Realizar búsqueda...',
                        type: 'input',
                        value: search,
                    },
                ]}
                onAddClick={() => setShowModal(true)}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalMunicipio}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.municipioActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.municipioActions.updateOrderColumnsVisibility
                }
            />
        </div>
    );
};
