import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetPacienteColumns } from './PacienteColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalPaciente } from './ModalPaciente';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _Paciente } from 'models/administracion/catalogos/paciente';
import type { RootState } from 'store/index';

const CATALOGOS_EXCLUIDOS = ['Diagnostico'] as const;

const PacientePage = () => {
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
    const { convenioCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.convenioReducer,
    );
    const { procedenciaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.procedenciaReducer,
    );
    const { ocupacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.ocupacionReducer,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );
    const { especialidadesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.especialidadesReducer,
    );
    const { paisCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.paisReducer,
    );

    useGetCatalogosDependiente({
        context: 'Pacientes',
        excludedDependencies: CATALOGOS_EXCLUIDOS,
        selector: (state: RootState) => state.administracion.catalogos.pacienteReducer,
        catalogosDependientes: {
            Convenio: convenioCombo,
            Especialidad: especialidadesCombo,
            EstadoCivil: estadosCivilesCombo,
            GrupoRh: grupoRhCombo,
            GrupoSanguineo: grupoSanguineoCombo,
            Ocupacion: ocupacionesCombo,
            Procedencia: procedenciaCombo,
            Sexo: sexoCombo,
            TipoDerechohabiente: tipoDerechoHabienteCombo,
            UnidadMedica: unidadMedicaCombo,
            Pais: paisCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.pacienteActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.pacienteActions.getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.pacienteActions.getCatalogs,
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
    } = useCatalog<_Paciente>({
        actions: {
            getSearch: actions.administracion.catalogos.pacienteActions.getSearchPaciente,
            setCurrentPage: actions.administracion.catalogos.pacienteActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.pacienteActions.setPageSize,
        },
        getColumns: GetPacienteColumns,
        selector: (state) => state.administracion.catalogos.pacienteReducer,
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
                ModalComponent={ModalPaciente}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.pacienteActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.pacienteActions.updateOrderColumnsVisibility
                }
            />
        </div>
    );
};

export default PacientePage;
