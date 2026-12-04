// The numbers home-assistant-js-websocket rejects with when the connection
// itself fails, for example while it reconnects after a page reload.
const CONNECTION_ERRORS: Record<number, string> = {
  1: "Could not connect to Home Assistant",
  2: "Home Assistant did not accept the login",
  3: "The connection to Home Assistant was lost",
  4: "No Home Assistant address is set",
};

// A readable message for anything thrown or rejected. Home Assistant's
// websocket rejects with plain objects ({ code, message }) or bare numbers,
// not Errors.
export function errorMessage(error: unknown): string {
  if (typeof error === "number") return CONNECTION_ERRORS[error] ?? `Home Assistant error ${error}`;
  if (typeof error === "object" && error !== null && "message" in error) {
    const message = (error as { message: unknown }).message;
    if (typeof message === "string" && message) return message;
  }
  return typeof error === "string" ? error : "Something went wrong";
}
