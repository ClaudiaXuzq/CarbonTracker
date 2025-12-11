import { useState } from 'react';
import { Car, Bike, Footprints, Bus } from 'lucide-react';

type TravelMode = 'car' | 'bicycle' | 'walking' | 'public-transport' | null;

export default function App() {
  const [selectedMode, setSelectedMode] = useState<TravelMode>(null);

  const travelModes = [
    { id: 'car' as const, label: 'Car', icon: Car },
    { id: 'bicycle' as const, label: 'Bicycle', icon: Bike },
    { id: 'walking' as const, label: 'Walking', icon: Footprints },
    { id: 'public-transport' as const, label: 'Public Transport', icon: Bus },
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-gray-900 mb-2">Today's Carbon Footprint</h1>
          <p className="text-gray-500 text-sm">Choose your travel mode</p>
        </div>

        {/* Travel Mode Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {travelModes.map((mode) => {
            const Icon = mode.icon;
            const isSelected = selectedMode === mode.id;
            
            return (
              <button
                key={mode.id}
                onClick={() => setSelectedMode(mode.id)}
                className={`
                  relative p-6 rounded-2xl border-2 transition-all
                  flex flex-col items-center justify-center gap-3
                  ${isSelected 
                    ? 'border-green-400 bg-green-50 shadow-lg shadow-green-200' 
                    : 'border-gray-200 bg-white hover:border-green-200'
                  }
                `}
              >
                <Icon 
                  className={`w-10 h-10 ${isSelected ? 'text-green-600' : 'text-gray-600'}`}
                  strokeWidth={1.5}
                />
                <span className={`text-sm ${isSelected ? 'text-green-700' : 'text-gray-700'}`}>
                  {mode.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* CO2 Estimate Box */}
        <div className="bg-green-50 rounded-2xl p-4 mb-6 border border-green-100">
          <p className="text-center text-green-800 text-sm">
            Estimated Emissions: <span className="font-semibold">1.8 kg CO₂</span>
          </p>
        </div>

        {/* Confirm Button */}
        <button className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl transition-colors">
          Confirm
        </button>
      </div>
    </div>
  );
}
