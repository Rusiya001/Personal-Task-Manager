import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

function ProtectedRoute(){
    const token = useAuthStore((state) => state.token);

    if(token === null){
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;

}

export default ProtectedRoute;