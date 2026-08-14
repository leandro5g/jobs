import { Entity } from "@/domains/core/enterprise/entities/entity"
import { UniqueEntityId } from "@/domains/core/enterprise/value-objects/unique-entity-id"

export interface IMemberProps {
  name: string
  email: string
  password: string
}

export class Member extends Entity<IMemberProps> {
  get name() {
    return this.props.name
  }

  set name(name: string) {
    this.props.name = name
  }

  get email() {
    return this.props.email
  }

  set email(email: string) {
    this.props.email = email
  }

  get password() {
    return this.props.password
  }

  set password(password: string) {
    this.props.password = password
  }

  static create(props: IMemberProps, id?: UniqueEntityId ) {
    const member = new Member({
      ...props
    }, id)

    return member
  }
}