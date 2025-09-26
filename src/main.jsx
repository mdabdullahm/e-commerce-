import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx';
import './index.css';

import { AuthProvider } from './context/AuthProvider.jsx';
import { CartProvider } from './context/CartProvider.jsx';

import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';

// --- Lazy Loading Pages ---
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ProductsPage = lazy(() => import('./pages/ProductsPage.jsx'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage.jsx'));
const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
const SignupPage = lazy(() => import('./pages/SignupPage.jsx'));
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'));
const OrdersPage = lazy(() => import('./pages/OrdersPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));
const FAQPage = lazy(() => import('./pages/FAQPage.jsx'));
const TermsPage = lazy(() => import('./pages/TermsPage.jsx'));
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'));           
const BlogPostPage = lazy(() => import('./pages/BlogPostPage.jsx')); 

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <Suspense fallback={<LoadingSpinner />}><HomePage /></Suspense> },
      { path: '/products', element: <Suspense fallback={<LoadingSpinner />}><ProductsPage /></Suspense> },
      { path: '/product/:id', element: <Suspense fallback={<LoadingSpinner />}><ProductDetailsPage /></Suspense> },
      { path: '/cart', element: <Suspense fallback={<LoadingSpinner />}><CartPage /></Suspense> },
      { path: '/about', element: <Suspense fallback={<LoadingSpinner />}><AboutPage /></Suspense> },
      { path: '/contact', element: <Suspense fallback={<LoadingSpinner />}><ContactPage /></Suspense> },
      { path: '/login', element: <Suspense fallback={<LoadingSpinner />}><LoginPage /></Suspense> },
      { path: '/signup', element: <Suspense fallback={<LoadingSpinner />}><SignupPage /></Suspense> },
      { path: '/faq', element: <Suspense fallback={<LoadingSpinner />}><FAQPage /></Suspense> },
      { path: '/terms', element: <Suspense fallback={<LoadingSpinner />}><TermsPage /></Suspense> },
      { path: '/blog', element: <Suspense fallback={<LoadingSpinner />}><BlogPage /></Suspense> },
      { path: '/blog/:postId', element: <Suspense fallback={<LoadingSpinner />}><BlogPostPage /></Suspense> },
      { path: '/checkout', element: <ProtectedRoute><Suspense fallback={<LoadingSpinner />}><CheckoutPage /></Suspense></ProtectedRoute> },
      { path: '/profile', element: <ProtectedRoute><Suspense fallback={<LoadingSpinner />}><ProfilePage /></Suspense></ProtectedRoute> },
      { path: '/orders', element: <ProtectedRoute><Suspense fallback={<LoadingSpinner />}><OrdersPage /></Suspense></ProtectedRoute> },
      { path: '*', element: <Suspense fallback={<LoadingSpinner />}><NotFoundPage /></Suspense> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <RouterProvider router={router} />
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  </React.StrictMode>
);