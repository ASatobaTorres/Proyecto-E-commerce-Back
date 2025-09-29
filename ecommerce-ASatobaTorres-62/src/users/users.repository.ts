// import { Injectable } from '@nestjs/common';
// import { CreateUserDto } from './dto/create-user.dto';
// import { Users } from './entities/user.entity';

// @Injectable()
// export class UserRepository {
//   users = [
//     {
//       id: 1,
//       email: 'user1@example.com',
//       name: 'User One',
//       password: 'password1',
//       address: '123 Main St',
//       phone: '555-1111',
//       country: 'USA',
//       city: 'New York',
//     },
//     {
//       id: 2,
//       email: 'user2@example.com',
//       name: 'User Two',
//       password: 'password2',
//       address: '456 Oak Ave',
//       phone: '555-2222',
//       country: 'USA',
//       city: 'Los Angeles',
//     },
//     {
//       id: 3,
//       email: 'user3@example.com',
//       name: 'User Three',
//       password: 'password3',
//       address: '789 Pine Rd',
//       phone: '555-3333',
//       country: 'Canada',
//       city: 'Toronto',
//     },
//     {
//       id: 4,
//       email: 'user4@example.com',
//       name: 'User Four',
//       password: 'password4',
//       address: '321 Maple St',
//       phone: '555-4444',
//       country: 'Canada',
//       city: 'Vancouver',
//     },
//     {
//       id: 5,
//       email: 'user5@example.com',
//       name: 'User Five',
//       password: 'password5',
//       address: '654 Elm St',
//       phone: '555-5555',
//       country: 'UK',
//       city: 'London',
//     },
//     {
//       id: 6,
//       email: 'user6@example.com',
//       name: 'User Six',
//       password: 'password6',
//       address: '987 Cedar Ave',
//       phone: '555-6666',
//       country: 'UK',
//       city: 'Manchester',
//     },
//     {
//       id: 7,
//       email: 'user7@example.com',
//       name: 'User Seven',
//       password: 'password7',
//       address: '246 Birch Rd',
//       phone: '555-7777',
//       country: 'Australia',
//       city: 'Sydney',
//     },
//     {
//       id: 8,
//       email: 'user8@example.com',
//       name: 'User Eight',
//       password: 'password8',
//       address: '135 Spruce St',
//       phone: '555-8888',
//       country: 'Australia',
//       city: 'Melbourne',
//     },
//     {
//       id: 9,
//       email: 'user9@example.com',
//       name: 'User Nine',
//       password: 'password9',
//       address: '864 Willow Ave',
//       phone: '555-9999',
//       country: 'Germany',
//       city: 'Berlin',
//     },
//     {
//       id: 10,
//       email: 'user10@example.com',
//       name: 'User Ten',
//       password: 'password10',
//       address: '753 Aspen Rd',
//       phone: '555-1010',
//       country: 'France',
//       city: 'Paris',
//     },
//   ];
//   findAll() {
//     return this.users;
//   }
//   findById(id: number) {
//     return this.users.find((ele) => ele.id === id);
//   }
//   save(user: CreateUserDto) {
//     const newUser: Users = {
//       id: this.users[this.users.length - 1].id + 1,
//       ...user,
//     };
//     this.users.push(newUser);

//     return newUser;
//   }
//   delete(id: number) {
//     const deletUser = this.users.filter((ele) => ele.id !== id);
//     this.users = deletUser;

//     return this.users;
//   }
//   update(id: number, user: Partial<Users>) {
//     const index = this.users.findIndex((user) => user.id === id);

//     if (index === -1) {
//       return 'No hay id';
//     }
//     this.users[index] = user as Users;

//     return user;
//   }
// }
