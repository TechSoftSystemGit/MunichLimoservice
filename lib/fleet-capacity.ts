// Typical chauffeur configurations, not confirmed Munich Limo Service inventory limits.
// References: etcchauffeur.com/vehicles/ and imperialride.com/vehicles/luggage
export const fleetCapacity:Record<string,{passengers:number;suitcases:number;handLuggage:number}>={
 'business-class':{passengers:3,suitcases:2,handLuggage:1},
 'first-class':{passengers:3,suitcases:2,handLuggage:1},
 'electric-premium':{passengers:3,suitcases:3,handLuggage:2},
 'business-van':{passengers:6,suitcases:5,handLuggage:4},
 'group-van':{passengers:16,suitcases:10,handLuggage:5},
};
