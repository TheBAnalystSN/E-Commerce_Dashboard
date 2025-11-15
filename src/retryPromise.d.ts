export function retryPromise<T>(
  fn: () => Promise<T>,
  attempts: number,
  delay: number
): Promise<T> {
  return fn().catch((error) => {
    if (attempts <= 1) {
      return Promise.reject(error);
    }

    return new Promise((resolve) => setTimeout(resolve, delay)).then(() =>
      retryPromise(fn, attempts - 1, delay)
    );
  });
}
