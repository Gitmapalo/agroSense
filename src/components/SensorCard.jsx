import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const SensorCard = ({ 
  title, 
  value, 
  unit, 
  status, 
  trend, 
  trendValue, 
  icon: Icon, 
  isStable = false 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Normal':
        return 'bg-green-500';
      case 'Warning':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getTrendIcon = () => {
    if (isStable) return null;
    return trendValue && trendValue.startsWith('+') ? TrendingUp : TrendingDown;
  };

  const TrendIcon = getTrendIcon();

  return (
    <div className="backdrop-blur-md bg-white/80 border border-white/20 rounded-s-md  p-6 min-w-[200px]">
      <div className="flex  justify-between mb-4">
        <div className="flex items-center gap-2">
     
          <span className="text-sm font-medium text-gray-600">{title}</span>
        </div>
      <div>

     <div className='p-2 bg-slate-100 rounded-full'>
         <Icon className="w-5 h-5 text-gray-600 " />
     </div>
         
      </div>
      </div>
      
      <div className="mb-3">
        <span className="text-3xl font-bold text-gray-900">{value}</span>
        {unit && <span className="text-lg text-gray-500 ml-1">{unit}</span>}
      </div>


      <div className='flex justify-between'>
             <div className="flex items-center gap-1 text-sm text-gray-500">
        {TrendIcon && <TrendIcon className="w-4 h-4" />}
                  <span>
                         {isStable ? 'Stable' : `${trendValue} vs yesterday`}
                  </span>
      </div>
       <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(status)}`}>
          {status}
        </span>
             
      </div>
      
     
    </div>
  );
};

export default SensorCard;