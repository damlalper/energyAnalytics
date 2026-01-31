import { message } from 'antd';

export interface APIError {
  message: string;
  status?: number;
  code?: string;
  details?: any;
}

export class AppError extends Error {
  status: number;
  code: string;
  details?: any;

  constructor(message: string, status: number = 500, code: string = 'UNKNOWN_ERROR', details?: any) {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function handleAPIError(error: any): APIError {
  console.error('API Error:', error);

  if (error instanceof AppError) {
    return {
      message: error.message,
      status: error.status,
      code: error.code,
      details: error.details,
    };
  }

  if (error.response) {
    // Server responded with error status
    const status = error.response.status;
    const data = error.response.data;

    let message = 'An error occurred';

    switch (status) {
      case 400:
        message = data?.message || 'Bad request';
        break;
      case 401:
        message = 'Unauthorized. Please log in.';
        break;
      case 403:
        message = 'Forbidden. You don\'t have permission.';
        break;
      case 404:
        message = 'Resource not found';
        break;
      case 500:
        message = 'Internal server error';
        break;
      case 503:
        message = 'Service unavailable';
        break;
      default:
        message = data?.message || `Error ${status}`;
    }

    return {
      message,
      status,
      code: data?.code || `HTTP_${status}`,
      details: data,
    };
  }

  if (error.request) {
    // Request was made but no response
    return {
      message: 'Network error. Please check your connection.',
      status: 0,
      code: 'NETWORK_ERROR',
    };
  }

  // Something else happened
  return {
    message: error.message || 'An unexpected error occurred',
    status: 500,
    code: 'UNKNOWN_ERROR',
  };
}

export function showErrorMessage(error: any, customMessage?: string) {
  const apiError = handleAPIError(error);
  message.error(customMessage || apiError.message);
}

export function showSuccessMessage(text: string) {
  message.success(text);
}

export function showWarningMessage(text: string) {
  message.warning(text);
}

export function showInfoMessage(text: string) {
  message.info(text);
}

// Retry logic for failed requests
export async function retryRequest<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) {
      throw error;
    }

    await new Promise((resolve) => setTimeout(resolve, delay));
    return retryRequest(fn, retries - 1, delay * 2); // Exponential backoff
  }
}
