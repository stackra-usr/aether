import { Enum } from "../bases/enum.base";

export const HttpMethod = Enum.of({
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  PATCH: "PATCH",
  DELETE: "DELETE",
});

export type HttpMethod = (typeof HttpMethod.values)[number];
