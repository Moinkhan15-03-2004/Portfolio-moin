import { lazy, Suspense } from "react";
import { LoadingProvider } from "./context/LoadingProvider";

const Scene3D = lazy(() => import("./components/Scene3D"));
const MainContainer = lazy(() => import("./components/MainContainer"));

const App = () => {
  return (
    <LoadingProvider>
      <Suspense fallback={null}>
        <MainContainer>
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </MainContainer>
      </Suspense>
    </LoadingProvider>
  );
};

export default App;
