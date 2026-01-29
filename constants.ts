
import { Region, Slot } from './types';

export const REGIONS = [
  Region.TAIPEI, 
  Region.NEW_TAIPEI, 
  Region.TAOYUAN, 
  Region.HSINCHU_MIAOLI, 
  Region.CENTRAL, 
  Region.YUN_CHIA_NAN, 
  Region.KAOHSIUNG
];

export const INITIAL_SLOTS: Slot[] = [
  { 
    id: 's1', 
    region: Region.TAIPEI, 
    interviewerName: '台北面試官',
    startTime: '2024-06-10T10:00', 
    endTime: '2024-06-10T11:00', 
    isBooked: false 
  },
  { 
    id: 's2', 
    region: Region.CENTRAL, 
    interviewerName: '台中面試官',
    startTime: '2024-06-11T14:00', 
    endTime: '2024-06-11T15:00', 
    isBooked: false 
  }
];
