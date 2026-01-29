export const handler = async (event) => {
  const isResolved = Math.random() > 0.6;

  return {
    caseId: event.caseId,
    status: isResolved ? "RESOLVED" : "ESCALATED",
    resolved: isResolved,
    message: isResolved
      ? "Case resolved successfully"
      : "Case escalated to higher support"
  };
};
