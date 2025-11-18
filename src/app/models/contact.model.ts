export interface Contact {
  id: number;
  type: string; // email, phone, linkedin, github, etc.
  value: string;
  label: string;
  iconUrl?: string;
}