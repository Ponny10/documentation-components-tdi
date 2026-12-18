import { typeSvgMap } from 'components/Svg/typeCustom';
import { Text } from 'components/Text';

const ShowIconsPage = () => {
    return (
        <div className="w-full h-full p-4 grid grid-cols-5 overflow-y-auto">
            <Text text="CIBank Iconos" custom className="text-2xl text-base-550 font-bold" />
            {Object.entries(typeSvgMap).map(([key, SvgComponent]) => (
                <div key={key}>
                    <SvgComponent className="size-6 text-base-500 cursor-pointer" onClick={() => alert(`Hola, soy ${key}`)} />
                    <span>{key}</span>
                </div>
            ))}
        </div>
    );
};

export default ShowIconsPage;
