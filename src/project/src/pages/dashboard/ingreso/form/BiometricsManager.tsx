import { Image } from 'components/Image';
import { Svg } from 'components/Svg';
import { useEffect, useState } from 'react';
import ModalCamera from './ModalCamera';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from 'store/index';
import ModalFingerPrint from './ModalFingerPrint';
import { actions } from 'store/slices';
import ModalFirmas from 'src/shared/general/ModalFirmas';

const BiometricsManager = () => {
    const dispatch = useDispatch();

    const { donador, dedoFkBD } = useSelector(
        (state: RootState) => state.dashboard.ingreso.donadorBlobIngreso,
    );
    const { ingreso } = useSelector((state: RootState) => state.dashboard.ingreso.formIngreso);
    const { firmas, hasFirmaDonador, hasFirmaMedico, localFirmas, firmasLoading, firmasError } =
        useSelector((state: RootState) => state.firmas);

    const [isModalCameraOpen, setIsModalCameraOpen] = useState(false);
    const [isModalFingerPrintOpen, setIsModalFingerPrintOpen] = useState(false);
    const [isModalSignatureOpen, setIsModalSignatureOpen] = useState(false);

    const donadorId = ingreso.data.donadorFk;

    useEffect(() => {
        dispatch(actions.dashboard.ingreso.donadorBlobIngreso.resetDonadorBlob());

        if (donadorId) {
            dispatch(actions.dashboard.ingreso.donadorBlobIngreso.getDonadorBlobById(donadorId));
        }
    }, [donadorId, dispatch]);

    const handleAbrirFirmas = () => {
        const ingresoFk = ingreso.data.ingresoId;

        if (ingresoFk) {
            dispatch(actions.firmas.getFirmas({ ingresoFk, tipo: 'ingreso' }));
        }
        setIsModalSignatureOpen(true);
    };

    return (
        <div className="w-full h-full flex flex-col rounded-2xl bg-base-100">
            {donador.fotoDonador ? (
                <Image
                    src={donador.fotoDonador}
                    alt="Imagen de la persona del nuevo ingreso"
                    className="w-full h-full rounded-t-2xl"
                />
            ) : (
                <div className="w-full h-full flex justify-center items-center text-base-500">
                    <Svg name={'person'} className="size-24" />
                </div>
            )}

            <div className="flex items-center justify-center p-2  gap-6">
                <Svg
                    name={'huella_agregar'}
                    className="text-3xl size-7 hover:cursor-pointer text-base-500"
                    onClick={() => {
                        dispatch(
                            actions.dashboard.ingreso.donadorBlobIngreso.setFingerprintMode(
                                'capture',
                            ),
                        );
                        dispatch(
                            actions.dashboard.ingreso.donadorBlobIngreso.setDedoDonador({
                                dedoFk: 2,
                                dedo: 'Índice Derecho',
                            }),
                        );
                        setIsModalFingerPrintOpen(true);
                    }}
                />
                {dedoFkBD ? (
                    <Svg
                        name={'huella_buscar'}
                        className="text-3xl size-7 hover:cursor-pointer text-base-500"
                        onClick={() => {
                            dispatch(
                                actions.dashboard.ingreso.donadorBlobIngreso.setFingerprintMode(
                                    'search',
                                ),
                            );
                            dispatch(
                                actions.dashboard.ingreso.donadorBlobIngreso.setDedoDonador({
                                    dedoFk: donador.dedoFk,
                                    dedo: donador.dedo,
                                }),
                            );
                            setIsModalFingerPrintOpen(true);
                        }}
                    />
                ) : null}
                <Svg
                    name={'camera'}
                    className="text-base-500 size-5 hover:cursor-pointer"
                    onClick={() => setIsModalCameraOpen(true)}
                />
                <Svg
                    name={'pencil'}
                    className="text-base-500 size-5 hover:cursor-pointer"
                    onClick={handleAbrirFirmas}
                    tooltip="Firmas"
                />
            </div>
            <ModalCamera isOpen={isModalCameraOpen} onClose={() => setIsModalCameraOpen(false)} />
            <ModalFingerPrint
                isOpen={isModalFingerPrintOpen}
                onClose={() => setIsModalFingerPrintOpen(false)}
            />
            <ModalFirmas
                firmas={firmas}
                hasFirmaDonador={hasFirmaDonador}
                hasFirmaMedico={hasFirmaMedico}
                localFirmas={localFirmas}
                firmasLoading={firmasLoading}
                firmasError={firmasError}
                isOpen={isModalSignatureOpen}
                onClose={() => setIsModalSignatureOpen(false)}
                onSave={(firma) => dispatch(actions.firmas.setFirma(firma))}
            />
        </div>
    );
};

export default BiometricsManager;
