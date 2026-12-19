// Fixed, friendly messages. Error codes travel in the address; the text never does.
export const authMessages: Record<string, string> = {
  invalid: "That email and password did not match. Please try again.",
  missing: "Please enter your email and password.",
  weak: "Please choose a password with at least 8 characters.",
  rate: "Too many attempts. Please wait a few minutes and try again.",
  failed: "We could not complete that. Please try again in a moment.",
  config: "Sign-in is not set up on this server yet.",
  callback: "That confirmation link did not work. It may have expired, or it was opened in a different browser. Try signing in; if that fails, create the account again.",
};
