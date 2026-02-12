import { FC, useEffect } from "react"
import { AppDispatch, fetchTokenCookiesRequest, IRootState, rootWatcher, sagaMiddleware } from "../../api";
import { useDispatch, useSelector } from "react-redux";
import { PostsPage } from "../PostsPage";
import { AuthorizationPage } from "../AuthorizationPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

export const MainPage: FC = () => {
    sagaMiddleware.run(rootWatcher);
    
    const dispatch = useDispatch<AppDispatch>(); 
    const accessToken = useSelector<IRootState, string>(state => state.token.token);

    const PrivateRoute = ({ children }: { children: JSX.Element }) => {
        return accessToken ? children : <Navigate to="/login" replace />;
    };

    useEffect(() => {
    // Проверяем авторизацию сразу при загрузке вкладки
    dispatch(fetchTokenCookiesRequest());
  }, [dispatch])

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={accessToken ? <Navigate to="/posts/1" replace /> : <AuthorizationPage />} />
                <Route 
                    path="/posts/:id" 
                    element={
                        <PrivateRoute>
                            <PostsPage />
                        </PrivateRoute>
                    } 
                />
                <Route path="/" element={<Navigate to="/posts/1" replace />} />
                <Route path="*" element={<div>Страница не найдена</div>} />
            </Routes>
        </BrowserRouter>
    );      
}
