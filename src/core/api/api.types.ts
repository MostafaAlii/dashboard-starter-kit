export interface ApiResponse<T = unknown> {
  status: boolean;
  message: string;
  data: T | null;
}

export interface PaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
}

export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface PaginatedApiResponse<T> extends ApiResponse<T[]> {
  meta: PaginationMeta;
  links: PaginationLinks;
}

export interface ApiValidationErrors {
  [field: string]: string[];
}

export interface ApiErrorPayload {
  status?: boolean;
  message: string;
  errors?: ApiValidationErrors | null;
}
