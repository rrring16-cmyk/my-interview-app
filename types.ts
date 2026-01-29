
export enum Role {
  HR = 'HR',
  INTERVIEWER = 'INTERVIEWER',
  CANDIDATE = 'CANDIDATE'
}

export enum Region {
  TAIPEI = '台北',
  NEW_TAIPEI = '新北',
  TAOYUAN = '桃園',
  HSINCHU_MIAOLI = '竹苗',
  CENTRAL = '中彰投',
  YUN_CHIA_NAN = '雲嘉南',
  KAOHSIUNG = '高雄'
}

export enum InterviewType {
  IN_PERSON = '現場面試 (電聯預約)',
  VIDEO = '視訊面試 (時段預約)'
}

export interface Slot {
  id: string;
  region: Region;
  interviewerName: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

export interface Booking {
  id: string;
  slotId?: string; // 加入 slotId 關聯
  type: InterviewType;
  region: Region;
  candidateName: string;
  candidatePhone: string;
  candidateEmail: string;
  preferredTime: string;
  status: 'PENDING' | 'CONFIRMED';
  createdAt: string;
}
