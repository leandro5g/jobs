import { MembersRepository } from "@/domains/modules/members/enterprise/repositories/membersRepository";
import { EmailAreadyExistError } from "@/domains/core/enterprise/errors/email-already-exist.error";
import { HashGenerator } from "@/domains/core/application/gateways/cryptography/hash-generator.gateway";
import { Member } from "../../../enterprise/entities/member";

import { IRegisterMemberRequest, IRegisterMemberResponse } from "./register-member.dto";

export class RegisterMemberUseCase {
  constructor(
    private membersRepository: MembersRepository,
    private hashGenerator: HashGenerator
  ) {}

  public async execute({ email, name, password }: IRegisterMemberRequest): Promise<IRegisterMemberResponse> {
    const checkEmailMemberAlreadyExist = await this.membersRepository.findByEmail(email)

    if (checkEmailMemberAlreadyExist) {
      throw new EmailAreadyExistError(email)
    }

    const passwordHash = await this.hashGenerator.hash(password)

    const member = Member.create({
      name,
      email,
      password: passwordHash
    })

    await this.membersRepository.create(member)

    return {
      member
    }
  }
}