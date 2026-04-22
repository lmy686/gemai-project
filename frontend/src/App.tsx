import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Layout from './components/Layout'
import Home from './pages/Home'
import ImageGeneration from './pages/ImageGeneration'
import CustomDesign from './pages/CustomDesign'
import ImageEnhancement from './pages/ImageEnhancement'
import ContentGeneration from './pages/ContentGeneration'
import Modeling3D from './pages/Modeling3D'
import GemIdentification from './pages/GemIdentification'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="image-gen" element={<ImageGeneration />} />
            <Route path="design" element={<CustomDesign />} />
            <Route path="enhance" element={<ImageEnhancement />} />
            <Route path="content" element={<ContentGeneration />} />
            <Route path="3d" element={<Modeling3D />} />
            <Route path="identify" element={<GemIdentification />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
