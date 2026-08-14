import { Member } from "../../../enterprise/entities/member"

export interface IFetchMembersRequest {
  page: number
}

export interface IFetchMembersResponse {
  data: Member[]
}