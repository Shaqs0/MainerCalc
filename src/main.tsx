import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { CartPage, DevicesPage, IncomePage, MainPage, QuantityOfDevices, ShopDevicesPage, ShopPage, StartPage, TotalPage } from './pages';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { ModelsPage } from './pages/ModelsPage/ModelsPage';

const router = createBrowserRouter([
	{
		path: '/',
		element: <StartPage/>
	},
	{
		path: '/main',
		element: <MainPage/>
	},
	{
		path: '/devices',
		element: <DevicesPage/>
	},
	{
		path: '/models',
		element: <ModelsPage/>
	},
	{
		path: '/quantity',
		element: <QuantityOfDevices/>
	},
	{
		path: '/total',
		element: <TotalPage/>
	},
	{
		path: '/income',
		element: <IncomePage/>
	},
	{
		path: '/shop_devices',
		element: <ShopDevicesPage/>
	},
	{
		path: '/shop',
		element: <ShopPage/>
	},
	{
		path: '/cart',
		element: <CartPage/>
	}
]);

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<Provider store={store}>
			<RouterProvider router = {router}/>
		</Provider>
	</StrictMode>,
);
