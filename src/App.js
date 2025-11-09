import React, { useState, useEffect } from 'react';
import ShieldLogo from './components/ShieldLogo';

export default function App() {
  const [screen, setScreen] = useState('connecting');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loadingText, setLoadingText] = useState('');
  const [loadingChar, setLoadingChar] = useState(0);
  const [driverList, setDriverList] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [allNamesLoaded, setAllNamesLoaded] = useState(false);
  const [activeMenu, setActiveMenu] = useState('summary');
  const [pendingMenuSelection, setPendingMenuSelection] = useState(null);
  const [animationClass, setAnimationClass] = useState('animate-fadeIn');

  const loadingChars = ['-/', '|', '\-', '|'];

  const drivers = [
    {
      name: 'ALLAN, WES',
      alias: 'WEBSTER',
      bounty: 498000,
      costToState: 367800,
      carsImpounded: 4,
      pursuitEvaded: 38,
      carsMonitored: 14,
      busted: 1,
      finesDue: 125000,
      infractions: {
        recklessDriving: 22,
        excessiveSpeed: 24,
        resistingArrest: 7,
        destructionOfProperty: 11,
        hitAndRun: 6,
        rammingPolice: 2
      }
    },
    {
      name: 'CALLAHAN, CLARENCE',
      alias: 'RAZOR',
      bounty: 1247500,
      costToState: 892340,
      carsImpounded: 12,
      pursuitEvaded: 89,
      carsMonitored: 14,
      busted: 3,
      finesDue: 325000,
      infractions: {
        recklessDriving: 48,
        excessiveSpeed: 52,
        resistingArrest: 15,
        destructionOfProperty: 23,
        hitAndRun: 12,
        rammingPolice: 6
      }
    },
    {
      name: 'DOMINGO, HECTOR',
      alias: 'BARON',
      bounty: 756000,
      costToState: 523100,
      carsImpounded: 6,
      pursuitEvaded: 52,
      carsMonitored: 14,
      busted: 1,
      finesDue: 198000,
      infractions: {
        recklessDriving: 30,
        excessiveSpeed: 32,
        resistingArrest: 10,
        destructionOfProperty: 15,
        hitAndRun: 8,
        rammingPolice: 3
      }
    },
    {
      name: 'MCCREA, RONALD',
      alias: 'RONNIE',
      bounty: 756000,
      costToState: 523100,
      carsImpounded: 6,
      pursuitEvaded: 52,
      carsMonitored: 14,
      busted: 1,
      finesDue: 198000,
      infractions: {
        recklessDriving: 30,
        excessiveSpeed: 32,
        resistingArrest: 10,
        destructionOfProperty: 15,
        hitAndRun: 8,
        rammingPolice: 3
      }
    },
    {
      name: 'NAME',
      alias: 'UNKNOWN',
      bounty: 1040715559,
      costToState: 135583225,
      carsImpounded: 0,
      pursuitEvaded: 1002,
      carsMonitored: 14,
      busted: 0,
      finesDue: 1068750,
      infractions: {
        recklessDriving: 0,
        excessiveSpeed: 0,
        resistingArrest: 0,
        destructionOfProperty: 0,
        hitAndRun: 0,
        rammingPolice: 0
      }
    },
    {
      name: 'SATO, TORU',
      alias: 'TORU',
      bounty: 423000,
      costToState: 298400,
      carsImpounded: 3,
      pursuitEvaded: 31,
      carsMonitored: 14,
      busted: 1,
      finesDue: 98000,
      infractions: {
        recklessDriving: 20,
        excessiveSpeed: 21,
        resistingArrest: 6,
        destructionOfProperty: 10,
        hitAndRun: 5,
        rammingPolice: 2
      }
    },
    {
      name: 'VEGA, JOE',
      alias: 'JV',
      bounty: 612000,
      costToState: 434500,
      carsImpounded: 5,
      pursuitEvaded: 45,
      carsMonitored: 14,
      busted: 2,
      finesDue: 156000,
      infractions: {
        recklessDriving: 27,
        excessiveSpeed: 29,
        resistingArrest: 9,
        destructionOfProperty: 13,
        hitAndRun: 7,
        rammingPolice: 2
      }
    }
  ];

  const handleAnimationEnd = () => {
    if (animationClass === 'animate-fadeOut') {
      if (screen === 'connecting') {
        setScreen('login');
        setAnimationClass('animate-fadeIn');
      } else if (screen === 'login') {
        setScreen('searching');
        setAnimationClass('animate-fadeIn');
      } else if (screen === 'searching') {
        const nameIndex = drivers.findIndex(d => d.name === 'NAME');
        setSelectedDriver(drivers[nameIndex]);
        setScreen('rapsheet');
        setAnimationClass('animate-fadeIn');
      } else if (screen === 'rapsheet') {
        setDriverList([]);
        setSelectedIndex(-1);
        setScreen('searching');
        setAnimationClass('animate-fadeIn');
      } else if (screen === 'rapsheetDetail') {
        setScreen('rapsheet'); // Go back to the main rapsheet menu
        setAnimationClass('animate-fadeIn');
      }
    }
  };

  // Animated loading character
  useEffect(() => {
    if (screen === 'connecting' || screen === 'searching' || screen === 'login') {
      const interval = setInterval(() => {
        setLoadingChar(prev => (prev + 1) % loadingChars.length);
      }, 250);
      return () => clearInterval(interval);
    }
  }, [screen]);

  // Main animation flow
  useEffect(() => {
    if (screen === 'connecting') {
      const timer = setTimeout(() => {
        setAnimationClass('animate-fadeOut');
      }, 2000);
      return () => clearTimeout(timer);
    } else if (screen === 'login') {
      const usernameText = 'CROSS';
      const passwordText = 'XXXXXXX';
      let i = 0;
      
      const interval = setInterval(() => {
        if (i <= usernameText.length) {
          setUsername(usernameText.slice(0, i));
          i++;
        } else if (i <= usernameText.length + passwordText.length + 1) {
          setPassword(passwordText.slice(0, i - usernameText.length - 1));
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setAnimationClass('animate-fadeOut');
          }, 800);
        }
      }, 100);
    } else if (screen === 'searching') {
      setLoadingText('SEARCHING DATABASE');
      const addDrivers = async () => {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Initial delay
        setLoadingText('RETRIEVING LIST');
        let nameFound = false; // Flag to track if 'NAME' has been found
        for (let i = 0; i < drivers.length; i++) {
          await new Promise(resolve => setTimeout(resolve, 150)); // Staggered delay
          setDriverList(prev => [...prev, drivers[i].name]);

          if (!nameFound) { // Only update highlightedIndex if 'NAME' hasn't been found yet
            setHighlightedIndex(i);
            if (drivers[i].name === 'NAME') {
              nameFound = true; // Set flag once 'NAME' is found
            }
          }
        }
        setAllNamesLoaded(true); // All names have been loaded
        
        await new Promise(resolve => setTimeout(resolve, 500));
        const nameIndex = drivers.findIndex(d => d.name === 'NAME');
        setSelectedIndex(nameIndex);
        
        await new Promise(resolve => setTimeout(resolve, 800));
        setLoadingText('SELECTION MADE, RETRIEVING ALIAS');
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        setAnimationClass('animate-fadeOut');
      };
      
      addDrivers();
    }
  }, [screen]);

  const DottedLine = () => (
    <div className="border-t-2 border-dotted border-custom-green-yellow-400"></div>
  );

  if (screen === 'connecting') {
    return (
      <div className={`min-h-screen bg-black flex flex-col justify-between p-8 font-mono ${animationClass}`} onAnimationEnd={handleAnimationEnd}>
        <div className="mb-2">
          <div className="text-custom-green-yellow-400 text-2xl mb-4">
            CONNECTING TO ROCKPORT POLICE DEPARTMENT... {loadingChars[loadingChar]}
          </div>
        </div>
        <DottedLine />
        <div className="flex gap-4 mt-2">
          <button className="border-2 border-custom-green-yellow-400 bg-custom-green-yellow-900/30 text-custom-green-yellow-400 px-6 py-2 text-lg hover:bg-custom-green-yellow-800/50 transition-colors">
            <span className="mr-2">▶</span> Skip
          </button>
          <button className="border-2 border-custom-green-yellow-400 bg-custom-green-yellow-900/30 text-custom-green-yellow-400 px-6 py-2 text-lg hover:bg-custom-green-yellow-800/50 transition-colors">
            <span className="mr-2">Esc</span> Back
          </button>
        </div>
      </div>
    );
  }

  if (screen === 'login') {
    return (
      <div className={`min-h-screen bg-black flex flex-col justify-between p-8 font-mono ${animationClass}`} onAnimationEnd={handleAnimationEnd}>
        <div className="flex flex-col items-center justify-center flex-1 mb-2">
          <div className="mb-8 text-center">
            <div className="text-custom-green-yellow-400 text-4xl mb-4 flex justify-center">
              <div className="w-48 h-48 flex items-center justify-center">
                <ShieldLogo />
              </div>
            </div>
            <div className="text-custom-green-yellow-400 text-3xl tracking-widest">ROCKPORT POLICE DEPARTMENT</div>
          </div>
          
          <div className="border-4 border-custom-green-yellow-400 bg-black p-8 w-full max-w-2xl">
            <div className="text-custom-green-yellow-400 text-2xl mb-2">
              SIGN IN: <span className="ml-4">{username}</span>
            </div>
            <div className="text-custom-green-yellow-400 text-2xl">
              PASSWORD: <span className="ml-4">{password}</span>
            </div>
          </div>
          
          {username === 'CROSS' && password === 'XXXXXXX' && (
            <div className="text-custom-green-yellow-400 text-2xl mt-8">
              SIGNING IN {loadingChars[loadingChar]}
            </div>
          )}
        </div>
        
        <DottedLine />
        <div className="flex gap-4 mt-2">
          <button className="border-2 border-custom-green-yellow-400 bg-custom-green-yellow-900/30 text-custom-green-yellow-400 px-6 py-2 text-lg hover:bg-custom-green-yellow-800/50 transition-colors">
            <span className="mr-2">▶</span> Skip
          </button>
          <button className="border-2 border-custom-green-yellow-400 bg-custom-green-yellow-900/30 text-custom-green-yellow-400 px-6 py-2 text-lg hover:bg-custom-green-yellow-800/50 transition-colors">
            <span className="mr-2">Esc</span> Back
          </button>
        </div>
      </div>
    );
  }

  if (screen === 'searching') {
    return (
      <div className={`min-h-screen bg-black flex flex-col justify-between p-8 font-mono ${animationClass}`} onAnimationEnd={handleAnimationEnd}>
        <div className="mb-2">
          <div className="text-custom-green-yellow-400 text-2xl mb-2">
            {loadingText} {loadingChars[loadingChar]}
          </div>
          <DottedLine />
          
          <div className="space-y-1">
            {driverList.map((driver, index) => (
              <div
                key={index}
                className={`text-custom-green-yellow-400 text-2xl py-2 ${allNamesLoaded ? 'animate-slideDown' : ''} ${
                  index === selectedIndex 
                    ? 'bg-custom-green-yellow-900/70 pl-4 scale-105' 
                    : index === highlightedIndex 
                      ? 'bg-custom-green-yellow-700/50 pl-3' 
                      : 'pl-2'
                }`}
                style={{ animationDelay: `${index * 1}s` }}
              >
                {'> '}{driver}
              </div>
            ))}
          </div>
          
          {loadingText.includes('RETRIEVING ALIAS') && (
            <div className="text-custom-green-yellow-400 text-2xl mt-8 animate-pulse">
              {loadingText}...
            </div>
          )}
        </div>
        
        <DottedLine />
        <div className="flex gap-4 mt-2">
          <button className="border-2 border-custom-green-yellow-400 bg-custom-green-yellow-900/30 text-custom-green-yellow-400 px-6 py-2 text-lg hover:bg-custom-green-yellow-800/50 transition-colors">
            <span className="mr-2">▶</span> Skip
          </button>
          <button className="border-2 border-custom-green-yellow-400 bg-custom-green-yellow-900/30 text-custom-green-yellow-400 px-6 py-2 text-lg hover:bg-custom-green-yellow-800/50 transition-colors">
            <span className="mr-2">Esc</span> Back
          </button>
        </div>
      </div>
    );
  }

  if (screen === 'rapsheet' && selectedDriver) {
    return (
      <div className={`min-h-screen bg-black flex flex-col p-8 font-mono ${animationClass}`} onAnimationEnd={handleAnimationEnd}>
        <div className="flex-grow mb-2">
          {/* Header */}
          <div className="bg-gradient-to-r from-custom-green-yellow-400 via-custom-green-yellow-200 to-custom-green-yellow-400 text-black text-3xl font-bold px-4 py-3 mb-4 shadow-lg">
            RAP SHEET
          </div>

          {/* Stats Grid */}
          <div className="bg-gradient-to-b from-custom-green-yellow-800 via-custom-green-yellow-900 to-custom-green-yellow-950 p-6 mb-4 shadow-xl border-2 border-custom-green-yellow-700">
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

          <DottedLine />

          {/* Menu */}
          <div className="text-custom-green-yellow-400 text-2xl mb-4 font-bold">MAIN MENU:</div>

          <div className="space-y-2">
            <div
              onClick={() => {
                setPendingMenuSelection('summary');
                setActiveMenu('summary'); // Set active menu for visual feedback
              }}
              className={`text-2xl px-4 py-3 cursor-pointer transition-all duration-200 ${ pendingMenuSelection === 'summary' 
                ? 'bg-custom-green-yellow-900/70 text-custom-green-yellow-200 border-l-4 border-custom-green-yellow-400 transform scale-105' 
                : 'text-custom-green-yellow-400 hover:bg-custom-green-yellow-900/30 hover:pl-6'
              }`}
            >
              ■ SUMMARY
            </div>
            <div
              onClick={() => {
                setPendingMenuSelection('vehicle');
                setActiveMenu('vehicle');
              }}
              className={`text-2xl px-4 py-3 cursor-pointer transition-all duration-200 ${ pendingMenuSelection === 'vehicle' 
                ? 'bg-custom-green-yellow-900/70 text-custom-green-yellow-200 border-l-4 border-custom-green-yellow-400 transform scale-105' 
                : 'text-custom-green-yellow-400 hover:bg-custom-green-yellow-900/30 hover:pl-6'
              }`}
            >
              ■ VEHICLE DATABASE
            </div>
            <div
              onClick={() => {
                setPendingMenuSelection('infractions');
                setActiveMenu('infractions');
              }}
              className={`text-2xl px-4 py-3 cursor-pointer transition-all duration-200 ${ pendingMenuSelection === 'infractions' 
                ? 'bg-custom-green-yellow-900/70 text-custom-green-yellow-200 border-l-4 border-custom-green-yellow-400 transform scale-105' 
                : 'text-custom-green-yellow-400 hover:bg-custom-green-yellow-900/30 hover:pl-6'
              }`}
            >
              ■ INFRACTIONS
            </div>

            <div
              onClick={() => {
                setPendingMenuSelection('cost');
                setActiveMenu('cost');
              }}
              className={`text-2xl px-4 py-3 cursor-pointer transition-all duration-200 ${ pendingMenuSelection === 'cost' 
                ? 'bg-custom-green-yellow-900/70 text-custom-green-yellow-200 border-l-4 border-custom-green-yellow-400 transform scale-105' 
                : 'text-custom-green-yellow-400 hover:bg-custom-green-yellow-900/30 hover:pl-6'
              }`}
            >
              ■ COST TO STATE
            </div>

            <div
              onClick={() => {
                setPendingMenuSelection('pursuits');
                setActiveMenu('pursuits');
              }}
              className={`text-2xl px-4 py-3 cursor-pointer transition-all duration-200 ${ pendingMenuSelection === 'pursuits' 
                ? 'bg-custom-green-yellow-900/70 text-custom-green-yellow-200 border-l-4 border-custom-green-yellow-400 transform scale-105' 
                : 'text-custom-green-yellow-400 hover:bg-custom-green-yellow-900/30 hover:pl-6'
              }`}
            >
              ■ TOP 5 PURSUITS
            </div>

            <div
              onClick={() => {
                setPendingMenuSelection('rankings');
                setActiveMenu('rankings');
              }}
              className={`text-2xl px-4 py-3 cursor-pointer transition-all duration-200 ${ pendingMenuSelection === 'rankings' 
                ? 'bg-custom-green-yellow-900/70 text-custom-green-yellow-200 border-l-4 border-custom-green-yellow-400 transform scale-105' 
                : 'text-custom-green-yellow-400 hover:bg-custom-green-yellow-900/30 hover:pl-6'
              }`}
            >
              ■ RANKINGS
            </div>
          </div>
        </div>

        <div className="mt-auto">
          <DottedLine />
          <div className="flex gap-4 mt-2">
            <button 
              onClick={() => {
                if (pendingMenuSelection) {
                  setPendingMenuSelection(null);
                  setActiveMenu('summary'); // Reset active menu to default
                } else {
                  setAnimationClass('animate-fadeOut');
                }
              }}
              className="border-2 border-custom-green-yellow-400 bg-custom-green-yellow-900/30 text-custom-green-yellow-400 px-6 py-2 text-lg hover:bg-custom-green-yellow-800/50 transition-colors"
            >
              <span className="mr-2">Esc</span> Back
            </button>
            <button 
              onClick={() => {
                if (pendingMenuSelection) {
                  setActiveMenu(pendingMenuSelection);
                  setPendingMenuSelection(null);
                  setScreen('rapsheetDetail');
                  setAnimationClass('animate-fadeIn');
                } else {
                  // Default action if no pending selection, e.g., go to a default detail or next screen
                  // For now, let's assume it does nothing or goes to a default summary if no pending selection
                  // Or, if the user wants to go back to searching, this button shouldn't be here.
                  // Let's make it go to rapsheetDetail with current activeMenu if no pending.
                  setScreen('rapsheetDetail');
                  setAnimationClass('animate-fadeIn');
                }
              }}
              className="border-2 border-custom-green-yellow-400 bg-custom-green-yellow-900/30 text-custom-green-yellow-400 px-6 py-2 text-lg hover:bg-custom-green-yellow-800/50 transition-colors"
            >
            <span className="mr-2">↵</span> Accept
          </button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'rapsheetDetail' && selectedDriver) {
    return (
      <div className={`min-h-screen bg-black flex flex-col p-8 font-mono ${animationClass}`} onAnimationEnd={handleAnimationEnd}>
        <div className="flex-grow mb-2">
          {/* Header */}
          <div className="bg-gradient-to-r from-custom-green-yellow-400 via-custom-green-yellow-200 to-custom-green-yellow-400 text-black text-3xl font-bold px-4 py-3 mb-4 shadow-lg">
            {activeMenu.toUpperCase()}
          </div>

          {/* Detail Content based on activeMenu */}
          {activeMenu === 'summary' && (
            <div className="bg-gradient-to-b from-custom-green-yellow-800 via-custom-green-yellow-900 to-custom-green-yellow-950 p-6 mb-4 shadow-xl border-2 border-custom-green-yellow-700">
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
          )}

          {activeMenu === 'infractions' && (
            <div className="bg-gradient-to-b from-custom-green-yellow-900/90 to-black p-6 ml-8 border-l-2 border-custom-green-yellow-400 shadow-lg animate-slideIn">
              <div className="grid grid-cols-2 gap-4 text-custom-green-yellow-200 text-lg">
                <div className="border-b border-custom-green-yellow-800 pb-2">
                  RECKLESS DRIVING: <span className="text-custom-green-yellow-400 font-bold">{selectedDriver.infractions.recklessDriving}</span>
                </div>
                <div className="border-b border-custom-green-yellow-800 pb-2">
                  EXCESSIVE SPEED: <span className="text-custom-green-yellow-400 font-bold">{selectedDriver.infractions.excessiveSpeed}</span>
                </div>
                <div className="border-b border-custom-green-yellow-800 pb-2">
                  RESISTING ARREST: <span className="text-custom-green-yellow-400 font-bold">{selectedDriver.infractions.resistingArrest}</span>
                </div>
                <div className="border-b border-custom-green-yellow-800 pb-2">
                  DESTRUCTION OF PROPERTY: <span className="text-custom-green-yellow-400 font-bold">{selectedDriver.infractions.destructionOfProperty}</span>
                </div>
                <div className="border-b border-custom-green-yellow-800 pb-2">
                  HIT AND RUN: <span className="text-custom-green-yellow-400 font-bold">{selectedDriver.infractions.hitAndRun}</span>
                </div>
                <div className="border-b border-custom-green-yellow-800 pb-2">
                  RAMMING POLICE VEHICLE: <span className="text-custom-green-yellow-400 font-bold">{selectedDriver.infractions.rammingPolice}</span>
                </div>
              </div>
              <div className="border-t-2 border-custom-green-yellow-600 mt-6 pt-4">
                <div className="text-2xl text-custom-green-yellow-400 font-bold">
                  TOTAL: {Object.values(selectedDriver.infractions).reduce((a, b) => a + b, 0)}
                </div>
              </div>
            </div>
          )}

          {activeMenu === 'cost' && (
            <div className="bg-gradient-to-b from-custom-green-yellow-900/90 to-black p-6 ml-8 border-l-2 border-custom-green-yellow-400 shadow-lg animate-slideIn">
              <div className="text-custom-green-yellow-200 text-xl">
                TOTAL COST TO STATE: <span className="text-custom-green-yellow-400 font-bold text-2xl">${selectedDriver.costToState.toLocaleString()}</span>
              </div>
            </div>
          )}

          {activeMenu === 'pursuits' && (
            <div className="bg-gradient-to-b from-custom-green-yellow-900/90 to-black p-6 ml-8 border-l-2 border-custom-green-yellow-400 shadow-lg animate-slideIn">
              <div className="text-custom-green-yellow-200 text-xl">
                TOP 5 PURSUIT RECORDS
              </div>
              <div className="text-custom-green-yellow-400 mt-4">No pursuit data available</div>
            </div>
          )}

          {activeMenu === 'rankings' && (
            <div className="bg-gradient-to-b from-custom-green-yellow-900/90 to-black p-6 ml-8 border-l-2 border-custom-green-yellow-400 shadow-lg animate-slideIn">
              <div className="text-custom-green-yellow-200 text-xl">
                BLACKLIST RANKINGS
              </div>
              <div className="text-custom-green-yellow-400 mt-4">Rankings information</div>
            </div>
          )}

          {activeMenu === 'vehicle' && (
            <div className="bg-gradient-to-b from-custom-green-yellow-900/90 to-black p-6 ml-8 border-l-2 border-custom-green-yellow-400 shadow-lg animate-slideIn">
              <div className="text-custom-green-yellow-200 text-xl">
                VEHICLE INFORMATION
              </div>
              <div className="text-custom-green-yellow-400 mt-4">No vehicle data available</div>
            </div>
          )}
        </div>

        <div className="mt-auto">
          <DottedLine />
          <div className="flex gap-4 mt-2">
            <button 
              onClick={() => {
                setAnimationClass('animate-fadeOut');
              }}
              className="border-2 border-custom-green-yellow-400 bg-custom-green-yellow-900/30 text-custom-green-yellow-400 px-6 py-2 text-lg hover:bg-custom-green-yellow-800/50 transition-colors"
            >
              <span className="mr-2">Esc</span> Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}