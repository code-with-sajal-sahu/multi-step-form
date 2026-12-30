import axios from "axios";

interface RetryOptions {
  retries?: number;
  delay?: number;
}

export const retryApiRequest = async <T>(
  request: () => Promise<T>,
  options: RetryOptions = {},
): Promise<T> => {
  const { retries = 2, delay = 1000 } = options;

  let attempt = 0;

  while (true) {
    try {
      return await request();
    } catch (error) {
      const shouldRetry =
        axios.isAxiosError(error) &&
        (!error.response || error.response.status >= 500);

      if (!shouldRetry || attempt >= retries) {
        throw error;
      }

      await new Promise((resolve) => setTimeout(resolve, delay * 2 ** attempt));

      attempt++;
    }
  }
};
