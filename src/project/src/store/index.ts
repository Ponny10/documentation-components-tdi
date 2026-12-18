import { combineSlices, configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';

import { authActions, authReducers } from 'store/slices/auth';
import { citaAgendaSlice } from 'store/slices/citaAgenda';
import { generalActions, generalSlice } from 'store/slices/general';
import { registerActions, type RootState as FullRootState } from 'store/slices';
import { loadPersistedState, savePersistedState } from 'store/localPersistence';
import { loadModuleSagas } from 'store/sagas';
import { watchAuthSagas } from 'store/sagas/auth';
import type { _Toast } from 'models/components/toast';

export type RootState = FullRootState;

const rootReducer = combineSlices({
    auth: authReducers,
    citaAgenda: citaAgendaSlice.reducer,
    general: generalSlice.reducer,
});

type CoreState = ReturnType<typeof rootReducer>;
type PersistedRootState = Pick<CoreState, 'auth' | 'citaAgenda'>;

const initialState = rootReducer(undefined, { type: '@@local-persist/init' });
const persistedState = loadPersistedState<PersistedRootState>('root');
const preloadedState: CoreState = {
    ...initialState,
    ...persistedState,
    citaAgenda: {
        ...initialState.citaAgenda,
        ...persistedState?.citaAgenda,
        loadingMonths: {},
        configurationLoading: false,
    },
};

const sagaMiddleware = createSagaMiddleware();
const listenerMiddleware = createListenerMiddleware<CoreState>();

export const store = configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            immutableCheck: false,
            thunk: false,
        }).concat(listenerMiddleware.middleware, sagaMiddleware),
    // devTools: process.env.NODE_ENV !== "production",
});

listenerMiddleware.startListening({
    predicate: (_action, currentState, previousState) =>
        currentState.auth !== previousState.auth ||
        currentState.citaAgenda !== previousState.citaAgenda,
    effect: async (_action, listenerApi) => {
        const state = listenerApi.getState();
        savePersistedState('root', {
            auth: state.auth,
            citaAgenda: {
                ...state.citaAgenda,
                loadingMonths: {},
                configurationLoading: false,
            },
        });
    },
});

sagaMiddleware.run(watchAuthSagas);

export type StoreModule =
    | 'tabs'
    | 'administracion'
    | 'bancoDeSangre'
    | 'consultaExterna'
    | 'citaAgenda'
    | 'dashboard'
    | 'firmas'
    | 'searchPaciente'
    | 'ubicacion'
    | 'notificacion'
    | 'configuracionToken'
    | 'historiaClinica'
    | 'laboratorio'
    | 'seguridad';

const reducerLoads = new Map<StoreModule, Promise<void>>();
const sagaLoads = new Map<StoreModule, Promise<void>>();

const loadReducer = async (module: StoreModule) => {
    switch (module) {
        case 'tabs': {
            const dashboard = reducerLoads.get('dashboard');
            if (dashboard) return dashboard;
            const { tabsActions, tabsSlice } = await import('store/slices/dashboard/tabsSlice');
            rootReducer.inject({
                reducerPath: 'dashboard',
                reducer: combineSlices({ tabs: tabsSlice.reducer }),
            });
            registerActions(
                'dashboard',
                { tabs: tabsActions } as typeof import('store/slices/dashboard').dashboardActions,
            );
            break;
        }
        case 'administracion': {
            const { administracionActions, administracionReducers } =
                await import('store/slices/administracion');
            rootReducer.inject({ reducerPath: 'administracion', reducer: administracionReducers });
            registerActions('administracion', administracionActions);
            break;
        }
        case 'bancoDeSangre': {
            const { bancoDeSangreActions, bancoDeSangreReducers } =
                await import('store/slices/bancoDeSangre');
            rootReducer.inject({ reducerPath: 'bancoDeSangre', reducer: bancoDeSangreReducers });
            registerActions('bancoDeSangre', bancoDeSangreActions);
            break;
        }
        case 'consultaExterna': {
            const { consultaExternaActions, consultaExternaReducers } =
                await import('store/slices/consultaExterna');
            rootReducer.inject({ reducerPath: 'consultaExterna', reducer: consultaExternaReducers });
            registerActions('consultaExterna', consultaExternaActions);
            break;
        }
        case 'dashboard': {
            const { dashboardActions, dashboardReducers } =
                await import('store/slices/dashboard');
            rootReducer.inject(
                { reducerPath: 'dashboard', reducer: dashboardReducers },
                { overrideExisting: true },
            );
            registerActions('dashboard', dashboardActions);
            break;
        }
        case 'firmas': {
            const { firmasActions, firmasSlice } = await import('store/slices/general/firmas');
            rootReducer.inject({ reducerPath: 'firmas', reducer: firmasSlice.reducer });
            registerActions('firmas', firmasActions);
            break;
        }
        case 'searchPaciente': {
            const { searchPacienteActions, searchPacienteSlice } =
                await import('store/slices/general/searchPacienteSlice');
            rootReducer.inject({ reducerPath: 'searchPaciente', reducer: searchPacienteSlice.reducer });
            registerActions('searchPaciente', searchPacienteActions);
            break;
        }
        case 'ubicacion': {
            const { ubicacionActions, ubicacionSlice } =
                await import('store/slices/general/ubicaciones');
            rootReducer.inject({ reducerPath: 'ubicacion', reducer: ubicacionSlice.reducer });
            registerActions('ubicacion', ubicacionActions);
            break;
        }
        case 'notificacion': {
            const { notificacionesActions, notificacionesSlice } =
                await import('store/slices/general/notificaciones');
            rootReducer.inject({ reducerPath: 'notificacion', reducer: notificacionesSlice.reducer });
            registerActions('notificacion', notificacionesActions);
            break;
        }
        case 'configuracionToken': {
            const { configuracionTokenActions, configuracionTokenSlice } =
                await import('store/slices/general/configuracionToken');
            rootReducer.inject({
                reducerPath: 'configuracionToken',
                reducer: configuracionTokenSlice.reducer,
            });
            registerActions('configuracionToken', configuracionTokenActions);
            break;
        }
        case 'historiaClinica': {
            const { historiaClinicaActions, historiaClinicaSlice } =
                await import('store/slices/historiaClinica');
            rootReducer.inject({
                reducerPath: 'historiaClinica',
                reducer: historiaClinicaSlice.reducer,
            });
            registerActions('historiaClinica', historiaClinicaActions);
            break;
        }
        case 'laboratorio': {
            const { laboratorioActions, laboratorioReducers } =
                await import('store/slices/laboratorio');
            rootReducer.inject({ reducerPath: 'laboratorio', reducer: laboratorioReducers });
            registerActions('laboratorio', laboratorioActions);
            break;
        }
        case 'seguridad': {
            const { seguridadActions, seguridadReducers } = await import('store/slices/seguridad');
            rootReducer.inject({ reducerPath: 'seguridad', reducer: seguridadReducers });
            registerActions('seguridad', seguridadActions);
            break;
        }
        case 'citaAgenda':
            return;
    }
    store.dispatch({ type: `@@store/${module}/ready` });
};

const loadSaga = async (module: StoreModule) => {
    const watchers = await loadModuleSagas(module);
    watchers.forEach((watcher) => sagaMiddleware.run(watcher));
};

const loadOnce = (
    cache: Map<StoreModule, Promise<void>>,
    module: StoreModule,
    load: (module: StoreModule) => Promise<void>,
) => {
    const existing = cache.get(module);
    if (existing) return existing;
    const pending = load(module).catch((error: unknown) => {
        cache.delete(module);
        throw error;
    });
    cache.set(module, pending);
    return pending;
};

export const ensureModules = async (modules: readonly StoreModule[]) => {
    const unique = [...new Set(modules)];
    await Promise.all(unique.map((module) => loadOnce(reducerLoads, module, loadReducer)));
    await Promise.all(unique.map((module) => loadOnce(sagaLoads, module, loadSaga)));
};

export const ensureAuthenticatedShell = () =>
    ensureModules(['tabs', 'notificacion', 'citaAgenda']);

if (preloadedState.auth.log.tokens.accessToken) {
    store.dispatch(authActions.log.restoreSession());
}

export type AppDispatch = typeof store.dispatch;

export const getToken = () => {
    const state = store.getState();
    return state.auth.log.tokens.refreshToken;
};

export const getAccesToken = () => {
    const state = store.getState();
    return state.auth.log.tokens.accessToken;
};

export const startLoading = (text?: string) =>
    store.dispatch(generalActions.startLoading({ text }));

export const stopLoading = () => store.dispatch(generalActions.stopLoading());

export const showMessage = (props: _Toast) => store.dispatch(generalActions.setToast(props));

export const logout = () => store.dispatch(authActions.log.signOut());

export default store;
