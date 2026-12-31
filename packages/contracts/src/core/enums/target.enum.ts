import { Enum } from "../bases/enum.base";

export const Target = Enum.of({
  Web: "web",
  Desktop: "desktop",
  Mobile: "mobile",
});

export type Target = (typeof Target.values)[number];
