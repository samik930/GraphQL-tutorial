import { ApolloServer, gql } from "apollo-server";

const users = [
    {
    id: "1",
    name: "Samik",
    email: "samik@gmail.com",
  },
  {
    id: "2",
    name: "Rahul",
    email: "rahul@gmail.com",
  },
]

//Schema
const typeDefs = gql`
    type User {
        id : ID!
        name : String!
        email : String!
    }

    type Query {
        users : [User]
        user(id: ID!) : User
    }

    type Mutation {
        createUser(
            name: String!
            email: String!
        ): User

        updateUser(
            id: ID!
            name: String!
            email: String!
        ) : User

        deleteUser(
            id: ID!
        ) : User
    }
`
//fetch and execute
const resolvers = {
    Query : {
        users: () => users,
        user : (_,{id}) => {
            return users.find((u) => u.id === id)
        }
    },

    Mutation: {
        updateUser:(_,{id,name,email}) => {
            const user = users.find((u)=> u.id === id);
            if(!user) return null;
            if(name) user.name = name; 
            if(email) user.email =  email;
            //user.id = id;
            return user;
        },

        createUser:(_,{name,email}) => {
            const newUser = {
                id : users.length+1,
                name,
                email,
            }

            users.push(newUser);

            return newUser;
        },

        deleteUser:(_,{id}) => {
            const index = users.findIndex((u)=> u.id === id);
            if(index === -1) return null
            const deletedUser = users[index];
            users.splice(index,1);
            return deletedUser;
        }
    }
}

const server = new ApolloServer({
    typeDefs,
    resolvers,
})

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`Server running at ${url}`);
});