export const handler = async (event) => {
  return {
    caseId: event?.caseId || "CASE-001",
    status: "OPEN",
    message: "Support case opened"
  };
};
