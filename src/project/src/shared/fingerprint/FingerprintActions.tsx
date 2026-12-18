import Button from 'components/Button';
import type { CaptureActionsProps } from 'models/components/fingerprint';

const CaptureActions = ({
    handleStartCapture,
    handleStopCapture,
    registerFingerprints,
    featureSets,
    isCapturing,
    selectedReader,
    downloadData: _downloadData,
    searchFingerprint,
    dedoDonador,
    searching,
}: CaptureActionsProps) => (
    <>
        <div className="flex space-x-1">
            <Button
                text={featureSets.length > 0 || isCapturing ? 'Detener' : 'Iniciar Captura'}
                typeButton="primary"
                disabled={!selectedReader || dedoDonador.dedoFk === 0 || searching}
                onClick={
                    !isCapturing && featureSets.length === 0
                        ? handleStartCapture
                        : handleStopCapture
                }
            />

            <div className="flex space-x-2">
                <Button
                    text={`Registrar Huella (${featureSets.length}/4)`}
                    typeButton="primary"
                    onClick={registerFingerprints}
                    disabled={featureSets.length < 4}
                />
            </div>
            {/* <div className="flex space-x-2">
                <Button text="Cambio" typeButton="primary" onClick={changeStateFingerprint} />
            </div> */}
            <div className="flex space-x-2">
                <Button
                    text="Buscar Huella"
                    typeButton="primary"
                    disabled={isCapturing || searching || featureSets.length > 0}
                    onClick={searchFingerprint}
                />
            </div>
        </div>
        <div className="mt-2">
            <div className="mt-2 flex gap-2">
                {featureSets.map((_featureSet, index) => (
                    <div
                        key={index}
                        className="w-6 h-6 bg-green-500 rounded-full"
                        title={`Huella ${index + 1}`}
                    />
                ))}
            </div>
            {isCapturing && (
                <p className="text-blue-600 text-sm animate-pulse">
                    Coloca tu dedo en el lector para captar la huella...
                </p>
            )}
        </div>
        {/* <div className="flex space-x-2 mt-2">
            <Button
                text="Exportar Feature Set"
                type="button"
                onClick={() => downloadData('Intermediate')}
                //disabled={!intermediateData}
            />
            <Button
                text="Exportar Imagen"
                type="button"
                onClick={() => downloadData('PngImage')}
                //disabled={!imageSrc}
            />
        </div> */}
    </>
);
export default CaptureActions;
