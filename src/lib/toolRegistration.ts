type Registration = { name: string; company: string; email: string; tool_id: string };
type Save = (row: Registration & { id: string }) => PromiseLike<{
  error: { code: string; message: string } | null;
}>;

// One instance per dialog. Keep the ID if the server committed an insert but
// the response was lost. A new form or changed details are a new request.
export function createToolRegistration() {
  let previous: (Registration & { id: string }) | undefined;
  return async (row: Registration, save: Save) => {
    const retry = previous && previous.tool_id === row.tool_id &&
      previous.name === row.name && previous.company === row.company && previous.email === row.email;
    const id = retry ? previous!.id : crypto.randomUUID();
    previous = { ...row, id };
    const { error } = await save(previous);
    if (!error) return;
    if (retry && error.code === "23505" && error.message.includes("tool_customers_pkey")) return;
    throw error;
  };
}
