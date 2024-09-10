import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { CartPage, ContactPage, DeliveryPage, DevicesPage, GoToPaymentPage, IncomePage, MainPage, PaymentPage, QuantityOfDevices, ShippingPage, ShopDevicesPage, ShopPage, StartPage, TotalPage } from './pages';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { ModelsPage } from './pages/ModelsPage/ModelsPage';

const router = createBrowserRouter([
	{
		path: '/front/v1',
		element: <StartPage/>
	},
	{
		path: 'front/v1/main',
		element: <MainPage/>
	},
	{
		path: 'front/v1/main/devices',
		element: <DevicesPage/>
	},
	{
		path: 'front/v1/main/devices/models',
		element: <ModelsPage/>
	},
	{
		path: 'front/v1/main/devices/models/quantity',
		element: <QuantityOfDevices/>
	},
	{
		path: 'front/v1/main/devices/models/quantity/total',
		element: <TotalPage/>
	},
	{
		path: 'front/v1/main/devices/models/quantity/total/income',
		element: <IncomePage/>
	},
	{
		path: 'front/v1/shop_devices',
		element: <ShopDevicesPage/>
	},
	{
		path: 'front/v1/shop_devices/shop',
		element: <ShopPage/>
	},
	{
		path: 'front/v1/gopayment',
		element: <GoToPaymentPage/>
	},
	{
		path: 'front/v1/cart',
		element: <CartPage/>
	},
	{
		path: 'front/v1/delivery',
		element: <DeliveryPage/>
	},
	{
		path: 'front/v1/contact',
		element: <ContactPage/>
	},
	{
		path: 'front/v1/payment',
		element: <PaymentPage/>,
	},
	{
		path: 'front/v1/shipping',
		element: <ShippingPage/>
	}
]);

createRoot(document.getElementById('root')!).render(
	<Provider store={store}>
		<RouterProvider router={router}/>
	</Provider>,
);