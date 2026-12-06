import { useState, useEffect } from 'react';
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

// Shared singleton cache so multiple components don't fire duplicate network fetches
let cachedVehicles = BMW_VEHICLES;
let cachedDealers = FLAGSHIP_DEALERS;
let vehiclesPromise = null;
let dealersPromise = null;

async function fetchVehiclesOnce(force = false) {
  if (!force && vehiclesPromise) return vehiclesPromise;
  vehiclesPromise = fetch('/api/cars')
    .then((r) => (r.ok ? r.json() : null))
    .then((json) => {
      if (json?.success && Array.isArray(json.data) && json.data.length > 0) {
        cachedVehicles = json.data.map(mapDbCarToVehicle);
      }
      return cachedVehicles;
    })
    .catch(() => cachedVehicles);
  return vehiclesPromise;
}

async function fetchDealersOnce(force = false) {
  if (!force && dealersPromise) return dealersPromise;
  dealersPromise = fetch('/api/dealers')
    .then((r) => (r.ok ? r.json() : null))
    .then((json) => {
      if (json?.success && Array.isArray(json.data) && json.data.length > 0) {
        cachedDealers = json.data.map(mapDbDealerToDealer);
      }
      return cachedDealers;
    })
    .catch(() => cachedDealers);
  return dealersPromise;
}

export function notifyCmsUpdated() {
  vehiclesPromise = null;
  dealersPromise = null;
  window.dispatchEvent(new CustomEvent('bmw-cms-updated'));
}

export function useLiveVehicles() {
  const [vehicles, setVehicles] = useState(cachedVehicles);

  useEffect(() => {
    let active = true;
    fetchVehiclesOnce().then((list) => {
      if (active) setVehicles(list);
    });
    const handler = () => {
      fetchVehiclesOnce(true).then((list) => {
        if (active) setVehicles(list);
      });
    };
    window.addEventListener('bmw-cms-updated', handler);
    return () => {
      active = false;
      window.removeEventListener('bmw-cms-updated', handler);
    };
  }, []);

  return vehicles;
}

export function useLiveDealers() {
  const [dealers, setDealers] = useState(cachedDealers);

  useEffect(() => {
    let active = true;
    fetchDealersOnce().then((list) => {
      if (active) setDealers(list);
    });
    const handler = () => {
      fetchDealersOnce(true).then((list) => {
        if (active) setDealers(list);
      });
    };
    window.addEventListener('bmw-cms-updated', handler);
    return () => {
      active = false;
      window.removeEventListener('bmw-cms-updated', handler);
    };
  }, []);

  return dealers;
}
