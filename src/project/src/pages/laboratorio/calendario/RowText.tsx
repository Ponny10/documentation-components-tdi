import { Text } from 'components/Text';

type _RowTextProps = {
    bold?: boolean;
    text: string;
};

export const RowText = ({ bold = false, text }: _RowTextProps) => {
    return <Text className={`text-base-700 text-sm ${bold && 'font-medium'}`} custom text={text} />;
};
