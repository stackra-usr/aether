import { Enum } from "../bases/enum.base";

export const HealthStatus = Enum.of({
  Up: "up",
  Down: "down",
  Degraded: "degraded",
});

export type HealthStatus = (typeof HealthStatus.values)[number];
