
export interface FormData {
  name: string;
  email: string;
  company: string;
  description: string;
  challenge: string;
  context: string;
  decisionMaker: string;
  countryCode: string;
  phone: string;
}

export interface BookingData {
  date: string;
  time: string;
  timezone: string;
  client: { name: string; email: string; company: string; };
  guests: string[];
}

export type CurrentStep = 'datetime' | 'auth' | 'form' | 'success';
