import { ProfileMenu } from '.';
import NotificacionesContainer from '../notificaciones/NotificacionesContainer';

export const TabOptions = () => {
    return (
        <div className="flex items-center gap-2">
            <NotificacionesContainer />
            <ProfileMenu />
        </div>
    );
};
