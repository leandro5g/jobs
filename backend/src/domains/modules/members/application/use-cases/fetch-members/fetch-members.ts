import { MembersRepository } from "../../../enterprise/repositories/membersRepository";
import { IFetchMembersRequest } from "./fetch-members.dto";

export class FetchMembersUseCase {
  constructor(
    private membersRepository: MembersRepository
  ) {}

  public async execute({ page }: IFetchMembersRequest) {
    const members = await this.membersRepository.findMany({ page })

    return members
  }
}