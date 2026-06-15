import type { ServiceResponse } from "../types";

export const resilientFetch = async (
  shouldFail: boolean
): Promise<ServiceResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (shouldFail) {
    throw new Error("Service unavailable");
  }

  return {
    success: true,
    message: "Request completed successfully",
  };
};