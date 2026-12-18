import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';
import type { _FormConfiguracionTokenProps } from 'models/general/configuracionToken';
import {
    schemaConfiguracionToken,
    type _SchemaConfiguracionToken,
} from './schemaConfiguracionToken';
import { Input } from 'components/Input';
import { FormField } from 'components/Form/FormField';
import { FormCatalogo } from 'pages/administracion/catalogos/general/FormCatalogo';

export const FormConfiguracionToken = ({ onClose, catalog }: _FormConfiguracionTokenProps) => {
    const dispatch = useDispatch();

    const handleUpdate = (data: _SchemaConfiguracionToken) => {
        dispatch(
            actions.configuracionToken.updateConfiguracionToken({
                catalogItemId: catalog!.tokenConfigId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaConfiguracionToken}
            defaultValues={{
                minutosExpiracionAccessToken: catalog?.minutosExpiracionAccessToken ?? 0,
                diasExpiracionRefreshToken: catalog?.diasExpiracionRefreshToken ?? 0,
                maximoUsosRefreshToken: catalog?.maximoUsosRefreshToken ?? 0,
                minutosInactividadPermitida: catalog?.minutosInactividadPermitida ?? 0,
            }}
            onUpdate={handleUpdate}
            onClose={onClose}
            isEditing>
            <FormField
                component={Input}
                name="minutosExpiracionAccessToken"
                label="Minutos de expiracion para access token"
                type="number"
            />

            <FormField
                component={Input}
                name="diasExpiracionRefreshToken"
                label="Dias de expiracion para refresh token"
                type="number"
            />
            <FormField
                component={Input}
                name="maximoUsosRefreshToken"
                label="Maximos usos para refresh token"
                type="number"
            />
            <FormField
                component={Input}
                name="minutosInactividadPermitida"
                label="Minutos de inactividad permitida"
                type="number"
            />
        </FormCatalogo>
    );
};
