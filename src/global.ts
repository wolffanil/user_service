import { RoleUser } from "./generated/prisma/enums";

export interface UserPayload {
  id: string;
  role: RoleUser;
}
