import { Image } from 'components/Image';
import { Text } from 'components/Text';
import type { _FingerImageProps } from 'models/components/fingerprint';

const FingerImage = ({ src }: _FingerImageProps) => {
    if (!src) return null;

    return (
        <div className="">
            <Text text="Imagen de huella digital" />
            <Image src={src} alt="Huella digital" />
        </div>
    );
};

export default FingerImage;
