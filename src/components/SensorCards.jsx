import React from 'react';
import SensorCard from './SensorCard';
import { sensorData } from '../constants/sensorConfig';

const SensorCards = () => {
  return (
 
    
        <div className=" mt-4 grid grid-cols-1 md:grid-cols-2  xl:grid-cols-3 gap-4">
          {sensorData.map((sensor, index) => (
            <SensorCard
              key={index}
              title={sensor.title}
              value={sensor.value}
              unit={sensor.unit}
              status={sensor.status}
              trend={sensor.trend}
              trendValue={sensor.trendValue}
              icon={sensor.icon}
              isStable={sensor.isStable}
            />
          ))}
        </div>


  );
};

export default SensorCards;