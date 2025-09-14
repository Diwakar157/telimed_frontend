// src/mockApi.ts

export type User = { username: string; password: string };
export type Lab = { id: number; name: string; location: string; address: string; rating?: number };
export type Test = { id: number; name: string; price: number };
export type Appointment = { id: number; labId: number; testId: number; date: string };

let users: User[] = [{ username: "test", password: "1234" }];

let labs: Lab[] = [
  { id: 1, name: "Apollo Diagnostics", location: "Chennai", address: "T Nagar, Chennai", rating: 4.5 },
  { id: 2, name: "SRL Labs", location: "Bangalore", address: "MG Road, Bangalore", rating: 4.2 },
  { id: 3, name: "Dr Lal PathLabs", location: "Hyderabad", address: "Banjara Hills, Hyderabad", rating: 4.0 },
];

let tests: Test[] = [
  { id: 1, name: "Blood Test", price: 500 },
  { id: 2, name: "X-Ray", price: 800 },
  { id: 3, name: "MRI Scan", price: 5000 },
];

let appointments: Appointment[] = [];

export const mockApi = {
  async login(username: string, password: string) {
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) throw new Error("Invalid credentials");
    return { token: "fake-jwt-token", username };
  },

  async register(username: string, password: string) {
    const exists = users.find(u => u.username === username);
    if (exists) throw new Error("User already exists");
    users.push({ username, password });
    return { success: true };
  },

  async getLabs() {
    return labs;
  },

  async getLab(id: number) {
    const lab = labs.find(l => l.id === id);
    if (!lab) throw new Error("Lab not found");
    return lab;
  },

  async getTests() {
    // For now, return same tests for all labs
    return tests;
  },

  async bookAppointment(labId: number, testId: number, date: string) {
    const appointment = {
      id: appointments.length + 1,
      labId,
      testId,
      date,
    };
    appointments.push(appointment);
    return appointment;
  },

  async getAppointments() {
    return appointments;
  },
};
