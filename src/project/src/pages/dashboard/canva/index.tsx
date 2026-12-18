import { useDispatch } from 'react-redux';

import SignaturePad from 'components/SignaturePad/SignaturePad';
import { actions } from 'store/slices';

type _CanvaFirmaProps = {
    onSave?: () => void;
};

export const CanvaFirma = ({ onSave }: _CanvaFirmaProps) => {
    const dispatch = useDispatch();

    const saveSignature = (_blob: Blob, base64: string) => {
        dispatch(actions.firmas.setFirma({ tipo: 'donador', archivoBase64: base64 }));
        onSave?.();
    };

    return (
        <div className="flex h-full min-h-0 w-full flex-1 items-center justify-center bg-base-50">
            <SignaturePad onSave={saveSignature} />
        </div>
    );
};

export default function CanvaPage() {
    return <CanvaFirma />;
}
