import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import App from './App.jsx'
import Resources from './components/Resources.jsx'
import AIDiscoveryGuide from './components/AIDiscoveryGuide.jsx'
import WebsiteCare from './components/WebsiteCare.jsx'
import InTheWoods from './components/InTheWoods.jsx'
import SusanRipp from './components/SusanRipp.jsx'
import SodaShop41 from './components/SodaShop41.jsx'
import ErynDavis from './components/ErynDavis.jsx'
import SarahPickett from './components/SarahPickett.jsx'
import SudsScissors from './components/SudsScissors.jsx'
import DCGLandManagement from './components/DCGLandManagement.jsx'
import GlazedPotteryShop from './components/GlazedPotteryShop.jsx'
import AlabamaWebsiteDesign from './components/AlabamaWebsiteDesign.jsx'
import NoFussWebsites from './components/NoFussWebsites.jsx'
import BusinessSolutions from './components/BusinessSolutions.jsx'
import SystemicSolutions from './components/SystemicSolutions.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import './index.css'
import './brand.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>

      <CustomCursor />

      <Routes>
        <Route path="/business-solutions" element={<BusinessSolutions />} />
        <Route path="/business-solutions/" element={<BusinessSolutions />} />
        <Route path="/alabama-website-design" element={<AlabamaWebsiteDesign />} />
        <Route path="/alabama-website-design/" element={<AlabamaWebsiteDesign />} />
        <Route path="/no-fuss-websites" element={<NoFussWebsites />} />
        <Route path="/no-fuss-websites/" element={<NoFussWebsites />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/resources/ai-discovery-guide" element={<AIDiscoveryGuide />} />
        <Route path="/website-care" element={<WebsiteCare />} />
        <Route path="/work/sarah-pickett" element={<SarahPickett />} />
        <Route path="/work/systemic-solutions" element={<SystemicSolutions />} />
        <Route path="/work/systemic-solutions/" element={<SystemicSolutions />} />
        <Route path="/work/suds-scissors" element={<SudsScissors />} />
        <Route path="/work/dcg-land-management" element={<DCGLandManagement />} />
        <Route path="/work/glazed-pottery-shop" element={<GlazedPotteryShop />} />

        <Route
          path="/"
          element={<App />}
        />

        <Route
          path="/work/in-the-woods"
          element={<InTheWoods />}
        />

        <Route
          path="/work/susan-ripp"
          element={<SusanRipp />}
        />

        <Route
          path="/work/soda-stop-concept"
          element={<SodaShop41 />}
        />

        <Route
          path="/work/soda-shop-41"
          element={<SodaShop41 />}
        />

        <Route
          path="/work/eryn-davis"
          element={<ErynDavis />}
        />

      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
