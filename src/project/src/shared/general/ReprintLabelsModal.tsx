import { useEffect, useState } from 'react';

import { Divider } from 'components/Divider';
import Modal from "components/Modal"
import { Text } from "components/Text";
import type { _ReportsAvailablesResponse } from 'models/general/reports';
import Checkbox from 'components/CheckBox';
import Button from 'components/Button';

export type _ReprintLabelModalProps = {
    getListReports: (id?: number) => void;
    id?: number;
    isOpen: boolean;
    onCloseModal: () => void;
    reportsAvailables?: _ReportsAvailablesResponse;
    setPrintReports?: (id?: number, reports?: string[]) => void;
    titleModal?: string;
};


export const ReprintLabelsModal = (props: _ReprintLabelModalProps) => {
    const { getListReports, id, isOpen, onCloseModal, reportsAvailables, setPrintReports, titleModal = 'Modal de impresión' } = props;


    const [selectedReports, setSelectedReports] = useState<string[]>([]);

    useEffect(() => {
        getListReports(id);
        setSelectedReports([]);
    }, [isOpen]);

    const toggleReport = (reporte: string) => {
        setSelectedReports((current) =>
            current.includes(reporte)
                ? current.filter((selected) => selected !== reporte)
                : [...current, reporte],
        );
    };


    return (
        <Modal
            isOpen={isOpen}
            onClose={onCloseModal}
            sizeWidthModal={720}>
            <Text className="text-center text-2xl font-semibold text-base-700" custom text={titleModal} />
            <Divider className="mt-2 mb-2" />
            {
                reportsAvailables?.reportes.length === 0 ? (
                    <Text text='Sin reportes disponibles' />
                ) : (
                    <>
                        {reportsAvailables && reportsAvailables.reportes.map((report) => (
                            <div key={report.nombre} className='flex flex-row gap-2 p-2 border-2 mb-2 border-base-200 rounded-md'>
                                <Checkbox name={report.nombre} checked={selectedReports.includes(report.nombre)} onChange={() => toggleReport(report.nombre)} />
                                <Text text={report.nombre} custom className='text-sm text-base-700' />
                            </div>
                        ))}
                        <div className="flex justify-end gap-2">
                            <Button text="Cancelar" typeButton="outline" onClick={onCloseModal} />
                            <Button
                                text={'Reimprimir'}
                                typeButton="base"
                                disabled={selectedReports.length === 0}
                                onClick={() => {
                                    setPrintReports?.(id, selectedReports);
                                    onCloseModal();
                                }}
                            />
                        </div>
                    </>
                )
            }
        </Modal>
    )
}
