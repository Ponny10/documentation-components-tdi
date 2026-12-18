import { useDispatch } from 'react-redux';

import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { Divider } from 'components/Divider';
import Button from 'components/Button';
import { authActions } from 'store/slices/auth';
import { generalActions } from 'store/slices/general';

type _InactivityProps = {
    isOpen: boolean;
};

export const Inactivity = ({ isOpen }: _InactivityProps) => {
    const dispatch = useDispatch();

    const continueSession = () => {
        dispatch(generalActions.setShowModalLogout(false));
        dispatch(authActions.log.continueSession());
    };

    return (
        <Modal isFullRender isOpen={isOpen} onClose={continueSession} sizeWidthModal={560}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text="Sesión por expirar"
            />
            <Divider className="mt-3 mb-3" />
            <>
                <Text className="text-base-700 text-sm" custom>
                    Detectamos inactividad. La sesión se cerrará pronto para proteger la
                    información.
                    <br /> Haz clic en “Continuar” para seguir trabajando.
                </Text>
                <div className="flex justify-end flex-row flex-wrap mt-3">
                    <Button
                        text="Salir"
                        onClick={() => {
                            dispatch(authActions.log.signOut());
                            dispatch(generalActions.setShowModalLogout(false));
                        }}
                        className="mr-3 text-base-700 min-w-28 hover:bg-base-500 hover:text-base-300"
                    />
                    <Button
                        text="Continuar"
                        onClick={continueSession}
                        className="text-base-700 min-w-28 hover:bg-base-500 hover:text-base-300"
                    />
                </div>
            </>
        </Modal>
    );
};
