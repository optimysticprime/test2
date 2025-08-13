import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { VendorsPage } from './components/VendorsPage';
import { BuildersPage } from './components/BuildersPage';
import { HealersPage } from './components/HealersPage';
import { CryptoPage } from './components/CryptoPage';
import { HomesteadersPage } from './components/HomesteadersPage';
import { NomadsSubcategoryPage } from './components/NomadsSubcategoryPage';
import { UsedVehiclesSubcategoryPage } from './components/UsedVehiclesPage';
import { DirectoryListingPage } from './components/DirectoryListingPage';
import { ListingDetailPage } from './components/ListingDetailPage';
import { BuildersSubcategoryPage } from './components/BuildersSubcategoryPage';
import { HealersSubcategoryPage } from './components/HealersSubcategoryPage';
import { CryptoSubcategoryPage } from './components/CryptoSubcategoryPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/vendors" element={<VendorsPage />} />
          <Route path="/builders" element={<BuildersPage />} />
          <Route path="/healers" element={<HealersPage />} />
          <Route path="/crypto" element={<CryptoPage />} />
          <Route path="/homesteaders" element={<HomesteadersPage />} />
          <Route path="/nomads" element={<NomadsSubcategoryPage />} />
          <Route path="/vendors/used-vehicles" element={<UsedVehiclesSubcategoryPage />} />
          <Route path="/builders/:subcategory" element={<BuildersSubcategoryPage />} />
          <Route path="/healers/:subcategory" element={<HealersSubcategoryPage />} />
          <Route path="/crypto/:subcategory" element={<CryptoSubcategoryPage />} />
          <Route path="/directory/:category" element={<DirectoryListingPage />} />
          <Route path="/listing/:id" element={<ListingDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
