import { Login } from './login/login';
import { GoogleCallback } from './login/googleCallback';
import { HomePage } from './home/home.page';
import { createBrowserRouter } from 'react-router-dom';

export default createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/login/google/callback",
    element: <GoogleCallback />
  },
  {
    path: '/home',
    element: <HomePage />
  }
]);