import { createRoot } from 'react-dom/client';
import App from './App';
import ReduxProvider from '@providers/ReduxProvider';
import ThemeProviders from '@providers/ThemeProvider';
import "./index.css";

const rootElement = document.getElementById('root');

if (!rootElement) {
	throw new Error('Root element not found');
}

createRoot(rootElement).render(
	<ReduxProvider>
		<ThemeProviders>
			<App />
		</ThemeProviders>
	</ReduxProvider>
);
