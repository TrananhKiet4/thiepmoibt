import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/dancing-script/700.css';
import '@fontsource/patrick-hand/400.css';
import '../styles/invitation.css';
import Invitation from './Invitation.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Invitation />
  </StrictMode>,
);
