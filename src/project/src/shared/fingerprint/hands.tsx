import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { Image } from 'components/Image';
import imgHands from 'assets/hand.png';
import type { HandDetectorProps } from 'models/components/fingerprint';
import type { RootState } from 'store/index';

export default function HandDetector({
    fingers = [],
    setSelectedFinger,
    mode = 'selection',
    registeredFingers = [],
    showBothHands = false,
}: HandDetectorProps) {
    // Debug: Log para ver qué datos están llegando
    // console.log('HandDetector - mode:', mode);
    // console.log('HandDetector - fingers:', fingers);
    // console.log('HandDetector - selectedFinger:', selectedFinger);
    // console.log('HandDetector - registeredFingers:', registeredFingers);
    // console.log('HandDetector - showBothHands:', showBothHands);

    const dispatch = useDispatch();
    const { dedoDonador } = useSelector(
        (state: RootState) => state.dashboard.ingreso.donadorBlobIngreso,
    );
    // Validación mejorada
    const hasFingers = fingers && Array.isArray(fingers) && fingers.length > 0;

    if (!hasFingers) {
        return (
            <div className="bg-white rounded-lg shadow-md p-6 mb-4">
                <h3 className="text-lg font-semibold mb-2 text-gray-800 text-center">
                    {mode === 'selection' ? 'Selecciona el Dedo' : 'Dedos Registrados'}
                </h3>
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p className="text-gray-600 text-sm">
                        {fingers === undefined
                            ? 'Inicializando...'
                            : 'Cargando dedos disponibles...'}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                        Dedos encontrados: {fingers?.length || 0}
                    </p>
                </div>
            </div>
        );
    }

    // Mapeo de nombres de dedos a los IDs del sistema para ambas manos
    const createFingerMapping = (hand: 'right' | 'left') => {
        const handSuffix = hand === 'right' ? '_r' : '_l';
        const handPrefix = hand === 'right' ? 'derech' : 'izquier';

        return {
            [`thumb_${hand === 'right' ? 'r' : 'l'}`]:
                fingers
                    .find(
                        (f) =>
                            f.descripcion?.toLowerCase().includes('pulgar') &&
                            f.descripcion?.toLowerCase().includes(handPrefix),
                    )
                    ?.id.toString() ||
                fingers
                    .find((f) => f.descripcion?.toLowerCase().includes('pulgar'))
                    ?.id.toString() ||
                (hand === 'right' ? '1' : '6'),

            [`index_${hand === 'right' ? 'r' : 'l'}`]:
                fingers
                    .find(
                        (f) =>
                            (f.descripcion?.toLowerCase().includes('índice') ||
                                f.descripcion?.toLowerCase().includes('indice')) &&
                            f.descripcion?.toLowerCase().includes(handPrefix),
                    )
                    ?.id.toString() ||
                fingers
                    .find(
                        (f) =>
                            f.descripcion?.toLowerCase().includes('índice') ||
                            f.descripcion?.toLowerCase().includes('indice'),
                    )
                    ?.id.toString() ||
                (hand === 'right' ? '2' : '7'),

            [`middle_${hand === 'right' ? 'r' : 'l'}`]:
                fingers
                    .find(
                        (f) =>
                            (f.descripcion?.toLowerCase().includes('medio') ||
                                f.descripcion?.toLowerCase().includes('corazón')) &&
                            f.descripcion?.toLowerCase().includes(handPrefix),
                    )
                    ?.id.toString() ||
                fingers
                    .find(
                        (f) =>
                            f.descripcion?.toLowerCase().includes('medio') ||
                            f.descripcion?.toLowerCase().includes('corazón'),
                    )
                    ?.id.toString() ||
                (hand === 'right' ? '3' : '8'),

            [`ring_${hand === 'right' ? 'r' : 'l'}`]:
                fingers
                    .find(
                        (f) =>
                            f.descripcion?.toLowerCase().includes('anular') &&
                            f.descripcion?.toLowerCase().includes(handPrefix),
                    )
                    ?.id.toString() ||
                fingers
                    .find((f) => f.descripcion?.toLowerCase().includes('anular'))
                    ?.id.toString() ||
                (hand === 'right' ? '4' : '9'),

            [`pinky_${hand === 'right' ? 'r' : 'l'}`]:
                fingers
                    .find(
                        (f) =>
                            (f.descripcion?.toLowerCase().includes('meñique') ||
                                f.descripcion?.toLowerCase().includes('menique')) &&
                            f.descripcion?.toLowerCase().includes(handPrefix),
                    )
                    ?.id.toString() ||
                fingers
                    .find(
                        (f) =>
                            f.descripcion?.toLowerCase().includes('meñique') ||
                            f.descripcion?.toLowerCase().includes('menique'),
                    )
                    ?.id.toString() ||
                (hand === 'right' ? '5' : '10'),
        };
    };

    // Crear mapeos para ambas manos
    const rightHandMapping = createFingerMapping('right');
    const leftHandMapping = createFingerMapping('left');
    const allFingerMapping = { ...rightHandMapping, ...leftHandMapping };

    // Debug: Log del mapeo
    // console.log('HandDetector - rightHandMapping:', rightHandMapping);
    // console.log('HandDetector - leftHandMapping:', leftHandMapping);

    // Función para obtener el nombre del dedo basado en el ID seleccionado (modo selección)
    const getSelectedFingerName = (): string | null => {
        if (mode !== 'selection') return null;

        for (const [fingerName, fingerId] of Object.entries(allFingerMapping)) {
            if (fingerId === dedoDonador.dedoFk.toString()) {
                return fingerName;
            }
        }
        return null;
    };

    // Función para verificar si un dedo está registrado (modo visualización)
    const isFingerRegistered = (fingerName: string): boolean => {
        const fingerId = allFingerMapping[fingerName as keyof typeof allFingerMapping];
        return registeredFingers.some((dedo) => dedo.toString() === fingerId);
    };

    const handleFingerSelect = (fingerName: string) => {
        if (mode !== 'selection' || !setSelectedFinger) return;

        const fingerId = allFingerMapping[fingerName as keyof typeof allFingerMapping];

        // Ya está seleccionado: no deseleccionar, siempre debe haber un dedo
        if (dedoDonador.dedoFk.toString() === fingerId) return;

        setSelectedFinger(fingerId);
        dispatch(
            actions.dashboard.ingreso.donadorBlobIngreso.setDedoDonador({
                dedo: fingerName,
                dedoFk: Number(fingerId),
            }),
        );
    };

    const selectedFingerName = getSelectedFingerName();

    // Función para obtener el estilo del botón según el modo
    const getButtonStyle = (fingerName: string) => {
        if (mode === 'selection') {
            // Modo selección: azul si está seleccionado, gris si no
            return selectedFingerName === fingerName
                ? 'bg-blue-500 border-blue-600 shadow-lg pulse-and-ping'
                : 'bg-gray-300 border-gray-400 hover:bg-gray-400';
        } else {
            // Modo visualización: verde si está registrado, gris si no
            return isFingerRegistered(fingerName)
                ? 'bg-green-500 border-green-600 shadow-lg'
                : 'bg-gray-300 border-gray-400';
        }
    };

    // Función para obtener el título del botón
    const getButtonTitle = (fingerName: string, displayName: string) => {
        if (mode === 'selection') {
            return `${displayName} ${selectedFingerName === fingerName ? '(Seleccionado)' : ''}`;
        } else {
            return `${displayName} ${isFingerRegistered(fingerName) ? '(Registrado en BD)' : '(No registrado)'}`;
        }
    };

    // Componente para renderizar una mano
    const renderHand = (hand: 'right' | 'left') => {
        const mapping = hand === 'right' ? rightHandMapping : leftHandMapping;
        const isLeft = hand === 'left';

        return (
            <div className="relative flex justify-center">
                {/* Imagen de la mano */}
                <Image
                    src={imgHands}
                    alt={`Mano ${hand === 'right' ? 'derecha' : 'izquierda'}`}
                    className={`w-64 h-64 object-contain ${isLeft ? 'scale-x-[-1]' : ''}`}
                />

                {/* Indicadores para cada dedo */}
                {Object.entries(mapping).map(([fingerKey, _fingerId]) => {
                    const fingerType = fingerKey.split('_')[0]; // thumb, index, middle, ring, pinky
                    const positions = {
                        thumb: { top: '42%', left: isLeft ? '81%' : '4%' },
                        index: { top: '12%', left: isLeft ? '62%' : '22%' },
                        middle: { top: '3%', left: isLeft ? '39%' : '46%' },
                        ring: { top: '9%', left: isLeft ? '19%' : '66%' },
                        pinky: { top: '25%', left: isLeft ? '3%' : '81%' },
                    };

                    const position = positions[fingerType as keyof typeof positions];
                    const displayNames = {
                        thumb: 'Pulgar',
                        index: 'Índice',
                        middle: 'Medio',
                        ring: 'Anular',
                        pinky: 'Meñique',
                    };

                    const displayName = `${displayNames[fingerType as keyof typeof displayNames]} ${
                        hand === 'right' ? 'Derecho' : 'Izquierdo'
                    }`;

                    return (
                        <button
                            key={fingerKey}
                            onClick={() => handleFingerSelect(fingerKey)}
                            type="button"
                            disabled={mode === 'view'}
                            className={`absolute w-10 h-10 rounded-full border-2 transition-all duration-100 ${
                                mode === 'selection' ? 'hover:scale-110' : 'cursor-default'
                            } ${getButtonStyle(fingerKey)}`}
                            style={{ top: position.top, left: position.left }}
                            title={getButtonTitle(fingerKey, displayName)}>
                            {((mode === 'selection' && selectedFingerName === fingerKey) ||
                                (mode === 'view' && isFingerRegistered(fingerKey))) && (
                                <div className="w-full h-full flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>
        );
    };
    return (
        <div className="bg-white rounded-lg shadow-md mb-4">
            <h3 className="text-lg mb-2 text-gray-800 text-center">
                {mode === 'selection' ? 'Selecciona el Dedo' : 'Dedo Registrado'}
            </h3>

            {mode === 'selection' ? (
                <p className="text-gray-600 text-center mb-2 text-sm">
                    Haz clic en el dedo que deseas registrar o capturar
                    {showBothHands && ' (ambas manos disponibles)'}
                </p>
            ) : (
                <div className="text-center mb-6">
                    {/* <p className="text-gray-600 text-sm">
                        {userId
                            ? `Dedos registrados para: ${userId}`
                            : 'Estado de dedos en la base de datos'}
                    </p> */}
                    {/* <p className="text-lg font-semibold text-green-600 mt-2">
                        {getRegisteredCount()}/{totalFingers} dedos registrados
                    </p> */}
                </div>
            )}

            {/* Debug info - remover en producción */}
            {/* <div className="mb-4 p-2 bg-gray-100 rounded text-xs">
                <p>Debug: Modo: {mode}</p>
                <p>Debug: Manos: {showBothHands ? 'Ambas' : 'Solo derecha'}</p>
                <p>Debug: Dedos disponibles: {fingers.length}</p>
                {mode === 'selection' && <p>Debug: Dedo seleccionado: {selectedFinger}</p>}
                {mode === 'view' && <p>Debug: Dedos registrados: {registeredFingers.join(', ')}</p>}
            </div> */}

            {/* Contenedor de manos */}
            <div className={`flex ${showBothHands ? 'gap-8 justify-center' : 'justify-center'}`}>
                {/* Mano izquierda (solo si showBothHands es true) */}
                {showBothHands && (
                    <div className="flex flex-col items-center">
                        <h4 className="text-sm font-medium text-gray-600 mb-2">Mano Izquierda</h4>
                        {renderHand('left')}
                    </div>
                )}
                {/* Mano derecha */}
                <div className="flex flex-col items-center">
                    <h4 className="text-sm font-medium text-gray-600 mb-2">
                        {showBothHands ? 'Mano Derecha' : 'Mano'}
                    </h4>
                    {renderHand('right')}
                </div>
            </div>

            {/* Panel de información */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                    {mode === 'selection' ? (
                        <>
                            <h4 className="text-md font-semibold text-gray-700 mb-2">
                                Dedo Seleccionado
                            </h4>
                            {dedoDonador.dedoFk ? (
                                <div className="flex items-center justify-center gap-2">
                                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                                    <span className="text-blue-600 font-medium">
                                        {fingers.find(
                                            (f) =>
                                                f.id.toString() === dedoDonador.dedoFk.toString(),
                                        )?.descripcion || 'Desconocido'}
                                    </span>
                                </div>
                            ) : (
                                <div className="flex items-center justify-center gap-2">
                                    <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                                    <span className="text-gray-500">Ningún dedo seleccionado</span>
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            <h4 className="text-md font-semibold text-gray-700 mb-2">
                                Estado de Registro
                            </h4>
                            <div
                                className={`grid gap-2 text-xs ${showBothHands ? 'grid-cols-10' : 'grid-cols-5'}`}>
                                {Object.keys(
                                    showBothHands ? allFingerMapping : rightHandMapping,
                                ).map((fingerKey) => {
                                    const fingerType = fingerKey.split('_')[0];
                                    const hand = fingerKey.includes('_r') ? 'D' : 'I';
                                    const names = {
                                        thumb: 'Pulgar',
                                        index: 'Índice',
                                        middle: 'Medio',
                                        ring: 'Anular',
                                        pinky: 'Meñique',
                                    };
                                    const name = names[fingerType as keyof typeof names];

                                    return (
                                        <div key={fingerKey} className="text-center">
                                            <div
                                                className={`w-3 h-3 rounded-full mx-auto mb-1 ${
                                                    isFingerRegistered(fingerKey)
                                                        ? 'bg-green-500'
                                                        : 'bg-gray-300'
                                                }`}></div>
                                            <span className="text-gray-600">
                                                {name}
                                                {showBothHands && <br />}
                                                {showBothHands && (
                                                    <span className="text-xs">({hand})</span>
                                                )}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Leyenda */}
            <div className="mt-4 flex justify-center gap-6 text-sm">
                {mode === 'selection' ? (
                    <>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                            <span className="text-gray-600">Seleccionado</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                            <span className="text-gray-600">No seleccionado</span>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-gray-600">Registrado en BD</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                            <span className="text-gray-600">No registrado</span>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
