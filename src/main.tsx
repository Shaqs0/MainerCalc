import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { DevicesPage, IncomePage, MainPage, QuantityOfDevices } from './pages';

const router = createBrowserRouter([
	{
		path: '/',
		element: <MainPage/>
	},
	{
		path: '/devices',
		element: <DevicesPage/>
	},
	{
		path: '/quantity',
		element: <QuantityOfDevices/>
	},
	{
		path: '/income',
		element: <IncomePage/>
	}
]);

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<RouterProvider router = {router}/>
	</StrictMode>,
);
