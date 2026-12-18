import { FormDiaNoLaboral } from './FormDiaNoLaboral';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _Dia } from 'models/laboratorio/calendario';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';

type _ModalCalendario = {
    isModalOpen: boolean;
    selectedDay: _Dia;
    setIsModalOpen: (isOpen: boolean) => void;
    turnoId: number;
};

export const ModalCalendario = (props: _ModalCalendario) => {
    const { isModalOpen, selectedDay, setIsModalOpen, turnoId } = props;

    return (
        <>
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                styleContainer={{ zIndex: 4 }}>
                <Text
                    className="text-center text-base-700 font-medium text-xl"
                    custom
                    text={
                        selectedDay.tipoDia.tipoDiaId === 1 || selectedDay.tipoDia.tipoDiaId === 4
                            ? 'Agregar día laboral'
                            : 'Actualizar día laboral'
                    }
                />
                <Text
                    className="text-center text-base-700 text-xs"
                    custom
                    text={formatDateDdMmYyyy(selectedDay.fecha)}
                />
                <Divider className="mt-3 mb-3" />
                <FormDiaNoLaboral
                    selectedDay={selectedDay}
                    setIsModalOpen={() => setIsModalOpen(false)}
                    turnoId={turnoId}
                />
            </Modal>
        </>
    );
};
