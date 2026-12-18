import { useSelector } from 'react-redux';

import type { RootState } from 'store/index';

export const useTabParams = <T>(path: string = 'inicio/agregarIngreso'): T | undefined => {
    const tabs = useSelector((state: RootState) => state.dashboard.tabs.tabs);

    const currentTab = tabs.find((tab) => tab.path === path);

    return currentTab?.params as T | undefined;
};
