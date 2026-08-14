import { faker } from '@faker-js/faker';

export const fakeMember = {
  name: faker.person.firstName(),
  password: faker.internet.password(),
  email: faker.internet.email()
}