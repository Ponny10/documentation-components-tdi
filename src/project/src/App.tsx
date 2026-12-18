import { Navigation } from 'src/router/Navigation';
import { useInactivity } from 'utils/hooks/useInactivity';

import 'src/App.css';

export const App = () => {
    useInactivity();
    return <Navigation />;
};
