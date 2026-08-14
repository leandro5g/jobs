import { DomainError } from "../entities/domain-error";

export class EmailAreadyExistError extends DomainError {
  constructor(email: string) {
    super(`this ${email} already exist`)
  }
}