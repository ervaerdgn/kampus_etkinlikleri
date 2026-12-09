export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
  image?: string;
  owner: string;
}
export type User = {
  _id: string;
  name: string;
  email: string;
};
export type EventPayload = {
  title: string;
  category: string;
  date: string;      
  time: string;
  location: string;
  capacity: number;
  description: string;
};