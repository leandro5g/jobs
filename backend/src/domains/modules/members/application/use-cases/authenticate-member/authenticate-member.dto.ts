import { Member } from "../../../enterprise/entities/member";

export interface AuthenticateMemberRequest {
  email: string;
  password: string;
}

export interface AuthenticateMemberResponse {
  member: Member;
  token: string
}