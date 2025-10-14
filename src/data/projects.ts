import { ProjectStage } from "@/types/project";

export const projects = [
  {
    id: "proj-101",
    tenantId: "sunset-pools",
    name: "Sanchez Family Retreat",
    address: "842 W Palm Canyon Dr, Phoenix, AZ",
    contractValue: 98500,
    stage: "Build" as ProjectStage,
    stageProgress: 0.62,
    nextMilestone: "Shotcrete scheduled for Apr 12",
    manager: "Morgan Lee",
    homeowner: {
      name: "Miguel & Ana Sanchez",
      email: "miguel@example.com",
      phone: "+1-602-555-9090"
    }
  },
  {
    id: "proj-202",
    tenantId: "sunset-pools",
    name: "Lee Modern Oasis",
    address: "56 N 4th St, Scottsdale, AZ",
    contractValue: 121400,
    stage: "Design" as ProjectStage,
    stageProgress: 0.28,
    nextMilestone: "HOA review feedback due Apr 9",
    manager: "Sydney Roy",
    homeowner: {
      name: "Dylan & Parker Lee",
      email: "dylan@example.com",
      phone: "+1-480-555-0101"
    }
  },
  {
    id: "proj-303",
    tenantId: "bluewave",
    name: "Nguyen Resort Pool",
    address: "2440 Lago Vista, Newport Beach, CA",
    contractValue: 212000,
    stage: "Permit" as ProjectStage,
    stageProgress: 0.47,
    nextMilestone: "City review meeting Apr 18",
    manager: "Jordan Blake",
    homeowner: {
      name: "Kim Nguyen",
      email: "kim@example.com",
      phone: "+1-949-555-3333"
    }
  }
];
