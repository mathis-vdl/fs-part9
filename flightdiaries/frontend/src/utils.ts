import axios from "axios";

interface BackendIssue {
  message: string;
  path: unknown[];
}

const isBackendIssue = (value: unknown): value is BackendIssue =>
  typeof value === "object" &&
  value !== null &&
  "message" in value &&
  typeof value.message === "string" &&
  "path" in value &&
  Array.isArray(value.path);

export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;

    if (
      data &&
      typeof data === "object" &&
      "error" in data &&
      Array.isArray(data.error)
    ) {
      const issues = data.error.filter(isBackendIssue);
      if (issues.length > 0) {
        return issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join(", ");
      }
    }

    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown error";
};
