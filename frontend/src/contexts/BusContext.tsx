import React, { createContext, useContext, useState, useEffect } from "react";
import { Bus, Route } from "../types";

interface BusContextType {
  buses: Bus[];
  routes: Route[];
  totalTickets: number;
  addTicket: () => void;
  updateBusLocation: (busId: string, location: { lat: number; lng: number }) => void;
  updateCrowdLevel: (busId: string, level: "low" | "medium" | "high") => void;
  getBusByRoute: (routeNumber: string) => Bus[];
}

const BusContext = createContext<BusContextType | undefined>(undefined);

export const useBus = () => {
  const context = useContext(BusContext);
  if (context === undefined) {
    throw new Error("useBus must be used within a BusProvider");
  }
  return context;
};

// Mock data for demonstration
const mockRoutes: Route[] = [
  {
    id: "1",
    routeNumber: "101",
    routeName: "City Center - Airport",
    stops: [
      { id: "1", name: "City Center", location: { lat: 12.9716, lng: 77.5946 }, order: 1 },
      { id: "2", name: "Railway Station", location: { lat: 12.976, lng: 77.6033 }, order: 2 },
      { id: "3", name: "Bus Stand", location: { lat: 12.98, lng: 77.61 }, order: 3 },
      { id: "4", name: "Airport", location: { lat: 13.1986, lng: 77.7066 }, order: 4 },
    ],
    isActive: true,
  },
  {
    id: "2",
    routeNumber: "102",
    routeName: "Market - University",
    stops: [
      { id: "5", name: "Main Market", location: { lat: 12.95, lng: 77.58 }, order: 1 },
      { id: "6", name: "Hospital", location: { lat: 12.955, lng: 77.59 }, order: 2 },
      { id: "7", name: "College", location: { lat: 12.96, lng: 77.6 }, order: 3 },
      { id: "8", name: "University", location: { lat: 12.97, lng: 77.62 }, order: 4 },
    ],
    isActive: true,
  },
];

const mockBuses: Bus[] = [
  {
    id: "1",
    routeNumber: "101",
    currentStop: "City Center",
    nextStop: "Railway Station",
    currentLocation: { lat: 12.9716, lng: 77.5946 },
    crowdLevel: "medium",
    conductorId: "c1",
    passengerCount: 25,
    maxCapacity: 50,
    estimatedArrival: "5 mins",
    isActive: true,
  },
  {
    id: "2",
    routeNumber: "101",
    currentStop: "Bus Stand",
    nextStop: "Airport",
    currentLocation: { lat: 12.98, lng: 77.61 },
    crowdLevel: "low",
    conductorId: "c2",
    passengerCount: 12,
    maxCapacity: 50,
    estimatedArrival: "15 mins",
    isActive: true,
  },
  {
    id: "3",
    routeNumber: "102",
    currentStop: "Hospital",
    nextStop: "College",
    currentLocation: { lat: 12.955, lng: 77.59 },
    crowdLevel: "high",
    conductorId: "c3",
    passengerCount: 45,
    maxCapacity: 50,
    estimatedArrival: "8 mins",
    isActive: true,
  },
];

export const BusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [buses, setBuses] = useState<Bus[]>(mockBuses);
  const [routes] = useState<Route[]>(mockRoutes);
  const [totalTickets, setTotalTickets] = useState(0);

  // Simulate real-time updates (bus movement)
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses((prev) =>
        prev.map((bus) => ({
          ...bus,
          currentLocation: {
            lat: bus.currentLocation.lat + (Math.random() - 0.5) * 0.001,
            lng: bus.currentLocation.lng + (Math.random() - 0.5) * 0.001,
          },
        }))
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const addTicket = () => setTotalTickets((prev) => prev + 1);

  const updateBusLocation = (busId: string, location: { lat: number; lng: number }) => {
    setBuses((prev) =>
      prev.map((bus) => (bus.id === busId ? { ...bus, currentLocation: location } : bus))
    );
  };

  const updateCrowdLevel = (busId: string, level: "low" | "medium" | "high") => {
    setBuses((prev) =>
      prev.map((bus) => (bus.id === busId ? { ...bus, crowdLevel: level } : bus))
    );
  };

  const getBusByRoute = (routeNumber: string) => {
    return buses.filter((bus) => bus.routeNumber === routeNumber);
  };

  return (
    <BusContext.Provider
      value={{
        buses,
        routes,
        totalTickets,
        addTicket,
        updateBusLocation,
        updateCrowdLevel,
        getBusByRoute,
      }}
    >
      {children}
    </BusContext.Provider>
  );
};
