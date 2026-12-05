import React from "react";
import { formatEther } from "viem";
import { tagType, thirdweb } from "../assets";
import { analyzeCampaign } from "../utils/campaignAnalysis";
import { getEffectiveCampaignStatus } from "../utils/campaignStatus";

const FundCard = ({
  owner,
  title,
  description,
  target,
  deadline,
  amountCollected,
  image,
  category,
  status: statusProp,
  handleClick,
}) => {
  const now = Math.floor(Date.now() / 1000);
  const deadlineTime = Number(deadline || 0);
  const isExpired = deadlineTime > 0 && now >= deadlineTime;
  const safeBigInt = (value) => {
    try {
      return BigInt(value || 0);
    } catch {
      return 0n;
    }
  };
  const targetValue = safeBigInt(target);
  const raisedValue = safeBigInt(amountCollected);
  const targetReached =
    targetValue > 0n && raisedValue >= targetValue;
  const effectiveStatus = getEffectiveCampaignStatus({
    status: statusProp,
    target,
    amountCollected,
    deadline,
  });

  const remainingDays = Math.max(
    0,
    Math.ceil((deadlineTime - now) / 86400)
  );

  const formattedTarget = formatEther(targetValue);
  const formattedRaised = formatEther(raisedValue);
  const progressPercentage =
    targetValue > 0n
      ? Math.min(
          100,
          Number((raisedValue * 10000n) / targetValue) / 100
        )
      : 0;

  const analysis = analyzeCampaign({
    title,
    description,
    target,
    deadline,
    amountCollected,
    image,
    category,
    donators: [],
  });

  const statusConfig = {
    0: {
      label: "Active",
      color: "bg-emerald-500",
      dot: "bg-emerald-300",
    },
    1: {
      label: "Successful",
      color: "bg-blue-500",
      dot: "bg-blue-300",
    },
    2: {
      label: "Closed",
      color: "bg-gray-600",
      dot: "bg-gray-300",
    },
    3: {
      label: "Ended",
      color: "bg-red-500",
      dot: "bg-red-300",
    },
  };

  const currentStatus = statusConfig[effectiveStatus] || statusConfig[0];
  const riskStyles =
    analysis.risk.color === "red"
      ? "bg-red-500/10 text-red-600 dark:text-red-400"
      : analysis.risk.color === "yellow"
      ? "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
      : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";

  const sentimentStyles =
    analysis.sentiment.color === "red"
      ? "bg-red-500/10 text-red-600 dark:text-red-400"
      : analysis.sentiment.color === "green"
      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
      : "bg-gray-500/10 text-gray-600 dark:text-gray-400";

  return (
    <div
      onClick={handleClick}className="group w-full sm:w-[288px] overflow-hidden rounded-2xl cursor-pointer bg-white dark:bg-[#1c1c24] border border-gray-200 dark:border-[#303039] shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-emerald-400/50 transition-all duration-300"
    >
      {/* IMAGE SECTION */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title || "Campaign"}
          onError={(e) => {
            e.currentTarget.src = "/placeholder.png";
          }}
          className="w-full h-[165px] object-cover
          transition-transform duration-500
          group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t
          from-black/50 via-transparent to-transparent"
        />

        {/* CATEGORY */}
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1 rounded-full
            bg-black/50 backdrop-blur-md
            text-white text-xs font-medium">
            {category || "General"}
          </span>
        </div>

        {/* STATUS */}
        <div className="absolute top-3 right-3">
          <span className={`flex items-center gap-1.5
            px-3 py-1.5 rounded-full
            text-[11px] font-semibold text-white
            shadow-lg ${currentStatus.color}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${currentStatus.dot}`} />
            {currentStatus.label}
          </span>
        </div>
      </div>

      {/* CARD CONTENT */}
      <div className="p-4">
        {/* RISK + SENTIMENT */}
        <div className="flex items-center justify-between gap-2 mb-4">

          <div className="flex items-center gap-1.5 min-w-0">
            <img
              src={tagType}
              alt="Category"
              className="w-4 h-4 object-contain"
            />
            <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {category || "General"}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className={`px-2 py-1 rounded-md
              text-[10px] font-semibold ${riskStyles}`}>
              {analysis.risk.level} Risk
            </span>
            <span className={`px-2 py-1 rounded-md
              text-[10px] font-semibold ${sentimentStyles}`}>
              {analysis.sentiment.type}
            </span>
          </div>
        </div>

        {/* TITLE + DESCRIPTION */}
        <div className="min-h-[65px]">
          <h3 className="font-epilogue font-semibold
            text-[16px] leading-6
            text-gray-900 dark:text-white
            truncate group-hover:text-emerald-500
            transition-colors">
            {title}
          </h3>
          <p className="mt-1 text-[12px]
            leading-5 text-gray-500 dark:text-[#92929f]
            line-clamp-2">
            {description}
          </p>
        </div>

        {/* FUNDING INFORMATION */}
        <div className="mt-5">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-medium
              text-gray-500 dark:text-gray-400">
              Funding Progress
            </span>
            <span className="text-xs font-bold
              text-emerald-600 dark:text-emerald-400">
              {progressPercentage.toFixed(1)}%
            </span>
          </div>

          {/* PROGRESS BAR */}
          <div className="w-full h-2 rounded-full
            bg-gray-100 dark:bg-[#303039] overflow-hidden">
            <div
              className="h-full rounded-full
              bg-gradient-to-r from-emerald-500 to-teal-400
              transition-all duration-700"
              style={{
                width: `${progressPercentage}%`,
              }}
            />
          </div>

          {/* RAISED + TARGET */}
          <div className="flex justify-between items-center mt-3">
            <div>
              <h4 className="text-sm font-bold
                text-gray-900 dark:text-white">
                {formattedRaised} ETH
              </h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                Raised
              </p>
            </div>
            <div className="text-right">
              <h4 className="text-sm font-semibold
                text-gray-700 dark:text-gray-300">
                {formattedTarget} ETH
              </h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                Goal
              </p>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-100 dark:border-[#303039] my-4" />
        {/* OWNER + TIME */}
        <div className="flex items-center justify-between gap-2">
          {/* OWNER */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-full
              flex items-center justify-center shrink-0
              bg-gray-100 dark:bg-[#292932]">
              <img
                src={thirdweb}
                alt="Wallet"
                className="w-4 h-4 object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-gray-500 dark:text-gray-400">
                Created by
              </p>
              <p className="text-xs font-semibold
                text-gray-800 dark:text-gray-200 truncate">
                {owner
                  ? `${owner.slice(0, 6)}...${owner.slice(-4)}`
                  : "Unknown"}
              </p>
            </div>
          </div>

          {/* TIME INFORMATION */}
          <div className="text-right shrink-0">
            <p className="text-xs font-semibold
              text-gray-800 dark:text-gray-200">
              {effectiveStatus === 1
                ? "Goal achieved"
                : effectiveStatus === 2
                ? "Closed"
                : effectiveStatus === 3 || isExpired
                ? "Ended"
                : targetReached
                ? "Goal achieved"
                : `${remainingDays} Days`}
            </p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">
              {effectiveStatus === 0 && !isExpired && !targetReached
                ? "Remaining"
                : "Campaign status"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FundCard;