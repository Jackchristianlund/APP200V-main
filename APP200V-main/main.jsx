import React from 'react' //core library for building user interfaces.
import ReactDOM from 'react-dom/client' //library for rendering React components to the DOM.
import App from './App.jsx' //The root component of your application.
import './index.css'
import { BrowserRouter } from 'react-router-dom' //component from react-router-dom that uses the HTML5 history API to keep your UI in sync with the URL.

ReactDOM.createRoot(document.getElementById('root')).render( /*initializes the root of the React component tree and ties it to the DOM element with the ID root.
Strictmode is a wrapper component that helps detect potential problems in the application. It activates additional checks and warnings for its descendants. 
BrowserRouter wraps the entire application to provide routing capabilities.*/
  <React.StrictMode> 
    <BrowserRouter>
      <App /> 
    </BrowserRouter>
  </React.StrictMode>,
)
