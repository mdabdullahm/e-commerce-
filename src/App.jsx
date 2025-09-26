import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Toaster } from 'react-hot-toast';
import ScrollToTopButton from './components/ScrollToTopButton'; 
import PageLoader from './components/PageLoader'; 

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <PageLoader /> 
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Outlet /> 
      </main>
      <Footer />
      
      <Toaster 
        position="bottom-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
          },
          success: {
            duration: 3000,
            theme: {
              primary: 'green',
              secondary: 'black',
            },
          },
        }}
      />
      
      <ScrollToTopButton />
    </div>
  );
}

export default App;