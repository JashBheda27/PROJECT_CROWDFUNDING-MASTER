import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Search as SearchIcon,
  SlidersHorizontal,
  X,
  FolderSearch,
} from "lucide-react";
import { useStateContext } from "../context";
import { FundCard } from "@/components";
import { getEffectiveCampaignStatus } from "../utils/campaignStatus";

const Search = () => {
  const { query } = useParams();
  const navigate = useNavigate();
  const { getCampaigns } = useStateContext();
  const [campaigns, setCampaigns] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortBy, setSortBy] = useState("latest");
  const [loading, setLoading] = useState(true);
  const searchQuery = decodeURIComponent(query || "").trim();

  // Fetch campaigns
  useEffect(() => {
    let isMounted = true;
    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        const data = await getCampaigns();
        if (isMounted) {
          // Preserve original smart contract indexes.
          const indexedCampaigns = (data || []).map(
            (campaign, index) => ({
              ...campaign,
              originalIndex: index,
            })
          );
          setCampaigns(indexedCampaigns);
        }
      } catch (error) {
        console.error("Failed to fetch campaigns:", error);
        if (isMounted) {
          setCampaigns([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchCampaigns();
    return () => {
      isMounted = false;
    };
  }, [getCampaigns]);

  // Get effective campaign status
  const getStatus = (campaign) => {
    try {
      return Number(
        getEffectiveCampaignStatus({
          status: campaign.status,
          target: campaign.target,
          amountCollected: campaign.amountCollected,
          deadline: campaign.deadline,
        })
      );
    } catch (error) {
      return Number(campaign.status ?? 0);
    }
  };

  // Search campaigns
  const matchingCampaigns = useMemo(() => {
    const search = searchQuery.toLowerCase();
    return campaigns.filter((campaign) => {
      return (
        campaign.title?.toLowerCase().includes(search) ||
        campaign.description?.toLowerCase().includes(search) ||
        campaign.category?.toLowerCase().includes(search)
      );
    });
  }, [campaigns, searchQuery]);

  // Search statistics
  const stats = useMemo(() => {
    return {
      total: matchingCampaigns.length,
      active: matchingCampaigns.filter(
        (campaign) => getStatus(campaign) === 0
      ).length,
      successful: matchingCampaigns.filter(
        (campaign) => getStatus(campaign) === 1
      ).length,
      closed: matchingCampaigns.filter((campaign) =>
        [2, 3].includes(getStatus(campaign))
      ).length,
    };
  }, [matchingCampaigns]);

  // Filter and sort campaigns
  const filteredCampaigns = useMemo(() => {
    let filtered = [...matchingCampaigns];
    if (activeFilter === "Active") {
      filtered = filtered.filter(
        (campaign) => getStatus(campaign) === 0
      );
    } else if (activeFilter === "Successful") {
      filtered = filtered.filter(
        (campaign) => getStatus(campaign) === 1
      );
    } else if (activeFilter === "Closed") {
      filtered = filtered.filter((campaign) =>
        [2, 3].includes(getStatus(campaign))
      );
    }

    const toBigInt = (value) => {
      try {
        return BigInt(value ?? 0);
      } catch {
        return 0n;
      }
    };
    if (sortBy === "latest") {
      filtered.sort(
        (a, b) => b.originalIndex - a.originalIndex
      );
    } else if (sortBy === "oldest") {
      filtered.sort(
        (a, b) => a.originalIndex - b.originalIndex
      );
    } else if (sortBy === "highest") {
      filtered.sort((a, b) => {
        const first = toBigInt(a.amountCollected);
        const second = toBigInt(b.amountCollected);
        return first > second ? -1 : first < second ? 1 : 0;
      });
    } else if (sortBy === "lowest") {
      filtered.sort((a, b) => {
        const first = toBigInt(a.amountCollected);
        const second = toBigInt(b.amountCollected);
        return first < second ? -1 : first > second ? 1 : 0;
      });
    }
    return filtered;
  }, [matchingCampaigns, activeFilter, sortBy]);

  const filters = [
    { label: "All", count: stats.total },
    { label: "Active", count: stats.active },
    { label: "Successful", count: stats.successful },
    { label: "Closed", count: stats.closed },
  ];

  return (
    <div className="min-h-screen px-4 py-6 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Search Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <SearchIcon size={16} />
            <span>Explore campaigns</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Search Results
          </h1>
          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Showing campaigns matching{" "}
            <span className="font-semibold text-[#1dc071]">
              "{searchQuery || "all campaigns"}"
            </span>
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Total Results",
              value: stats.total,
              color: "text-gray-900 dark:text-white",
              dot: "bg-gray-400",
            },
            {
              label: "Active",
              value: stats.active,
              color: "text-green-500",
              dot: "bg-green-400",
            },
            {
              label: "Successful",
              value: stats.successful,
              color: "text-blue-500",
              dot: "bg-blue-400",
            },
            {
              label: "Closed",
              value: stats.closed,
              color: "text-red-500",
              dot: "bg-red-400",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-colors dark:border-[#3a3a43] dark:bg-[#1c1c24]">
              <div className="mb-3 flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${item.dot}`}
                />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.label}
                </p>
              </div>
              <h2 className={`text-2xl font-bold ${item.color}`}>
                {loading ? "—" : item.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Filters and Sorting */}
        <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          {/* Status Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter.label}
                onClick={() => setActiveFilter(filter.label)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  activeFilter === filter.label
                    ? "bg-[#1dc071] text-white shadow-lg shadow-[#1dc071]/20"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-[#1dc071] hover:text-[#1dc071] dark:border-[#3a3a43] dark:bg-[#1c1c24] dark:text-gray-400 dark:hover:text-white"
                }`} >
                {filter.label}
                <span className="ml-2 opacity-80">
                  {loading ? "" : filter.count}
                </span>
              </button>
            ))}
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-3">
            <SlidersHorizontal
              size={18}
              className="text-gray-500 dark:text-gray-400" />
            <label
              htmlFor="sortCampaigns"
              className="text-sm text-gray-500 dark:text-gray-400">
              Sort by
            </label>
            <select
              id="sortCampaigns"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition-colors focus:border-[#1dc071] dark:border-[#3a3a43] dark:bg-[#1c1c24] dark:text-white">
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="highest">Highest Funded</option>
              <option value="lowest">Lowest Funded</option>
            </select>
          </div>
        </div>

        {/* Results Heading */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Campaigns
            {!loading && (
              <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                ({filteredCampaigns.length} found)
              </span>
            )}
          </h2>
          {activeFilter !== "All" && (
            <button
              onClick={() => setActiveFilter("All")}
              className="flex items-center gap-1 text-sm text-[#1dc071] transition hover:text-green-600 dark:hover:text-white">
              <X size={15} />
              Clear filter
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center text-gray-500 dark:text-gray-400">
            Loading campaigns...
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredCampaigns.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-5 py-16 text-center dark:border-[#3a3a43] dark:bg-[#1c1c24]/50">
            <div className="mb-4 rounded-full bg-gray-200 p-5 dark:bg-[#2c2f32]">
              <FolderSearch
                size={35}
                className="text-[#1dc071]"
              />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              No campaigns found
            </h3>
            <p className="max-w-md text-sm text-gray-500 dark:text-gray-400">
              {matchingCampaigns.length === 0
                ? "We couldn't find any campaigns matching your search. Try another keyword."
                : `There are no ${activeFilter.toLowerCase()} campaigns matching this search.`}
            </p>
            <button
              onClick={() => {
                setActiveFilter("All");
                setSortBy("latest");
              }}
              className="mt-5 rounded-lg bg-[#1dc071] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#19a862]">
              Reset Filters
            </button>
          </div>
        )}

        {/* Campaign Cards */}
        {!loading && filteredCampaigns.length > 0 && (
          <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCampaigns.map((campaign) => (
              <FundCard
                key={campaign.originalIndex}
                owner={campaign.owner}
                title={campaign.title}
                description={campaign.description}
                target={campaign.target}
                category={campaign.category}
                status={campaign.status}
                deadline={campaign.deadline}
                amountCollected={campaign.amountCollected}
                image={campaign.image}
                handleClick={() =>
                  navigate(
                    `/campaign-details/${campaign.originalIndex}`,
                    {
                      state: campaign,
                    }
                  )
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;