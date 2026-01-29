export const handler = async (event) => {
  return {
    caseId: event.caseId,
    status: "ESCALATED",
    escalatedTo: "Tier-2 Support",
    message: "Case escalated to higher support tier"
  };
};
