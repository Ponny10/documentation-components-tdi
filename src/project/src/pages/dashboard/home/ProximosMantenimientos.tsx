import { differenceInCalendarDays, parseISO } from 'date-fns';
import { useDispatch, useSelector } from 'react-redux';

import { Svg } from 'components/Svg';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { formatDateOnly } from 'utils/formatDates';
import { getEstiloDiasRestantesMantenimiento } from 'utils/getEstiloDiasRestantesMantenimiento';

export const ProximosMantenimientos = () => {
    const dispatch = useDispatch();
    const { estado, registros } = useSelector(
        (state: RootState) => state.administracion.catalogos.equipoReducer.proximosMantenimientos,
    );
    const hoy = new Date();
    const proximos = registros
        .map((item) => {
            const fecha = item.fechaMantenimiento.slice(0, 10);
            return { item, fecha, dias: differenceInCalendarDays(parseISO(fecha), hoy) };
        })
        .filter(({ dias }) => dias >= 0);
    const mensaje =
        estado === 'cargando'
            ? 'Cargando mantenimientos…'
            : estado === 'error'
              ? 'No se pudieron consultar los mantenimientos.'
              : proximos.length === 0
                ? 'Sin mantenimientos próximos.'
                : null;

    return (
        <section
            className="rounded-2xl border border-base-200 bg-white p-5 shadow-sm"
            aria-labelledby="proximos-mantenimientos-title"
            aria-busy={estado === 'cargando'}>
            <div className="flex items-center gap-2">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-700">
                    <Svg name="wrench" size={16} clickable={false} />
                </span>
                <h2
                    id="proximos-mantenimientos-title"
                    className="text-sm font-medium text-base-700">
                    Próximos mantenimientos
                </h2>
            </div>

            {mensaje ? (
                <p role="status" className="mt-3 text-sm text-base-600">
                    {mensaje}
                </p>
            ) : (
                <ol className="mt-3 max-h-72 space-y-2 overflow-y-auto text-sm">
                    {proximos.map(({ item, fecha, dias }) => {
                        const equipo = item.equipoLISClave || `Equipo LIS ${item.equipoLISFk}`;
                        const fechaVisible = formatDateOnly(fecha);
                        const etiqueta =
                            dias === 0 ? 'Hoy' : dias === 1 ? 'En 1 día' : `En ${dias} días`;
                        return (
                            <li key={item.mantenimientoEquipoLISId}>
                                <button
                                    type="button"
                                    aria-label={`Abrir mantenimientos de ${equipo}. ${etiqueta}. ${fechaVisible}`}
                                    className="grid min-h-14 w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-3 py-2 text-left hover:brightness-95 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current"
                                    style={getEstiloDiasRestantesMantenimiento(dias)}
                                    onClick={() =>
                                        dispatch(
                                            actions.administracion.catalogos.equipoActions.abrirMantenimientosEquipo(
                                                item.equipoLISFk,
                                            ),
                                        )
                                    }>
                                    <span className="flex min-w-0 flex-col gap-0.5">
                                        <span className="break-words font-semibold">{equipo}</span>
                                        <time dateTime={fecha} className="text-xs opacity-90">
                                            {fechaVisible}
                                        </time>
                                    </span>
                                    <span className="text-right text-base font-bold tabular-nums">
                                        {etiqueta}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ol>
            )}
        </section>
    );
};
