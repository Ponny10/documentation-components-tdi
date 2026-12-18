import Button from 'components/Button';
import { Icon } from 'components/Icon';
import { Text } from 'components/Text';
import type { _NavbarProps } from 'models/components/navbar';

export const Navbar = ({
    isActiveSidebar,
    branchName,
    userName,
    toggleSidebar,
    branchImage,
}: _NavbarProps) => {
    return (
        <nav className="flex flex-row bg-primary-muted items-center p-2">
            <Button
                text={isActiveSidebar ? 'X' : '☰'}
                type="button"
                aria-label={isActiveSidebar ? 'Cerrar menú lateral' : 'Abrir menú lateral'}
                aria-expanded={isActiveSidebar}
                typeButton="switch"
                className="h-8 w-8 bg-primary border-0"
                onClick={toggleSidebar}
            />
            <Icon src={branchImage || '/assets/no_image.png'} className="w-8 h-10 ml-2" />
            <Text text={branchName} type="h4" className="ml-2 flex flex-auto" />
            <Text text={userName} className="bg-white py-2 px-3 rounded-sm" />
        </nav>
    );
};
