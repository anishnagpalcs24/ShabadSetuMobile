export const getOnlineErrorMessage = (
  error,
  fallbackMessage = 'Unable to load online content. Please try again.'
) => {
  const message = String(error?.message || '').toLowerCase();
  const isTimeout =
    error?.name === 'AbortError' ||
    /\b(timeout|timed out|request timed out)\b/.test(message);

  if (isTimeout) {
    return 'Request timed out. Please try again.';
  }

  const isConnectionError =
    /network request failed|network error|failed to fetch|no internet|offline|connection (lost|failed|refused)/.test(
      message,
    ) || (error instanceof TypeError && /network|fetch|connection/.test(message));

  if (isConnectionError) {
    return 'No internet connection.';
  }

  return error?.message || fallbackMessage;
};

export default getOnlineErrorMessage;
