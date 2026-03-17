import { jsx as _jsx } from "react/jsx-runtime";
import { createRoot } from 'react-dom/client';
import './shadcn.css';
import App from './App';
const root = createRoot(document.getElementById('app'));
root.render(_jsx(App, {}));
