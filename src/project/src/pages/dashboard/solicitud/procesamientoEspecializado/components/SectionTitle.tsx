import { Text } from 'components/Text';

type _Props = {
    text: string;
};

export const SectionTitle = ({ text }: _Props) => (
    <Text text={text} custom className="text-sm font-semibold text-base-700" />
);
