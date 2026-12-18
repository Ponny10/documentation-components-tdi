import { gruposSanguineosDiccionario, tipoSangreDefault } from 'src/utils/constants';
import { Text } from 'components/Text';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';

export type _TipoSangre = {
    grupoSanguineoFk?: GrupoSanguineo;
    grupoRHFk?: GrupoRH;
    borderRadius?: number;
    fontSize?: number;
    padding?: number;
    size?: number;
    fill?: boolean;
};

export const TipoSangre = (props: _TipoSangre) => {
    const {
        fontSize = 12,
        grupoSanguineoFk,
        grupoRHFk,
        borderRadius = 0,
        size = 16,
        padding = 0,
        fill = false,
    } = props;

    const info =
        (grupoSanguineoFk != null && grupoRHFk != null
            ? gruposSanguineosDiccionario[grupoSanguineoFk]?.[grupoRHFk]
            : undefined) ?? tipoSangreDefault;

    const containerStyle = {
        backgroundColor: info.background,
        borderRadius: `${borderRadius}px`,
        padding: `${padding}px`,
        height: fill ? '100%' : `${size}px`,
        width: fill ? '100%' : 'max-content',
        minWidth: fill ? undefined : `${size}px`,
        boxSizing: 'border-box' as const,
        flexShrink: 0,
        whiteSpace: 'nowrap' as const,
    };

    return (
        <div
            className={`flex items-center justify-center ${fill ? 'h-full w-full' : 'border border-base-200'}`}
            style={containerStyle}>
            <Text
                text={info.label}
                className={`font-bold ${!info.color && 'text-base-700'}`}
                custom
                styles={{ fontSize: `${fontSize}px`, color: `${info.color ?? ''}` }}
            />
        </div>
    );
};
