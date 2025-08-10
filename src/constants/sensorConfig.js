import { Thermometer, Droplets, Sprout, FlaskConical, Sun } from 'lucide-react';

export const sensorData = [
  {
    title: 'Temperature',
    value: '25.1',
    unit: '°C',
    status: 'Normal',
    trend: 'up',
    trendValue: '+2.1%',
    icon: Thermometer
  },
  {
    title: 'Humidity',
    value: '76.5',
    unit: '%',
    status: 'Warning',
    trend: 'down',
    trendValue: '-1.5%',
    icon: Droplets
  },
  {
    title: 'Soil Moisture',
    value: '77.1',
    unit: '%',
    status: 'Normal',
    trend: 'up',
    trendValue: '+5.2%',
    icon: Sprout
  },
  {
    title: 'pH Level',
    value: '7.4',
    unit: '',
    status: 'Normal',
    trend: 'stable',
    trendValue: '',
    icon: FlaskConical,
    isStable: true
  },
  {
    title: 'Light Intensity',
    value: '667',
    unit: 'lux',
    status: 'Normal',
    trend: 'up',
    trendValue: '+12%',
    icon: Sun
  }
];