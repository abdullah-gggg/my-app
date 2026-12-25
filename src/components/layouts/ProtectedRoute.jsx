import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../config/firebase";

export default function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // find out whether somebody is logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // wait until Firebase has checked
  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-10">
        <p className="text-sm font-medium text-slate-500 bg-white border border-slate-200 px-5 py-3 rounded-xl shadow-sm">
          Loading...
        </p>
      </div>
    );
  }

  // not logged in: go to login and remember which page was asked for
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  // logged in: show the page
  return children;
}