function sanitizeLogValue(value) {
  if (typeof value !== "string") return value;

  return value
    .replace(/AIza[0-9A-Za-z_-]{20,}/g, "[REDACTED]")
    .replace(/([?&](?:key|api_key)=)[^&\s]+/gi, "$1[REDACTED]")
    .replace(/Bearer\s+[^\s]+/gi, "Bearer [REDACTED]")
    .slice(0, 2000);
}

export function apiErrorResponse(code, message, status) {
  return Response.json(
    {
      success: false,
      error: { code, message },
    },
    { status }
  );
}

export function aiErrorResponse(error, operation) {
  const statusCode = Number(error?.statusCode ?? error?.status ?? error?.cause?.statusCode);
  const errorName = error?.name || "Error";
  const normalizedErrorName = errorName.replace(/^AI_/, "");
  const errorMessage = error?.message || "Unknown AI service error";
  const errorCode = error?.code;
  const cause = error?.cause;
  const causeName = cause?.name || "";
  const causeMessage = cause?.message || "";
  const causeCode = cause?.code || "";
  const errorDetails = `${errorName} ${errorMessage} ${causeName} ${causeMessage} ${errorCode || ""} ${causeCode || ""}`;

  console.error(`${operation} AI request failed`, {
    name: sanitizeLogValue(errorName),
    message: sanitizeLogValue(errorMessage),
    code: sanitizeLogValue(errorCode),
    statusCode: Number.isFinite(statusCode) ? statusCode : undefined,
    isRetryable: error?.isRetryable,
    cause: cause
      ? {
          name: sanitizeLogValue(cause.name || "Error"),
          message: sanitizeLogValue(cause.message || ""),
        }
      : undefined,
    stack: sanitizeLogValue(error?.stack),
  });

  if (
    statusCode === 429 ||
    /rate.?limit|too many requests/i.test(errorDetails)
  ) {
    return apiErrorResponse(
      "AI_RATE_LIMITED",
      "The AI service is currently experiencing high traffic. Please try again shortly.",
      429
    );
  }

  if (
    normalizedErrorName === "AbortError" ||
    normalizedErrorName === "TimeoutError" ||
    statusCode === 408 ||
    statusCode === 504 ||
    /timeout|timed out|deadline exceeded/i.test(errorDetails) ||
    /ETIMEDOUT|UND_ERR_.*TIMEOUT/i.test(`${errorCode || ""} ${causeCode}`)
  ) {
    return apiErrorResponse(
      "AI_TIMEOUT",
      "The request took too long. Please try again.",
      504
    );
  }

  if (
    normalizedErrorName === "LoadAPIKeyError" ||
    statusCode === 401 ||
    statusCode === 403 ||
    /api.?key|unauthorized|authentication failed/i.test(errorDetails)
  ) {
    return apiErrorResponse(
      "AI_SERVICE_UNAVAILABLE",
      "The AI service is temporarily unavailable. Please try again.",
      503
    );
  }

  if (
    [
      "InvalidAIOutputError",
      "InvalidResponseDataError",
      "NoContentGeneratedError",
      "NoObjectGeneratedError",
      "TypeValidationError",
      "ZodError",
    ].includes(normalizedErrorName)
  ) {
    const message =
      operation === "Review"
        ? "We couldn't generate feedback for your document. Please try again."
        : "We couldn't generate an improvement prompt. Please try again.";

    return apiErrorResponse("AI_INVALID_OUTPUT", message, 502);
  }

  if (
    statusCode >= 500 ||
    error?.isRetryable === true ||
    /fetch failed|network|econn|enotfound|socket|connection/i.test(errorDetails)
  ) {
    return apiErrorResponse(
      "AI_SERVICE_UNAVAILABLE",
      "The AI service is temporarily unavailable. Please try again.",
      503
    );
  }

  const message =
    operation === "Review"
      ? "We couldn't generate feedback for your document. Please try again."
      : "We couldn't generate an improvement prompt. Please try again.";

  return apiErrorResponse("AI_REQUEST_FAILED", message, 500);
}
