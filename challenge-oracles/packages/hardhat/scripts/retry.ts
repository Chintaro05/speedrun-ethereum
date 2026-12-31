/**
 * Public RPCs balance requests over several nodes, and some lag a few seconds behind. Reading a contract
 * right after deploying it can therefore fail, so try again before giving up.
 */
export async function retry<T>(action: () => Promise<T>, attempts = 10, delayMs = 3000): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await action();
    } catch (error) {
      if (attempt >= attempts) throw error;
      console.log(`RPC node not in sync yet, retrying (${attempt}/${attempts - 1})...`);
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }
}
