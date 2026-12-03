import React from 'react';
import { formatEther } from "viem";
import { tagType, thirdweb } from '../assets';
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
  handleClick
}) => {

  const now = Math.floor(Date.now() / 1000);
  const deadlineTime = Number(deadline || 0);
  const isExpired = deadlineTime > 0 && now >= deadlineTime;
  const targetReached =
    BigInt(amountCollected || 0) >= BigInt(target || 0) &&
    BigInt(target || 0) > 0;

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

  const formattedTarget = target ? formatEther(target) : "0";
  const formattedRaised = amountCollected ? formatEther(amountCollected) : "0";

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

  let status = "Active";
  let statusColor = "bg-green-500";

  if (effectiveStatus === 1) {
    status = "Successful";
    statusColor = "bg-blue-500";
  } else if (effectiveStatus === 2) {
    status = "Closed";
    statusColor = "bg-gray-500";
  } else if (effectiveStatus === 3) {
    status = "Ended";
    statusColor = "bg-red-500";
  }

  return (
    <div
      className="sm:w-[288px] w-full rounded-[15px] 
      bg-white dark:bg-[#1c1c24] 
      border border-gray-200 dark:border-[#2c2f32]
      shadow-md hover:shadow-xl 
      transition-all duration-300 
      hover:scale-[1.02] cursor-pointer"
      onClick={handleClick}
    >

      {/* Image + Status */}
      <div className="relative">
        <img
          src={image}
          alt="fund"
          className="w-full h-[158px] object-cover rounded-t-[15px]"
        />

        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 text-[11px] font-semibold text-white rounded-full ${statusColor}`}>
            {status}
          </span>
        </div>
      </div>

      <div className="flex flex-col p-4">

        {/* Category + Risk + Sentiment */}
        <div className="flex items-center justify-between mb-[18px]">

          {/* LEFT: Category */}
          <div className="flex items-center">
            <img src={tagType} alt="tag" className="w-[17px] h-[17px] object-contain" />
            <p className="ml-[8px] px-2 py-[2px] text-[11px] rounded-full 
      bg-purple-100 text-purple-600 dark:bg-[#2c2f36] dark:text-purple-400 font-medium">
              {category || "General"}
            </p>
          </div>

          {/* RIGHT: Risk + Sentiment */}
          <div className="flex gap-2">

            {/* Risk */}
            <span className={`px-2 py-[2px] text-[10px] rounded-full font-semibold
      ${analysis.risk.color === "red" ? "bg-red-100 text-red-600" :
                analysis.risk.color === "yellow" ? "bg-yellow-100 text-yellow-600" :
                  "bg-green-100 text-green-600"}`}>
              {analysis.risk.level} Risk
            </span>

            {/* Sentiment */}
            <span className={`px-2 py-[2px] text-[10px] rounded-full font-semibold
      ${analysis.sentiment.color === "red" ? "bg-red-100 text-red-600" :
                analysis.sentiment.color === "green" ? "bg-green-100 text-green-600" :
                  "bg-gray-100 text-gray-600"}`}>
              {analysis.sentiment.type}
            </span>
          </div>
        </div>

        {/* Title + Description */}
        <div className="block">
          <h3 className="font-epilogue font-semibold text-[16px] text-black dark:text-white text-left leading-[26px] truncate">
            {title}
          </h3>

          <p className="mt-[5px] font-epilogue font-normal text-gray-500 dark:text-[#808191] text-left leading-[18px] truncate">
            {description}
          </p>
        </div>

        {/* Raised + Days */}
        <div className="flex justify-between flex-wrap mt-[15px] gap-2">

          <div className="flex flex-col">
            <h4 className="font-epilogue font-semibold text-[14px] text-gray-700 dark:text-[#b2b3bd] leading-[22px]">
              {formattedRaised}
            </h4>

            <p className="mt-[3px] font-epilogue font-normal text-[12px] leading-[18px] text-gray-500 dark:text-[#808191] sm:max-w-[120px] truncate">
              Raised of {formattedTarget} ETH
            </p>
          </div>

          <div className="flex flex-col">
            <h4 className="font-epilogue font-semibold text-[14px] text-gray-700 dark:text-[#b2b3bd] leading-[22px]">
              {remainingDays}
            </h4>

            <p className="mt-[3px] font-epilogue font-normal text-[12px] leading-[18px] text-gray-500 dark:text-[#808191] sm:max-w-[120px] truncate">
              Days Left
            </p>
          </div>

        </div>

        {/* Owner */}
        <div className="flex items-center mt-[20px] gap-[12px]">

          <div className="w-[30px] h-[30px] rounded-full flex justify-center items-center bg-gray-200 dark:bg-[#13131a]">
            <img src={thirdweb} alt="user" className="w-1/2 h-1/2 object-contain" />
          </div>

          <p className="flex-1 font-epilogue font-normal text-[12px] text-gray-500 dark:text-[#808191] truncate">
            by <span className="text-gray-700 dark:text-[#b2b3bd]">
              {owner?.slice(0, 6)}...{owner?.slice(-4)}
            </span>
          </p>

        </div>

      </div>
    </div>
  )
}

export default FundCard;