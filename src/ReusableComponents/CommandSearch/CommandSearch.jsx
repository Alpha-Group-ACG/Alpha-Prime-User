import React, { useState, useEffect, useRef } from "react";
import { Command } from "cmdk";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../Context/ThemeContext";
import "./CommandSearch.scss";

const groupedRoutes = [
  {
    group: "Main",
    items: [
      {
        id: "account-list",
        title: "Account List",
        description: "Manage your trading accounts",
        icon: "📋",
        path: "/",
        type: "Application",
      },
      {
        id: "account-metrics",
        title: "Account Metrics",
        description: "View account performance and statistics",
        icon: "📊",
        path: "/account-metrics/program-objectives",
        type: "Application",
        children: [
          {
            id: "account-metrics-program-objectives",
            title: "Program Objectives",
            description: "View program objectives and targets",
            icon: "🎯",
            path: "/account-metrics/program-objectives",
            type: "Application",
          },
          {
            id: "account-metrics-advanced-insights",
            title: "Advanced Insights",
            description: "Advanced trading analysis and insights",
            icon: "🔍",
            path: "/account-metrics/advanced-insights",
            type: "Application",
          },
          {
            id: "account-metrics-account-info",
            title: "Account Info",
            description: "Account information and details",
            icon: "ℹ️",
            path: "/account-metrics/account-info",
            type: "Application",
          },
          {
            id: "account-metrics-trading-history",
            title: "Trading History",
            description: "View trading history and past trades",
            icon: "📈",
            path: "/account-metrics/trading-history",
            type: "Application",
          },
        ],
      },
      {
        id: "account-analysis",
        title: "Account Analysis",
        description: "Detailed trading analysis and insights",
        icon: "📈",
        path: "/account-analysis/general",
        type: "Application",
        children: [
          {
            id: "account-analysis-general",
            title: "General Statistics",
            description: "General account statistics and overview",
            icon: "📊",
            path: "/account-analysis/general",
            type: "Application",
          },
          {
            id: "account-analysis-analysis",
            title: "Account Analysis",
            description: "Detailed account analysis and breakdown",
            icon: "🔍",
            path: "/account-analysis/analysis",
            type: "Application",
          },
        ],
      },
      {
        id: "journaling",
        title: "Journaling",
        description: "Trading journal and notes",
        icon: "📝",
        path: "/journaling",
        type: "Application",
      },
      {
        id: "payout-request",
        title: "Payout Request",
        description: "Request payouts and withdrawals",
        icon: "💰",
        path: "/payout-request",
        type: "Application",
      },
      {
        id: "account-tracker",
        title: "Account Tracker",
        description: "Track account progress and performance",
        icon: "🎯",
        path: "/account-tracker",
        type: "Application",
      },
      {
        id: "profile",
        title: "Profile",
        description: "User profile and settings",
        icon: "👤",
        path: "/profile/general",
        type: "Application",
        children: [
          {
            id: "profile-general",
            title: "General Information",
            description: "Account settings and personal information",
            icon: "⚙️",
            path: "/profile/general",
            type: "Application",
          },
          {
            id: "profile-verification",
            title: "Verification",
            description: "Account verification and KYC",
            icon: "✅",
            path: "/profile/verification",
            type: "Application",
          },
          {
            id: "profile-achievements",
            title: "Achievements",
            description: "View your trading achievements and badges",
            icon: "🏆",
            path: "/profile/achievements",
            type: "Application",
          },
        ],
      },
    ],
  },
  // {
  //   group: 'Trademate',
  //   items: [
  //     {
  //       id: 'trademate-market-screener',
  //       title: 'Market Screener',
  //       description: 'Screen the market for opportunities',
  //       icon: '🔍',
  //       path: '/trademate/market-screener',
  //       type: 'Command',
  //       children: [
  //         {
  //           id: 'trademate-market-screener-trading-opportunity',
  //           title: 'Trading Opportunity',
  //           description: 'Find trading opportunities',
  //           icon: '💡',
  //           path: '/trademate/market-screener/trading-opportunity',
  //           type: 'Command',
  //         },
  //         {
  //           id: 'trademate-market-screener-valatility-analysis',
  //           title: 'Valatility Analysis',
  //           description: 'Analyze market volatility',
  //           icon: '📉',
  //           path: '/trademate/market-screener/valatility-analysis',
  //           type: 'Command',
  //         },
  //         {
  //           id: 'trademate-market-screener-screener',
  //           title: 'Screener',
  //           description: 'Screen assets',
  //           icon: '🧮',
  //           path: '/trademate/market-screener/screener',
  //           type: 'Command',
  //         },
  //         {
  //           id: 'trademate-market-screener-market-overview',
  //           title: 'Market Overview',
  //           description: 'Overview of the market',
  //           icon: '🌐',
  //           path: '/trademate/market-screener/market-overview',
  //           type: 'Command',
  //         },
  //         {
  //           id: 'trademate-market-screener-forex-matrix',
  //           title: 'Forex Matrix',
  //           description: 'Forex matrix analysis',
  //           icon: '💱',
  //           path: '/trademate/market-screener/forex-matrix',
  //           type: 'Command',
  //         },
  //         {
  //           id: 'trademate-market-screener-ticker-tape',
  //           title: 'Ticker Tape',
  //           description: 'Live ticker tape',
  //           icon: '🎞️',
  //           path: '/trademate/market-screener/ticker-tape',
  //           type: 'Command',
  //         },
  //       ],
  //     },
  //     {
  //       id: 'trademate-economic-calendar',
  //       title: 'Economic Calendar',
  //       description: 'View economic events',
  //       icon: '📅',
  //       path: '/trademate/economic-calendar',
  //       type: 'Command',
  //     },
  //     {
  //       id: 'trademate-market-news',
  //       title: 'Market News',
  //       description: 'Latest market news',
  //       icon: '📰',
  //       path: '/trademate/market-news',
  //       type: 'Command',
  //     },
  //     {
  //       id: 'trademate-market-report',
  //       title: 'Market Report',
  //       description: 'Market reports and analysis',
  //       icon: '📑',
  //       path: '/trademate/market-report',
  //       type: 'Command',
  //     },
  //     {
  //       id: 'trademate-trading-view-chart',
  //       title: 'Trading View Chart',
  //       description: 'Advanced trading charts',
  //       icon: '📊',
  //       path: '/trademate/trading-view-chart',
  //       type: 'Command',
  //     },
  //   ],
  // },
];

const CommandSearch = ({ isOpen, onClose }) => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const inputRef = useRef(null);

  useEffect(() => {
    const down = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [onClose]);

  // Auto-focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      // Small delay to ensure the modal is fully rendered
      setTimeout(() => {
        inputRef.current.focus();
      }, 100);
    }
  }, [isOpen]);

  const allItems = groupedRoutes.flatMap((group) =>
    group.items.flatMap((item) =>
      item.children ? [item, ...item.children] : [item]
    )
  );

  const filteredItems = allItems.filter((item) => {
    const q = search.toLowerCase();

    // Check if this item matches the search
    const itemMatches =
      item.title.toLowerCase().includes(q) ||
      (item.description && item.description.toLowerCase().includes(q));

    // If this item has children, also check if any child matches
    if (item.children) {
      const childMatches = item.children.some(
        (child) =>
          child.title.toLowerCase().includes(q) ||
          (child.description && child.description.toLowerCase().includes(q))
      );

      // If parent matches or any child matches, include the parent
      if (itemMatches || childMatches) {
        return true;
      }
    }

    // For child items, check if their parent matches the search
    if (!item.children) {
      const parent = groupedRoutes
        .flatMap((group) => group.items)
        .find(
          (parent) =>
            parent.children &&
            parent.children.some((child) => child.id === item.id)
        );

      if (parent) {
        const parentMatches =
          parent.title.toLowerCase().includes(q) ||
          (parent.description && parent.description.toLowerCase().includes(q));

        if (parentMatches) {
          return true;
        }
      }
    }

    return itemMatches;
  });

  // Group items by their parent for hierarchical display
  const groupedFilteredItems = filteredItems.reduce((acc, item) => {
    if (item.children) {
      // This is a parent item
      const matchingChildren = item.children.filter((child) => {
        const q = search.toLowerCase();
        return (
          child.title.toLowerCase().includes(q) ||
          (child.description && child.description.toLowerCase().includes(q))
        );
      });

      if (matchingChildren.length > 0) {
        acc.push({
          ...item,
          filteredChildren: matchingChildren,
        });
      } else {
        acc.push(item);
      }
    } else {
      // Check if this is a child item whose parent is already included
      const parent = groupedRoutes
        .flatMap((group) => group.items)
        .find(
          (parent) =>
            parent.children &&
            parent.children.some((child) => child.id === item.id)
        );

      if (parent) {
        const parentMatches =
          parent.title.toLowerCase().includes(search.toLowerCase()) ||
          (parent.description &&
            parent.description.toLowerCase().includes(search.toLowerCase()));

        if (!parentMatches) {
          // Only include child if parent doesn't match (to avoid duplication)
          acc.push(item);
        }
      } else {
        acc.push(item);
      }
    }
    return acc;
  }, []);

  const handleSelect = (id) => {
    const item = allItems.find((i) => i.id === id);
    if (item) {
      navigate(item.path);
      setSearch("");
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`command-search-overlay ${
        darkMode === "dark-mode" ? "dark" : "light"
      }`}
      onClick={onClose}
    >
      <div
        className="command-search-content"
        onClick={(e) => e.stopPropagation()}
      >
        <Command
          className={`command-search ${
            darkMode === "dark-mode" ? "dark" : "light"
          }`}
        >
          <div className="command-search-header">
            <Command.Input
              placeholder="Search commands, pages, and features..."
              value={search}
              onValueChange={setSearch}
              className="command-input"
              ref={inputRef}
            />
          </div>

          <Command.List className="command-list">
            <Command.Empty className="command-empty">
              No results found.
            </Command.Empty>

            {["Application", "Command"].map((type) => {
              const groupItems = groupedFilteredItems.filter(
                (item) => item.type === type
              );
              if (groupItems.length === 0) return null;

              return (
                <Command.Group
                  key={type}
                  className="item-header"
                  heading={type === "Application" ? "Suggestions" : "Commands"}
                >
                  {groupItems.map((item) => (
                    <React.Fragment key={item.id}>
                      <Command.Item
                        value={item.id}
                        onSelect={handleSelect}
                        className="command-item"
                      >
                        <div className="command-item-icon">{item.icon}</div>
                        <div className="command-item-content">
                          <div className="command-item-title">{item.title}</div>
                          <div className="command-item-description">
                            {item.description}
                          </div>
                        </div>
                      </Command.Item>

                      {/* Render nested children if they exist */}
                      {item.filteredChildren &&
                        item.filteredChildren.map((child) => (
                          <Command.Item
                            key={child.id}
                            value={child.id}
                            onSelect={handleSelect}
                            className="command-item command-item-child"
                          >
                            <div className="command-item-icon command-item-child-icon">
                              {child.icon}
                            </div>
                            <div className="command-item-content">
                              <div className="command-item-title">
                                {child.title}
                              </div>
                              <div className="command-item-description">
                                {child.description}
                              </div>
                            </div>
                          </Command.Item>
                        ))}
                    </React.Fragment>
                  ))}
                </Command.Group>
              );
            })}
          </Command.List>
        </Command>
      </div>
    </div>
  );
};

export default CommandSearch;
