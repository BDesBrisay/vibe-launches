import { hydrateRoot } from 'react-dom/client';
import 'asteria-lcars-classic/styles.css';
import './fleet.css';
import { Fleet } from './fleet.jsx';

const data = JSON.parse(document.getElementById('fleet-data').textContent);
hydrateRoot(document.getElementById('fleet'), <Fleet {...data} />);
