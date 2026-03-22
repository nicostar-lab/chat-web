// c:/Users/DG/Desktop/chat-web/src/App.jsx
import { RouterProvider } from 'react-router-dom';
import { router } from './router';

function App() {
  return (
    <div className="font-sans antialiased bg-gray-950 text-gray-200 min-h-screen">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
