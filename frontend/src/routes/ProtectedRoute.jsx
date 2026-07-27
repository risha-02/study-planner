import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {

    const { user, loading } = useAuth();

    if (loading)
        return (
            <div className="flex min-h-screen items-center justify-center bg-bg">
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-primary" />
            </div>
        );

    return user ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;