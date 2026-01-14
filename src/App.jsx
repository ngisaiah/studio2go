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
import EditStudioPage from "./pages/EditStudioPage";

const App = () => {
  
  // Add new studio
  const addStudio = async (newStudio) => {
    const res = await fetch('/api/jobs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body:   JSON.stringify(newStudio)
    })
    return
  }

  // Delete Job

  const deleteStudio = async (id) => {
    const res = await fetch(`/api/jobs/${id}`, {
      method: 'DELETE'
    })
    return
  }

  // Update Studio
  const updateStudio = async (studio) => {
    const res = await fetch(`/api/jobs/${studio.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body:   JSON.stringify(studio)
    })
    return
  }

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout />}>
        <Route index element={<HomePages />} />
        <Route path='/studios' element={<StudiosPage />} />
        <Route path='/add-studio' element={<AddStudioPage addStudioSubmit={addStudio} />} />
        <Route path='/studios/:id' element={<StudioPage deleteStudio={ deleteStudio } />} loader={jobLoader} />
        <Route path='/edit-studio/:id' element={<EditStudioPage updateStudioSubmit={updateStudio} />} loader={jobLoader} />
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    )
  );
  return <RouterProvider router={router}/>
}
export default App