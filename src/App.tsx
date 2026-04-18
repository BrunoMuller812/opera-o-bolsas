import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppStateProvider } from './context/AppStateProvider'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { MaterialsPage } from './pages/MaterialsPage'
import { PricingDefaultsPage } from './pages/PricingDefaultsPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ProjectEditorPage } from './pages/ProjectEditorPage'
import { CalculatorPage } from './pages/CalculatorPage'
import { CashFlowPage } from './pages/CashFlowPage'

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="materiais" element={<MaterialsPage />} />
            <Route path="precificacao" element={<PricingDefaultsPage />} />
            <Route path="projetos" element={<ProjectsPage />} />
            <Route path="projetos/:projectId" element={<ProjectEditorPage />} />
            <Route path="calculadora" element={<CalculatorPage />} />
            <Route path="fluxo" element={<CashFlowPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppStateProvider>
  )
}
