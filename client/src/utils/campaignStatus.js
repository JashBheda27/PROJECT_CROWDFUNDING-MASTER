export const getEffectiveCampaignStatus = (campaign) => {
  if (!campaign) return 0;

  const contractStatus = Number(campaign.status ?? 0);

  const target = BigInt(campaign.target || 0);
  const raised = BigInt(campaign.amountCollected || 0);

  const deadline = Number(campaign.deadline || 0);
  const now = Math.floor(Date.now() / 1000);

  // Respect explicitly stored contract statuses
  if (contractStatus === 1) return 1; // Successful
  if (contractStatus === 2) return 2; // Closed
  if (contractStatus === 3) return 3; // Ended

  // Goal reached
  if (target > 0n && raised >= target) {
    return 1;
  }

  // Deadline passed
  if (deadline > 0 && now >= deadline) {
    return 3;
  }

  return 0; // Active
};

export const getCampaignStatusLabel = (status) => {
  const labels = {
    0: "Active",
    1: "Successful",
    2: "Closed",
    3: "Ended",
  };

  return labels[status] || "Unknown";
};