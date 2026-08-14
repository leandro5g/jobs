import { HashCompare } from "@/domains/core/application/gateways/cryptography/hash-compare.gateway";
import { CredentialsNotMatchError } from "@/domains/core/enterprise/errors/credentials-not-match.error";
import { Encrypter } from "@/domains/core/application/gateways/cryptography/encrypter.gateway";
import { MembersRepository } from "../../../enterprise/repositories/membersRepository";

import { AuthenticateMemberRequest, AuthenticateMemberResponse } from "./authenticate-member.dto";

export class AuthenticateMemberUseCase {
  constructor(
    private membersRepository: MembersRepository,
    private hashCompare: HashCompare,
    private encrypter: Encrypter
  ) {}

  public async execute({ email, password }: AuthenticateMemberRequest): Promise<AuthenticateMemberResponse> {
    const checkMemberExist = await this.membersRepository.findByEmail(email)

    if (!checkMemberExist) {
      throw new CredentialsNotMatchError()
    }

    const passwordIsMatch = await this.hashCompare.compare(password, checkMemberExist.password)

    if (!passwordIsMatch) {
      throw new CredentialsNotMatchError()
    }

    const token = await this.encrypter.encrypter({ sub: checkMemberExist.id.toValue() })

    return {
      member: checkMemberExist,
      token
    }
  }
}