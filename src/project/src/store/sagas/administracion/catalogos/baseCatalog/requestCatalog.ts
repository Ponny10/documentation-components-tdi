import { requestApi } from 'src/utils/requestAPI';

export const catalogRequest = {
    getCatalogsDependencies: async (props: _RequestAPiProps) => requestApi({ ...props }),
};
