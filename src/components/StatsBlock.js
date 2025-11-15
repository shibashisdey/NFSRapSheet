import React from 'react';

const StatsBlock = ({ selectedDriver }) => {
  return (
    <div className="bg-stripes-animated p-6 mb-4 shadow-xl border-2 border-custom-green-yellow-700">
      <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-xl">
        <div className="text-white font-bold">
          NAME: <span className="text-white">{selectedDriver.name}</span>
        </div>
        <div className="text-white font-bold">
          BOUNTY: <span className="text-white">{selectedDriver.bounty.toLocaleString()}</span>
        </div>
        <div className="text-custom-green-yellow-200">
          COST TO STATE: <span className="text-custom-green-yellow-200">{selectedDriver.costToState.toLocaleString()}</span>
        </div>
        <div className="text-custom-green-yellow-200">
          FINES DUE: <span className="text-custom-green-yellow-200">{selectedDriver.finesDue.toLocaleString()}</span>
        </div>
        <div className="text-custom-green-yellow-200">
          CARS IMPOUNDED: <span className="text-custom-green-yellow-200">{selectedDriver.carsImpounded}</span>
        </div>
        <div className="text-custom-green-yellow-200">
          PURSUITS EVADED: <span className="text-custom-green-yellow-200">{selectedDriver.pursuitEvaded.toLocaleString()}</span>
        </div>
        <div className="text-custom-green-yellow-200">
          CARS MONITORED: <span className="text-custom-green-yellow-200">{selectedDriver.carsMonitored}</span>
        </div>
        <div className="text-custom-green-yellow-200">
          BUSTED: <span className="text-custom-green-yellow-200">{selectedDriver.busted}</span>
        </div>
      </div>
    </div>
  );
};

export default StatsBlock;
