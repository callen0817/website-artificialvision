import { expect, test } from "bun:test";
import { createToolRegistration } from "./toolRegistration";

const row = { name: "Example", company: "Test", email: "test@example.invalid", tool_id: "av-shift-revit" };
const duplicate = { code: "23505", message: 'duplicate key violates unique constraint "tool_customers_pkey"' };

test("a failed product write and an unrelated conflict cannot start a download", async () => {
  const save = createToolRegistration();
  const missing = { code: "23503", message: "missing product" };
  await expect(save(row, async () => ({ error: missing }))).rejects.toEqual(missing);
  const other = { code: "23505", message: "another key" };
  await expect(save(row, async () => ({ error: other }))).rejects.toEqual(other);
});

test("retries after a lost response reuse the ID and a new request gets a new ID", async () => {
  const save = createToolRegistration();
  const ids = [];
  await expect(save(row, async r => { ids.push(r.id); throw Error("timeout"); })).rejects.toThrow("timeout");
  await save(row, async r => { ids.push(r.id); return { error: duplicate }; });
  expect(ids[0]).toBe(ids[1]);
  await save({ ...row, email: "different@example.invalid" }, async r => { ids.push(r.id); return { error: null }; });
  expect(ids[2]).not.toBe(ids[0]);
  await createToolRegistration()(row, async r => { ids.push(r.id); return { error: null }; });
  expect(ids[3]).not.toBe(ids[0]);
});

test("a primary-key conflict on the first attempt is never treated as a success", async () => {
  await expect(createToolRegistration()(row, async () => ({ error: duplicate }))).rejects.toEqual(duplicate);
});
