import axios from "axios";
import type { ApiValidationErrors } from "./api.types";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly errors?: ApiValidationErrors,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function getApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const response = error.response;

    return new ApiError(
      response?.data?.message ??
        (response
          ? "Something went wrong."
          : "Unable to connect to the server."),
      response?.status,
      response?.data?.errors,
    );
  }

  return new ApiError(
    error instanceof Error ? error.message : "An unexpected error occurred.",
  );
}
