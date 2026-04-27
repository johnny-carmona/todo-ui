import React from 'react';
import {
  RouterProvider,
} from "react-router-dom"; 
import './App.css';
import router from './router';
import ErrorBoundary from './shared/components/errorBoundary';


function App() {
  return (
    <div className="App">
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </div>
  );
}

export default App;
