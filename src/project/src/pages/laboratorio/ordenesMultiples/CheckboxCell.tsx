import Checkbox from 'components/CheckBox';
import type { Dispatch } from '@reduxjs/toolkit';

type CheckboxCellProps = {
    row: {
        ordenId: number;
        estudioId: number;
        analitoId: number;
        resultadoId: number;
        checked?: boolean;
    };
    dispatch: Dispatch;
    registerFocusable?: (key: string, el: HTMLElement | null, group?: string) => void;
    handleTabNavigation?: (e: React.KeyboardEvent, key: string) => void;
    actions: any;
};

const CheckboxCell = ({
    row,
    dispatch,
    registerFocusable,
    handleTabNavigation,
    actions,
}: CheckboxCellProps) => {
    const key = `checkbox-${row.ordenId}-${row.estudioId}-${row.analitoId}`;

    const handleToggle = () => {
        dispatch(
            actions.toggleAnalito({
                ordenId: row.ordenId,
                estudioId: row.estudioId,
                analitoId: row.analitoId,
            }),
        );
    };

    return (
        <Checkbox
            name={key}
            checked={row.checked ?? false}
            ref={(el) => registerFocusable?.(key, el, row.ordenId.toString())}
            onKeyDown={(e) => handleTabNavigation?.(e, key)}
            onChange={handleToggle}
        />
    );
};

export default CheckboxCell;
