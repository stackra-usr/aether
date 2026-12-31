import type { ActorKind } from "../enums/actor-kind.enum";

export interface Actor {
  id: string;
  kind: ActorKind;
  name: string;
}
