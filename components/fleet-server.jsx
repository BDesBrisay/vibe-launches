import { renderToString } from 'react-dom/server';
import { Fleet, stardate } from './fleet.jsx';

export { stardate };
export const render = (data) => renderToString(<Fleet {...data} />);
