import { Member } from "../../../enterprise/entities/member";

export interface IRegisterMemberRequest {
  name: string;
  email: string;
  password: string
}

export interface IRegisterMemberResponse {
  member: Member
}