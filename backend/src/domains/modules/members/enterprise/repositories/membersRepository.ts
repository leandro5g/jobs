import { PaginationParams } from "@/domains/core/enterprise/constants/pagination-params";
import { Member } from "../entities/member";

export abstract class MembersRepository {
  abstract create(member: Member): Promise<void>
  abstract findByEmail(email: string): Promise<Member | null>
  abstract findMany(params: PaginationParams): Promise<Member[]>
}