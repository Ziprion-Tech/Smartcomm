import { useState, useEffect, useRef, useCallback } from 'react';

// Base values for different parameters
const BASE_VALUES = {
  voltage: { min: 410, max: 420, base: 415, fluctuation: 2.5, unit: 'V' },
  current: { min: 280, max: 450, base: 350, fluctuation: 30, unit: 'A' },
  power: { min: 350, max: 600, base: 480, fluctuation: 25, unit: 'kW' },
  energy: { min: 40, max: 75, base: 55, fluctuation: 5, unit: 'kWh' },
  pf: { min: 0.90, max: 0.99, base: 0.95, fluctuation: 0.015, unit: '' },
  frequency: { min: 49.8, max: 50.2, base: 50.0, fluctuation: 0.08, unit: 'Hz' },
  temperature: { min: 65, max: 85, base: 72, fluctuation: 3, unit: '°C' },
  totalEnergy: { min: 1200, max: 1350, base: 1245, fluctuation: 15, unit: 'kWh' },
  demand: { min: 450, max: 520, base: 485, fluctuation: 10, unit: 'kW' },
  peakDemand: { min: 600, max: 650, base: 620, fluctuation: 8, unit: 'kW' },
  cost: { min: 7500, max: 9500, base: 8450, fluctuation: 200, unit: '₹' },
  carbon: { min: 0.80, max: 0.92, base: 0.85, fluctuation: 0.02, unit: 'tons' },
};

// Smooth random walk to simulate realistic fluctuations
function smoothRandomWalk(currentValue, config, deltaMs) {
  const { min, max, base, fluctuation } = config;
  const speed = 0.3; // How fast values change (0 = static, 1 = instant)
  const meanReversion = 0.02; // Tendency to drift back to base value
  
  const randomComponent = (Math.random() - 0.5) * 2 * fluctuation * speed * (deltaMs / 1000);
  const reversionComponent = (base - currentValue) * meanReversion * (deltaMs / 1000);
  
  let newValue = currentValue + randomComponent + reversionComponent;
  
  // Clamp within range
  newValue = Math.max(min, Math.min(max, newValue));
  
  return newValue;
}

// Format value based on parameter type
function formatValue(value, key) {
  if (key === 'pf' || key === 'carbon') return value.toFixed(2);
  if (key === 'frequency') return value.toFixed(2);
  if (key === 'cost') return Math.round(value).toLocaleString('en-IN');
  if (key === 'totalEnergy') return value.toFixed(1);
  if (key === 'energy') return value.toFixed(1);
  return Math.round(value);
}

// Get trend direction based on value vs base
function getTrend(value, base) {
  const diff = ((value - base) / base) * 100;
  return {
    value: Math.abs(diff).toFixed(1),
    direction: diff >= 0 ? 'up' : 'down',
    isPositive: diff >= 0,
  };
}

export function useRealtimeData(intervalMs = 2000) {
  const [readings, setReadings] = useState(() => {
    const initial = {};
    Object.entries(BASE_VALUES).forEach(([key, config]) => {
      initial[key] = {
        value: config.base,
        formatted: formatValue(config.base, key),
        unit: config.unit,
        trend: getTrend(config.base, config.base),
        history: [config.base],
      };
    });
    return initial;
  });

  const prevValues = useRef({});
  const historyRef = useRef({});

  // Initialize history
  useEffect(() => {
    Object.entries(BASE_VALUES).forEach(([key, config]) => {
      prevValues.current[key] = config.base;
      historyRef.current[key] = Array.from({ length: 30 }, () => config.base);
    });
  }, []);

  useEffect(() => {
    const updateReadings = () => {
      const now = Date.now();
      const newReadings = {};

      Object.entries(BASE_VALUES).forEach(([key, config]) => {
        const currentValue = prevValues.current[key] || config.base;
        const newValue = smoothRandomWalk(currentValue, config, intervalMs);
        
        prevValues.current[key] = newValue;

        // Update history (keep last 30 points)
        if (!historyRef.current[key]) historyRef.current[key] = [];
        historyRef.current[key].push(newValue);
        if (historyRef.current[key].length > 30) {
          historyRef.current[key] = historyRef.current[key].slice(-30);
        }

        newReadings[key] = {
          value: newValue,
          formatted: formatValue(newValue, key),
          unit: config.unit,
          trend: getTrend(newValue, config.base),
          history: [...historyRef.current[key]],
        };
      });

      setReadings(newReadings);
    };

    const timer = setInterval(updateReadings, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return readings;
}

// Hook for device-specific live data
export function useDeviceLiveData(deviceCount = 8, intervalMs = 3000) {
  const [devices, setDevices] = useState(() => {
    return Array.from({ length: deviceCount }, (_, i) => ({
      id: i + 1,
      voltage: BASE_VALUES.voltage.base,
      current: BASE_VALUES.current.base * (0.5 + Math.random() * 0.5),
      power: BASE_VALUES.power.base * (0.5 + Math.random() * 0.5),
      pf: BASE_VALUES.pf.base,
    }));
  });

  useEffect(() => {
    const updateDevices = () => {
      setDevices(prev => prev.map(device => ({
        ...device,
        voltage: smoothRandomWalk(device.voltage, BASE_VALUES.voltage, intervalMs),
        current: smoothRandomWalk(device.current, { ...BASE_VALUES.current, base: device.current }, intervalMs),
        power: smoothRandomWalk(device.power, { ...BASE_VALUES.power, base: device.power }, intervalMs),
        pf: smoothRandomWalk(device.pf, { ...BASE_VALUES.pf, base: device.pf }, intervalMs),
      })));
    };

    const timer = setInterval(updateDevices, intervalMs);
    return () => clearInterval(timer);
  }, [deviceCount, intervalMs]);

  return devices;
}

// Hook for SCADA object live data
export function useSCADALiveData(objects, intervalMs = 2000) {
  const [liveData, setLiveData] = useState(() => {
    const data = {};
    objects.forEach(obj => {
      if (obj.params) {
        data[obj.id] = { ...obj.params };
      }
    });
    return data;
  });

  useEffect(() => {
    const updateData = () => {
      setLiveData(prev => {
        const newData = { ...prev };
        Object.keys(newData).forEach(id => {
          const obj = newData[id];
          if (obj.voltage !== undefined) {
            obj.voltage = parseFloat(smoothRandomWalk(obj.voltage, BASE_VALUES.voltage, intervalMs).toFixed(1));
          }
          if (obj.current !== undefined) {
            obj.current = parseFloat(smoothRandomWalk(obj.current, { ...BASE_VALUES.current, base: obj.current }, intervalMs).toFixed(1));
          }
          if (obj.power !== undefined) {
            obj.power = parseFloat(smoothRandomWalk(obj.power, { ...BASE_VALUES.power, base: obj.power }, intervalMs).toFixed(1));
          }
          if (obj.pf !== undefined) {
            obj.pf = parseFloat(smoothRandomWalk(obj.pf, { ...BASE_VALUES.pf, base: obj.pf }, intervalMs).toFixed(2));
          }
          if (obj.kwh !== undefined) {
            obj.kwh = parseFloat((obj.kwh + Math.random() * 0.1).toFixed(1));
          }
          if (obj.temp !== undefined) {
            obj.temp = parseFloat(smoothRandomWalk(obj.temp, BASE_VALUES.temperature, intervalMs).toFixed(1));
          }
        });
        return newData;
      });
    };

    const timer = setInterval(updateData, intervalMs);
    return () => clearInterval(timer);
  }, [objects, intervalMs]);

  return liveData;
}

export { BASE_VALUES, formatValue, getTrend };
