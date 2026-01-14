import { 
  Route, 
  createBrowserRouter, 
  createRoutesFromElements, 
  RouterProvider 
} from "react-router-dom"
import HomePages from "./pages/HomePages";
import MainLayout from "./layouts/MainLayout";
import StudiosPage from "./pages/StudiosPage";
import NotFoundPage from "./pages/NotFoundPage";
import StudioPage, { jobLoader } from "./pages/StudioPage";
import AddStudioPage from "./pages/AddStudioPage";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<MainLayout />}>
      <Route index element={<HomePages />} />
      <Route path='/studios' element={<StudiosPage />} />
      <Route path='/add-studio' element={<AddStudioPage />} />
      <Route path='/studios/:id' element={<StudioPage />} loader={jobLoader} />
      <Route path='*' element={<NotFoundPage />} />
    </Route>
  )
);

const App = () => {
  return <RouterProvider router={router}/>
}
export default App