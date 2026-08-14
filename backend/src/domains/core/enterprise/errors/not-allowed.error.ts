import { DomainError } from "../entities/domain-error";

export class NotAllowedError extends DomainError {
  constructor() {
    super("Not allowed")
  }
}