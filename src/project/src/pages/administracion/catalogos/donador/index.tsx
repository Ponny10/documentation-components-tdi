import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetDonadorColumns } from './DonadorColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalDonador } from './ModalDonador';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _Donador } from 'models/administracion/catalogos/donador';
import type { RootState } from 'store/index';

const DonadorPage = () => {
    const { tipoDerechoHabienteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDerechoHabienteReducer,
    );
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoSanguineoReducer,
    );
    const { grupoRhCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer,
    );
    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );
    const { estadosCivilesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estadosCivilReducer,
    );
    const { tipoDonadorCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDonadorReducer,
    );
    const { convenioCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.convenioReducer,
    );
    const { documentosCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.documentosReducer,
    );
    const { procedenciaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.procedenciaReducer,
    );
    const { escolaridadesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.escolaridadReducer,
    );
    const { religionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.religionesReducer,
    );
    const { ocupacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.ocupacionReducer,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );
    const { paisCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.paisReducer,
    );

    useGetCatalogosDependiente({
        context: 'Donadores',
        selector: (state: RootState) => state.administracion.catalogos.donadorReducer,
        catalogosDependientes: {
            Convenio: convenioCombo,
            Documento: documentosCombo,
            Escolaridad: escolaridadesCombo,
            EstadoCivil: estadosCivilesCombo,
            GrupoRh: grupoRhCombo,
            GrupoSanguineo: grupoSanguineoCombo,
            Ocupacion: ocupacionesCombo,
            Procedencia: procedenciaCombo,
            Religion: religionesCombo,
            Sexo: sexoCombo,
            TipoDerechohabiente: tipoDerechoHabienteCombo,
            TipoDonador: tipoDonadorCombo,
            UnidadMedica: unidadMedicaCombo,
            Pais: paisCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.donadorActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.donadorActions.getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.donadorActions.getCatalogs,
        },
    });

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
    } = useCatalog<_Donador>({
        actions: {
            getSearch: actions.administracion.catalogos.donadorActions.getSearchDonador,
            setCurrentPage: actions.administracion.catalogos.donadorActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.donadorActions.setPageSize,
        },
        getColumns: GetDonadorColumns,
        selector: (state) => state.administracion.catalogos.donadorReducer,
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
    });

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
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
                ModalComponent={ModalDonador}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.donadorActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.donadorActions.updateOrderColumnsVisibility
                }
            />
        </div>
    );
};

export default DonadorPage;
