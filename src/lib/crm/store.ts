import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { MongoClient, type Db } from "mongodb";
import { DEFAULT_MESSAGE, type Customer, type Message } from "./types";

/**
 * Where the CRM is kept: MongoDB when MONGODB_URI is set, otherwise data/crm.json.
 * The file is for local work only. Hosts like Vercel throw local files away, so production needs MongoDB.
 */
export const storageReady = () => Boolean(process.env.MONGODB_URI) || process.env.NODE_ENV !== "production";

// ---------- MongoDB ----------

type CustomerDoc = Omit<Customer, "id"> & { _id: string };
type SettingDoc = Message & { _id: string };

// Kept on globalThis so hot reloads in development reuse the connection.
const shared = globalThis as unknown as { crmDb?: Promise<Db>; crmFileQueue?: Promise<unknown> };

function mongo(): Promise<Db> {
  shared.crmDb ??= (async () => {
    const client = await new MongoClient(process.env.MONGODB_URI!, { serverSelectionTimeoutMS: 8000 }).connect();
    const db = client.db(process.env.MONGODB_DB_NAME || "sailors_trade");
    await db.collection("crm_customers").createIndex({ url: 1 }, { unique: true });
    return db;
  })().catch((e) => {
    shared.crmDb = undefined; // let the next request try again
    throw e;
  });
  return shared.crmDb;
}
const customers = async () => (await mongo()).collection<CustomerDoc>("crm_customers");
const settings = async () => (await mongo()).collection<SettingDoc>("crm_settings");
const fromDoc = ({ _id, ...rest }: CustomerDoc): Customer => ({ id: _id, ...rest });

// ---------- Local file ----------

type FileData = { customers: Customer[]; message: Message | null };
const FILE = path.join(process.cwd(), "data", "crm.json");

async function readData(): Promise<FileData> {
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return { customers: [], message: null };
    throw e;
  }
}
/** Changes run one after another, so two saves cannot overwrite each other. */
function changeData<T>(change: (data: FileData) => T): Promise<T> {
  const run = async () => {
    const data = await readData();
    const result = change(data);
    await mkdir(path.dirname(FILE), { recursive: true });
    await writeFile(`${FILE}.tmp`, JSON.stringify(data, null, 2));
    await rename(`${FILE}.tmp`, FILE);
    return result;
  };
  const next = (shared.crmFileQueue ?? Promise.resolve()).then(run, run);
  shared.crmFileQueue = next;
  return next;
}

// ---------- API ----------

const onMongo = () => {
  if (!storageReady()) throw new Error("MONGODB_URI is not set");
  return Boolean(process.env.MONGODB_URI);
};

/** Newest first. */
export async function listCustomers(): Promise<Customer[]> {
  const all = onMongo() ? (await (await customers()).find().toArray()).map(fromDoc) : (await readData()).customers;
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getCustomer(id: string): Promise<Customer | null> {
  if (!onMongo()) return (await readData()).customers.find((c) => c.id === id) ?? null;
  const doc = await (await customers()).findOne({ _id: id });
  return doc && fromDoc(doc);
}

/** False when a customer with this url is already there. */
export async function addCustomer(customer: Customer): Promise<boolean> {
  if (!onMongo()) {
    return changeData((d) => {
      if (d.customers.some((c) => c.url === customer.url)) return false;
      d.customers.push(customer);
      return true;
    });
  }
  const { id, ...rest } = customer;
  try {
    await (await customers()).insertOne({ _id: id, ...rest });
    return true;
  } catch (e) {
    if ((e as { code?: number }).code === 11000) return false;
    throw e;
  }
}

export async function updateCustomer(id: string, patch: Partial<Omit<Customer, "id" | "url">>): Promise<void> {
  if (onMongo()) {
    await (await customers()).updateOne({ _id: id }, { $set: patch });
    return;
  }
  await changeData((d) => {
    const c = d.customers.find((x) => x.id === id);
    if (c) Object.assign(c, patch);
  });
}

export async function deleteCustomer(id: string): Promise<void> {
  if (onMongo()) {
    await (await customers()).deleteOne({ _id: id });
    return;
  }
  await changeData((d) => {
    d.customers = d.customers.filter((c) => c.id !== id);
  });
}

export async function getGenericMessage(): Promise<Message> {
  if (!onMongo()) return (await readData()).message ?? DEFAULT_MESSAGE;
  const doc = await (await settings()).findOne({ _id: "generic-message" });
  return doc ? { subject: doc.subject, body: doc.body } : DEFAULT_MESSAGE;
}

export async function saveGenericMessage(message: Message): Promise<void> {
  if (onMongo()) {
    await (await settings()).updateOne({ _id: "generic-message" }, { $set: message }, { upsert: true });
    return;
  }
  await changeData((d) => {
    d.message = message;
  });
}
