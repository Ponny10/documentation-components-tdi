import { useState, useCallback, useEffect, useRef } from 'react';
import { requestApi } from 'src/utils/requestAPI';
import { useFingerprintCapture } from '../hooks/useFingerprintCapture';
import type { SearchResult } from 'models/components/fingerprint';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { blobToBase64 } from 'src/utils/converters/blobToBase64';
import { useToasts } from 'src/utils/hooks/useToasts';

const MIN_FEATURE_SIZE = 320;

const intermediateDataToBlob = (data: string | null): Blob | null => {
    if (!data) return null;
    const binary = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
    return new Blob([binary], { type: 'application/octet-stream' });
};

export const FingerprintController = () => {
    const dispatch = useDispatch();
    const { toastError, toastSuccess, toastInfo } = useToasts();

    const fingerprint = useFingerprintCapture();
    const [idUser, setIdUser] = useState('');
    const [selectedReader, setSelectedReader] = useState('');
    const [selectedFinger, setSelectedFinger] = useState('2');
    const [featureSets, setFeatureSets] = useState<Blob[]>([]);
    const [result, setResult] = useState<SearchResult | null>(null);
    const [searching, setSearching] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [captureComplete, setCaptureComplete] = useState(false);
    const fingers = useSelector(
        (state: RootState) => state.administracion.catalogos.dedoReducer.dedosCombo,
    );
    const { donador, dedoDonador } = useSelector(
        (state: RootState) => state.dashboard.ingreso.donadorBlobIngreso,
    );

    const lastCapturedRef = useRef<string | null>(null);

    const clearState = () => {
        setError(null);
        setResult(null);
        setFeatureSets([]);
    };

    useEffect(() => {
        if (!fingerprint.intermediateData) return;

        if (searching) {
            lastCapturedRef.current = fingerprint.intermediateData;
            return;
        }
        console.log(searching);
        const blob = intermediateDataToBlob(fingerprint.intermediateData);
        setError(`Huella inválida o muy pequeña ${blob!.size}`);
        if (!blob || blob.size <= MIN_FEATURE_SIZE) return;
        setError('');
        setFeatureSets((prev) => [...prev, blob]);
        lastCapturedRef.current = fingerprint.intermediateData;
    }, [fingerprint.intermediateData]);

    useEffect(() => {
        if (featureSets.length === 4) {
            setCaptureComplete(true);
            fingerprint.stopCapture();
        } else {
            setCaptureComplete(false);
        }
    }, [featureSets]);

    useEffect(() => {
        const search = async () => {
            if (!searching || !fingerprint.intermediateData) return;

            const blob = intermediateDataToBlob(fingerprint.intermediateData);
            if (!blob || blob.size <= MIN_FEATURE_SIZE) {
                setError('Huella inválida o muy pequeña');
                return;
            }

            setLoading(true);
            try {
                const formData = new FormData();
                formData.append('Datos', blob, 'featureSet.bin');
                formData.append('DonadorFk', donador?.donadorFk.toString() ?? '0');
                formData.append('DedoFk', dedoDonador.dedoFk.toString() ?? '');

                const res = await requestApi({
                    method: 'POST',
                    target: 'api/DonadorFeatureSet/searchFingerprint',
                    data: formData,
                });

                if (res.success && res.data) {
                    const data = res.data as SearchResult;
                    setResult(data);
                    setError('');
                    toastSuccess(`Donador identificado`);
                } else {
                    toastError([], 'Huella no encontrada');
                }
            } catch {
                toastError(undefined, 'Error en la búsqueda');
            } finally {
                fingerprint.stopCapture();
                setSearching(false);
                setLoading(false);
            }
        };

        search();
    }, [fingerprint.intermediateData, searching]);

    const changeStateFingerprint = () => {
        fingerprint.changeFingerprint();
    };

    useEffect(() => {
        if (fingerprint.readers.length > 0 && !selectedReader) {
            setSelectedReader(fingerprint.readers[0]);
        }
    }, [fingerprint.readers]);

    const handleStopCapture = () => {
        fingerprint.stopCapture();
        setFeatureSets([]);
    };
    const handleStartCapture = useCallback(async () => {
        clearState();
        if (!fingerprint.sdkInitialized) return setError('SDK no inicializado');
        if (!selectedReader) return setError('Selecciona un lector');
        await fingerprint.startCapture(selectedReader);
    }, [fingerprint.sdkInitialized, selectedReader, fingerprint.startCapture]);

    const captureFingerprint = useCallback(() => {
        clearState();
        if (featureSets.length >= 4) return setError('Ya hay 4 huellas');
        const blob = intermediateDataToBlob(fingerprint.intermediateData);
        if (!blob || blob.size <= MIN_FEATURE_SIZE)
            return setError(`Huella muy pequeña (${blob?.size} bytes)`);
        setFeatureSets((prev) => [...prev, blob]);
    }, [fingerprint.intermediateData, featureSets.length]);

    const searchFingerprint = useCallback(async () => {
        clearState();
        if (!fingerprint.sdkInitialized) return setError('SDK no inicializado');
        if (!selectedReader) return setError('Selecciona un lector');
        setSearching(true);
        await handleStartCapture();
    }, [fingerprint.sdkInitialized, selectedReader]);

    const registerFingerprints = useCallback(async () => {
        clearState();
        const validSets = featureSets.filter((blob) => blob.size >= MIN_FEATURE_SIZE);
        if (validSets.length < 2) return setError('Mínimo 2 huellas válidas');

        setLoading(true);
        try {
            const base64Array = await Promise.all(
                validSets.map((featureSet) => blobToBase64(featureSet)),
            );

            dispatch(
                actions.dashboard.ingreso.donadorBlobIngreso.setFingerPrintsBase64Array(
                    base64Array,
                ),
            );

            dispatch(
                actions.dashboard.ingreso.donadorBlobIngreso.setDonador({
                    ...donador,
                    dedo: dedoDonador.dedo,
                    dedoFk: dedoDonador.dedoFk,
                }),
            );

            toastInfo('Huella agregada correctamente');
        } catch {
            setError('Error en la solicitud');
        } finally {
            setLoading(false);
        }
    }, [featureSets, donador, dedoDonador, dispatch]);

    return {
        ...fingerprint,
        captureComplete,
        captureFingerprint,
        changeStateFingerprint,
        error,
        featureSets,
        fingers,
        handleStartCapture,
        handleStopCapture,
        idUser,
        loading,
        registerFingerprints,
        result,
        searchFingerprint,
        selectedFinger,
        selectedReader,
        setIdUser,
        setSelectedFinger,
        setSelectedReader,
        donador,
        searching,
    };
};
