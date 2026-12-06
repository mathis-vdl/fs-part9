import axios from "axios";

export const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`,
  );
};

export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;

    if (
      data &&
      typeof data === "object" &&
      "error" in data &&
      Array.isArray(data.error)
    ) {
      const messages = data.error.map((issue: unknown) => {
        if (
          issue &&
          typeof issue === "object" &&
          "message" in issue &&
          typeof issue.message === "string" &&
          "path" in issue &&
          Array.isArray(issue.path)
        ) {
          return `${issue.path.join(".")}: ${issue.message}`;
        }
        return "invalid value";
      });
      return messages.join(", ");
    }

    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown error";
};
