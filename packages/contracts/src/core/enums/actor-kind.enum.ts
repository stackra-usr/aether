import { Enum } from "../bases/enum.base";

export const ActorKind = Enum.of({
  User: "user",
  Service: "service",
  System: "system",
});

export type ActorKind = (typeof ActorKind.values)[number];
