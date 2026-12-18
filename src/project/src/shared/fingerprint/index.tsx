import { useEffect } from 'react';

import { FingerprintController } from './controllers/Fingerprint';
import CaptureActions from './FingerprintActions';
import FingerImage from './FingerprintImage';
import FingerprintViewer from './FingerprintViewer';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import { useDispatch, useSelector } from 'react-redux';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import HandDetector from './hands';

type FingerCaptureProps = {
    isOpen: boolean;
};

const FingerCapture = ({ isOpen }: FingerCaptureProps) => {
    const dispatch = useDispatch();
    const { donador, dedoDonador, dedoFkBD, fingerprintMode } = useSelector(
        (state: RootState) => state.dashboard.ingreso.donadorBlobIngreso,
    );

    const fingerprintCtrl = FingerprintController();

    const {
        selectedFinger,
        setSelectedFinger,
        refreshReaders,
        imageSrc,
        sdkInitialized,
        readers,
        isCapturing,
        fingers,
        handleStartCapture,
        selectedReader,
        searchFingerprint,
    } = fingerprintCtrl;

    useEffect(() => {
        if (isOpen) dispatch(actions.administracion.catalogos.dedoActions.getDedosCombo());
    }, [dispatch, isOpen]);

    useEffect(() => {
        if (!isOpen || donador.dedoFk === 0 || !sdkInitialized || !selectedReader) return;

        if (fingerprintMode === 'capture') {
            handleStartCapture();
        } else if (fingerprintMode === 'search') {
            searchFingerprint();
        }
    }, [isOpen, sdkInitialized, readers, selectedReader]);

    return (
        <div className="overflow-y-auto w-full">
            <div className="p-2 max-w-4xl mx-auto">
                <div className="flex flex-col">
                    <div>
                        {!sdkInitialized && (
                            <p className="text-red-600 text-sm mb-2">
                                SDK no inicializado. Verifica que el servicio de huellas esté
                                ejecutándose.
                            </p>
                        )}
                        {sdkInitialized && readers.length === 0 && (
                            <p className="text-yellow-600 text-sm flex items-center space-x-2">
                                <span>
                                    No se encontraron lectores. Conecta un lector y presiona
                                </span>
                                <Svg
                                    name="refresh"
                                    onClick={refreshReaders}
                                    className={`size-7 transition-transform duration-400 ease-in-out active:opacity-60 ${
                                        isCapturing
                                            ? 'pointer-events-none opacity-20'
                                            : 'hover:cursor-pointer hover:rotate-180'
                                    }`}
                                />
                            </p>
                        )}
                        {readers.length > 0 && (
                            <p className="text-green-600 text-sm font-bold mb-2">
                                Lector encontrado
                            </p>
                        )}
                    </div>
                </div>
                <div className="flex gap-x-6 items-start justify-center">
                    {/* Captura */}
                    <div className="flex-1 flex flex-col gap-y-2">
                        <Text
                            text="Capturar Huella"
                            className="font-bold text-center text-lg text-base-700"
                        />
                        <div className="w-full">
                            <HandDetector
                                mode="selection"
                                selectedFinger={selectedFinger}
                                setSelectedFinger={setSelectedFinger}
                                fingers={fingers}
                                showBothHands={false}
                            />
                            <CaptureActions dedoDonador={dedoDonador} {...fingerprintCtrl} />
                            <FingerImage src={imageSrc} />
                        </div>
                    </div>

                    {/* Divisor */}
                    <div className="w-px self-stretch bg-gray-200" />

                    {/* Registros */}
                    <div className="flex-1 flex flex-col gap-y-2">
                        <Text
                            text="Ver Registros"
                            className="font-bold text-center text-lg text-base-700"
                        />
                        <FingerprintViewer
                            fingers={fingers}
                            registeredFingers={dedoFkBD ? [dedoFkBD] : []}
                            userId=""
                            showBothHands={false}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FingerCapture;
