import axios from "axios";
import type { ApiValidationErrors } from "./api.types";

export class ApiError extends Error {
  readonly status: number | undefined;
  readonly errors: ApiValidationErrors | undefined;

  constructor(message: string, status?: number, errors?: ApiValidationErrors) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.errors = errors;

    Object.setPrototypeOf(this, new.target.prototype);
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
