import { useState, useEffect, useCallback } from 'react';
import { BMW_VEHICLES } from '../data/vehiclesData';
import { FLAGSHIP_DEALERS } from '../data/dealersData';

function mapDbCarToVehicle(row) {
  return {
    id: row.id,
    name: row.model_name || row.name,
    modelCode: row.model_code || row.modelCode || 'G8X',
    series: row.series || 'BMW Series',
    category: row.category || 'Sedan',
    tagline: row.tagline || '',
    price: row.price || '$0',
    priceNote: row.price_note || row.priceNote || 'Base MSRP',
    powertrain: row.powertrain || '',
    drivetrain: row.drivetrain || '',
    powerHp: Number(row.power_hp ?? row.powerHp ?? 0),
    torqueNm: Number(row.torque_nm ?? row.torqueNm ?? 0),
    acceleration: row.acceleration || '',
    topSpeed: row.top_speed || row.topSpeed || '',
    isElectric: Boolean(row.is_electric ?? row.isElectric),
    isM: Boolean(row.is_m ?? row.isM),
    badge: row.badge || '',
    image: row.hero_image || row.image || '/images/bmw_models/bmw-m4-coupe.jpg',
    heroImage: row.hero_image || row.image || '/images/bmw_models/bmw-m4-coupe.jpg',
    interiorImage: row.interior_image || row.interiorImage || '/images/bmw_models/bmw_interior_cockpit.jpg',
    features: Array.isArray(row.features) ? row.features : [],
  };
}

function mapDbDealerToDealer(row) {
  return {
    id: row.id,
    name: row.name,
    city: row.city,
    address: row.address,
    phone: row.phone || '',
    email: row.email || '',
    type: row.type || 'Flagship Atelier',
    hours: row.hours || 'Mon - Sun: 09:30 AM - 08:00 PM',
    image: row.image || '/images/dealers/madurai_atelier.jpg',
    features: Array.isArray(row.features) ? row.features : [],
  };
}

export function notifyCmsUpdated() {
  window.dispatchEvent(new CustomEvent('bmw-cms-updated'));
}

export function useLiveVehicles() {
  const [vehicles, setVehicles] = useState(BMW_VEHICLES);

  const fetchVehicles = useCallback(async () => {
    try {
      const res = await fetch('/api/cars');
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        setVehicles(json.data.map(mapDbCarToVehicle));
      }
    } catch {
      // Fallback gracefully to static BMW_VEHICLES if backend is offline
    }
  }, []);

  useEffect(() => {
    fetchVehicles();
    const handler = () => fetchVehicles();
    window.addEventListener('bmw-cms-updated', handler);
    return () => window.removeEventListener('bmw-cms-updated', handler);
  }, [fetchVehicles]);

  return vehicles;
}

export function useLiveDealers() {
  const [dealers, setDealers] = useState(FLAGSHIP_DEALERS);

  const fetchDealers = useCallback(async () => {
    try {
      const res = await fetch('/api/dealers');
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        setDealers(json.data.map(mapDbDealerToDealer));
      }
    } catch {
      // Fallback gracefully to static FLAGSHIP_DEALERS if backend is offline
    }
  }, []);

  useEffect(() => {
    fetchDealers();
    const handler = () => fetchDealers();
    window.addEventListener('bmw-cms-updated', handler);
    return () => window.removeEventListener('bmw-cms-updated', handler);
  }, [fetchDealers]);

  return dealers;
}
