import type { _DonadorFeatureset } from 'models/dashboard/ingreso/donadorBlobIngreso';
import HandDetector from './hands';

interface FingerprintViewerProps {
    fingers: Array<_ItemCatalog>;
    registeredFingers: number[]; // IDs de dedos registrados en BD
    userId?: string;
    showBothHands?: boolean;
}

const FingerprintViewer = ({
    fingers,
    registeredFingers,
    userId: _userId,
    showBothHands = true,
}: FingerprintViewerProps) => (
    <div className="flex items-center justify-center space-x-5">
        <div className="basis-2/3">
            {/* <div className="text-center">
                <h2 className=" text-gray-800 ">Visualizador de Huella</h2>
            </div> */}
            {/* Componente HandDetector en modo visualización */}
            <HandDetector
                mode="view"
                fingers={fingers}
                registeredFingers={registeredFingers}
                showBothHands={showBothHands}
            />
        </div>
    </div>
);

export default FingerprintViewer;
