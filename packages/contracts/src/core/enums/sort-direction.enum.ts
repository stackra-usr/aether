import { Enum } from "../bases/enum.base";

export const SortDirection = Enum.of({
  Asc: "asc",
  Desc: "desc",
});

export type SortDirection = (typeof SortDirection.values)[number];
