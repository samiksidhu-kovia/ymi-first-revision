import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import Home from './pages/Home';
import About from './pages/About';
import Network from './pages/Network';
import Programs from './pages/Programs';
import ContributionCircles from './pages/ContributionCircles';
import CommunityFunding from './pages/CommunityFunding';
import Donate from './pages/Donate';
import GetConnected from './pages/GetConnected';
import Partner from './pages/Partner';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
// Add page imports here

function App() {
  return (
    <QueryClientProvider client={queryClientInstance}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/network" element={<Network />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/contribution-circles" element={<ContributionCircles />} />
          <Route path="/community-funding" element={<CommunityFunding />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/get-connected" element={<GetConnected />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;