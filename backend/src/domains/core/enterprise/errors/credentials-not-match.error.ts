import { DomainError } from "../entities/domain-error";

export class CredentialsNotMatchError extends DomainError {
  constructor() {
    super("Credentials not match")
  }
}