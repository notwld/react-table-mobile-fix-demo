export type User = {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Invited" | "Suspended";
  lastActive: string;
};

// Synthetic data. Every person here is invented, and example.com is a
// reserved domain that can never belong to a real user.
export const users: User[] = [
  { id: 1, name: "Sara Khan", email: "sara.khan@example.com", role: "Admin", status: "Active", lastActive: "2 hours ago" },
  { id: 2, name: "Daniel Reyes", email: "daniel.reyes@example.com", role: "Editor", status: "Active", lastActive: "Yesterday" },
  { id: 3, name: "Mina Okafor", email: "mina.okafor@example.com", role: "Viewer", status: "Invited", lastActive: "Never" },
  { id: 4, name: "Tom Becker", email: "tom.becker@example.com", role: "Editor", status: "Suspended", lastActive: "3 weeks ago" },
  { id: 5, name: "Aisha Malik", email: "aisha.malik@example.com", role: "Admin", status: "Active", lastActive: "5 minutes ago" },
  { id: 6, name: "Lucas Moreau", email: "lucas.moreau@example.com", role: "Viewer", status: "Active", lastActive: "4 days ago" },
  { id: 7, name: "Hana Suzuki", email: "hana.suzuki@example.com", role: "Editor", status: "Invited", lastActive: "Never" },
  { id: 8, name: "Peter Novak", email: "peter.novak@example.com", role: "Viewer", status: "Active", lastActive: "Last week" },
];
