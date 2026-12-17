import { createRoot } from 'react-dom/client';
import DeprecatedOverlay from './DeprecatedOverlay';

// App is deprecated: do not mount it (it would query the removed database).
const overlayContainer = document.createElement('div');
document.body.appendChild(overlayContainer);
createRoot(overlayContainer).render(<DeprecatedOverlay />);
