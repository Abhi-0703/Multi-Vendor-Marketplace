import { v4 as uuidv4 } from "uuid";

export const generateTrackingNumber = () => {
  return "TRK-" + uuidv4().slice(0, 8).toUpperCase();
};