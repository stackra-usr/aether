import { Enum } from "../bases/enum.base";

export const Risk = Enum.of({
  L0: "L0",
  L1: "L1",
  L2: "L2",
  L3: "L3",
  L4: "L4",
});

export type Risk = (typeof Risk.values)[number];
