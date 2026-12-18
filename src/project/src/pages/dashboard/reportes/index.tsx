import { Text } from "components/Text";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "store/index";
import { actions } from "store/slices";


export default () => {
    const { reportes, total } = useSelector((state: RootState) => state.dashboard.reports.reports);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(actions.dashboard.reports.getReports());
        return () => {
            dispatch(actions.dashboard.reports.resetReports());
        }
    }, []);


    return (
        <div className="flex flex-col h-full relative bg-white">
            <Text text={`Reportes disponibles ${total}`} custom className="text-base-700 text-sm p-2" />
            <div className="p-2">
                <ul className="divide-y divide-slate-200 rounded-lg border border-base-200 bg-white">
                    {reportes.map((reporte) => (
                        <li key={reporte.nombre} className="border-base-200">
                            <a
                                href={reporte.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block px-4 py-3 transition-colors hover:bg-base-50"
                            >
                                <Text text={reporte.nombre} custom className="text-base-700 text-sm" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
