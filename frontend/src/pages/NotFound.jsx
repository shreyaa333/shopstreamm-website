import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const NotFound = () => (
  <PageTransition>
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <p className="font-display text-8xl font-bold bg-petal-gradient bg-clip-text text-transparent">404</p>
      <h2 className="text-2xl font-display font-bold mt-4">Page not found</h2>
      <p className="text-sm text-ink-600/50 mt-2">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary mt-8">Back to Home</Link>
    </div>
  </PageTransition>
);

export default NotFound;
