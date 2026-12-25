
import {
  Client,
  Account,
  TablesDB,
  ID,
  Permission,
  Role
} from "node-appwrite";

export default async ({ req, res, log, error }) => {
  try {
    if (req.method !== "POST") {
      return res.json({ error: "Method not allowed" }, 405);
    }

    const jwt = req.headers["x-appwrite-user-jwt"];
    const apiKey = req.headers["x-appwrite-key"];

    if (!jwt || !apiKey) {
      return res.json({
        error: "برای ثبت آگهی ابتدا وارد حساب شوید."
      }, 401);
    }

    const input = req.bodyJson || {};

    const title = String(input.title || "").trim();
    const description = String(input.description || "").trim();
    const price = Number(input.price);

    if (title.length < 3 || title.length > 100) {
      return res.json({ error: "عنوان آگهی باید بین ۳ تا ۱۰۰ حرف باشد." }, 400);
    }

    if (description.length > 2000) {
      return res.json({ error: "توضیحات بیش از حد طولانی است." }, 400);
    }

    if (!Number.isSafeInteger(price) || price < 0) {
      return res.json({ error: "قیمت معتبر نیست." }, 400);
    }

    const endpoint = "https://nyc.cloud.appwrite.io/v1";
    const projectId = process.env.APPWRITE_FUNCTION_PROJECT_ID;

    // بررسی هویت کاربر با نشست خودش
    const userClient = new Client()
      .setEndpoint(endpoint)
      .setProject(projectId)
      .setJWT(jwt);

    const account = new Account(userClient);
    const user = await account.get();

    // ایجاد آگهی با دسترسی سروری
    const serverClient = new Client()
      .setEndpoint(endpoint)
      .setProject(projectId)
      .setKey(apiKey);

    const tablesDB = new TablesDB(serverClient);

    const listing = await tablesDB.createRow({
      databaseId: "selltek",
      tableId: "listings",
      rowId: ID.unique(),
      data: {
        title,
        description,
        price,
        ownerId: user.$id,
        status: "pending"
      },
      permissions: [
        Permission.read(Role.user(user.$id))
      ]
    });

    log("Listing created: " + listing.$id);

    return res.json({
      success: true,
      message: "آگهی برای بررسی مدیر ارسال شد.",
      listingId: listing.$id,
      status: "pending"
    }, 201);

  } catch (err) {
    error("Create listing failed: " + err.message);

    return res.json({
      error: "ثبت آگهی انجام نشد. لطفاً دوباره تلاش کنید."
    }, 500);
  }
};
