import { Divider } from 'components/Divider';
import { Text } from 'components/Text';

type _HeaderProps = {
    styles?: React.CSSProperties;
    text: string;
};

export const Header = ({ styles, text }: _HeaderProps) => {
    return (
        <>
            <Text
                text={text}
                custom
                className="text-base-700 text-sm font-medium"
                styles={styles}
            />
            <Divider className="mt-0" />
        </>
    );
};
