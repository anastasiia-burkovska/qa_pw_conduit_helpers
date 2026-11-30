import { faker } from '@faker-js/faker';

export function generateNewUserData() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName().replaceAll("'", '');

  const user = {
    username: `${firstName}_${lastName}`,
    email: faker.internet.email(),
    password: faker.internet.password(),
  };

  return user;
}
