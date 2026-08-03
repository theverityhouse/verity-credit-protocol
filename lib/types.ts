export type Certainty = "Known" | "Estimated" | "Unknown";
export type Account = { id: string; name: string; kind: "Revolving" | "Installment" | "Mark" | "Inquiry"; balance: string; creditLimit?: string; age: string; certainty: Certainty };
export type ProtocolState = {
  version: 1; accessGranted: boolean; currentExperienceId: string; completedExperienceIds: string[]; updatedAt: string;
  outputs: Record<string, Record<string, unknown>>;
};
export const initialState: ProtocolState = { version: 1, accessGranted: false, currentExperienceId: "opening", completedExperienceIds: [], outputs: {}, updatedAt: new Date(0).toISOString() };
