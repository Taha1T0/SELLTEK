
import { Client, Account } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://nyc.cloud.appwrite.io/v1")
  .setProject("6b2c19200039b6531980");

export const account = new Account(client);
export { client };

client.ping()
  .then(() => {
    console.log("SELLTEK connected to Appwrite successfully!");
  })
  .catch((error) => {
    console.error("Appwrite connection failed:", error);
  });
