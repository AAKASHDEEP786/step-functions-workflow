export const handler = async (event) => {
  return {
    caseId: event.caseId,
    status: "ASSIGNED",
    assignedTo: "SupportAgent-1",
    message: "Case assigned to support agent"
  };
};
