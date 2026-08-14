import { Member } from "@/domains/modules/members/enterprise/entities/member";
import { MembersRepository } from "@/domains/modules/members/enterprise/repositories/membersRepository";

export class InMemoryMembersRepository implements MembersRepository {
  public items: Member[] = []

  public async create(member: Member): Promise<void> {
    this.items.push(member)
  }

  public async findByEmail(email: string): Promise<Member | null> {
    const findMember = this.items.find(member => member.email === email)

    return findMember ?? null
  }
}