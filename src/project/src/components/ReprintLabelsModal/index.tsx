import { useEffect, useRef, useState } from 'react';

import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { AppDispatch } from 'store/index';
import {
    getAvailablePrintReports,
    reprintLabelsInBackground,
    type _PrintLabelType,
    type _PrintReportOption,
} from 'utils/printLabels';

type _ReprintLabelsModalProps = {
    id?: number;
    isOpen: boolean;
    onClose: () => void;
    title: string;
    type: _PrintLabelType;
};

export default function ReprintLabelsModal(props: _ReprintLabelsModalProps) {
    if (!props.isOpen) return null;

    return <ReprintLabelsModalContent key={`${props.type}:${props.id ?? ''}`} {...props} />;
}

function ReprintLabelsModalContent({
    id,
    onClose,
    title,
    type,
}: Omit<_ReprintLabelsModalProps, 'isOpen'>) {
    const dispatch = useDispatch<AppDispatch>();
    const [reports, setReports] = useState<_PrintReportOption[]>([]);
    const [selectedReports, setSelectedReports] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const submitted = useRef(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        void (async () => {
            try {
                const availableReports = await getAvailablePrintReports(type, id);
                if (active) setReports(availableReports);
            } catch {
                if (!active) return;
                setError('No se pudieron consultar las etiquetas disponibles.');
                dispatch(
                    actions.general.setToast({
                        id: Date.now(),
                        message: 'No se pudieron consultar las etiquetas disponibles.',
                        type: 'error',
                    }),
                );
            } finally {
                if (active) setLoading(false);
            }
        })();
        return () => {
            active = false;
        };
    }, [dispatch, id, type]);

    const toggleReport = (reporte: string) => {
        setSelectedReports((current) =>
            current.includes(reporte)
                ? current.filter((selected) => selected !== reporte)
                : [...current, reporte],
        );
    };

    const handleConfirm = () => {
        if (loading || error || selectedReports.length === 0 || submitted.current) return;

        submitted.current = true;
        reprintLabelsInBackground(
            dispatch,
            type,
            selectedReports.map((reporte) => ({
                reporte,
            })),
            id,
        );
        onClose();
    };

    return (
        <Modal
            isOpen
            onClose={onClose}
            sizeWidthModal={640}
            sizeHeightModal={520}
            styleModal={{ maxWidth: '92vw' }}>
            <div className="flex h-full flex-col gap-4 p-2">
                <h3 className="text-center text-2xl font-semibold text-base-700">{title}</h3>
                <Divider />

                <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto pr-1">
                    {loading && (
                        <div className="flex flex-1 items-center justify-center text-base-700">
                            Consultando etiquetas disponibles...
                        </div>
                    )}

                    {!loading && error && (
                        <div className="rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    {!loading && !error && reports.length === 0 && (
                        <div className="flex flex-1 items-center justify-center text-base-700">
                            No existen reportes disponibles.
                        </div>
                    )}

                    {!loading &&
                        !error &&
                        reports.map((report) => (
                            <label
                                key={report.reporte}
                                className="flex cursor-pointer items-center gap-3 rounded-sm border border-base-200 p-3 text-base-700 hover:bg-base-50">
                                <input
                                    type="checkbox"
                                    checked={selectedReports.includes(report.reporte)}
                                    onChange={() => toggleReport(report.reporte)}
                                    className="h-4 w-4 accent-base-700"
                                />
                                <span className="break-all text-sm font-medium">
                                    {report.label}
                                </span>
                            </label>
                        ))}
                </div>

                <div className="flex justify-end gap-3 border-t border-base-200 pt-3">
                    <Button text="Cancelar" typeButton="outline" onClick={onClose} />
                    <Button
                        text="Reimprimir"
                        typeButton="base"
                        disabled={loading || Boolean(error) || selectedReports.length === 0}
                        onClick={handleConfirm}
                    />
                </div>
            </div>
        </Modal>
    );
}
