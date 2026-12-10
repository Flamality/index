import {
  Client,
  Account,
  Databases,
  Storage,
  Functions,
  Presences,
  Realtime,
  Avatars,
  Tracking,
  Analytics,
} from "appwrite";
export const client = new Client();

client
  .setEndpoint(
    import.meta.env.VITE_API_URL || "https://nyc.cloud.appwrite.io/v1",
  )
  .setProject(import.meta.env.VITE_APPWRITE_ID || "flamality");
// .setDevKey(import.meta.env.VITE_DEV_KEY || "invalid");

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const functions = new Functions(client);
export const avatar = new Avatars(client);
export const presences = new Presences(client);
export const realtime = new Realtime(client);
export const tracking = new Tracking(
  new Analytics(client),
  "6b104e140000932a6a6e",
);

tracking.start();
tracking.enableAutoDownloadTracking();

export const randomID = () => {
  var random = Math.floor(1e9 + Math.random() * 9e9);
  return random.toString();
};

export const registerUser = async (email, password, username) => {
  try {
    const user = await account.create(randomID(), email, password, username);
    await account.createEmailPasswordSession(email, password);
    await account.createVerification(
      "https://flamality.com/account/verify-email",
    );
    await databases.createDocument("main", "users", user.$id, {
      username: username,
      email: email,
      UID: user.$id,
    });
    window.location.reload();
  } catch (error) {
    throw new Error(`Failed to register user: ${error.message}`);
  }
};

export const execute = async (func, path, arg) => {
  try {
    const res = await functions.createExecution({
      functionId: func,
      body: JSON.stringify(arg),
      async: false,
      xpath: path,
    });
    const body = JSON.parse(res.responseBody);
    return body;
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: error.message,
      functionId: func,
      xpath: path,
      body: JSON.stringify(arg),
    };
  }
};
