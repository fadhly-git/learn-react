import { Routes, Route } from "react-router";
import Home from "./page/home";
import LearnComponents from "./components/learn/learn-components";
import { LearnPropsState } from "./components/learn/learn-propssAstate";

export const AppRoutes = () => {
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Home className="flex flex-col w-full max-w-7xl mx-auto items-center justify-center" />
                }
            />
            <Route
                path="/komponen"
                element={
                    <LearnComponents className="flex flex-col w-full max-w-7xl mx-auto justify-center" />
                }
            />

            <Route 
                path="/props-state"
                element={
                    <LearnPropsState className="flex flex-col w-full max-w-7xl mx-auto justify-center" />
                }
            />

            <Route
                path="*"
                element={
                    <NotFound className="flex flex-col w-full max-w-7xl mx-auto items-center justify-center" />
                }
            />
        </Routes>
    )
}

const NotFound = (props: React.HTMLAttributes<HTMLDivElement>) => {
    return (
        <div {...props}>
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
        </div>
    );
};
