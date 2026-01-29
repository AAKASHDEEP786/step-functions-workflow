export const handler = async (event) => {
  return {
    caseId: event.caseId,
    status: "CLOSED",
    message: "Support case closed successfully"
  };
};
