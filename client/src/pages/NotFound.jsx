import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

const NotFound = () => {
  return (
    <div className="container-px mx-auto max-w-2xl py-28 text-center">
      <p className="font-display text-7xl md:text-8xl text-mold leading-none">404</p>
      <div className="w-16 h-1 bg-bronze rounded-full mx-auto my-6" />
      <h1 className="text-2xl md:text-3xl font-medium">This piece doesn't exist</h1>
      <p className="text-clay-muted mt-3 max-w-md mx-auto">
        The page you're looking for may have been moved, renamed, or never existed in
        the first place — much like an unfired mould.
      </p>
      <Link to="/" className="btn-primary mt-8 inline-flex">
        <FiArrowLeft /> Back to home
      </Link>
    </div>
  );
};

export default NotFound;
