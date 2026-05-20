import { en } from './en';

export const zh: typeof en = {
    app: {
        title: "IBKR 投资组合分析器",
        loading: "正在分析你的报表...",
        tryAgain: "重试",
        errors: {
            title: "发生错误",
            fileRead: "读取文件失败。",
            criticalData: "无法从文件中解析关键数据。请确认这是有效的 IBKR 活动报表。",
            unknownParse: "发生未知的解析错误。"
        }
    },
    fileUpload: {
        title: "投资组合分析器",
        subtitle: "上传你的 IBKR 活动报表即可开始。",
        description: "把 Interactive Brokers 活动报表变成强大的决策工具。清晰查看你的绩效表现，尤其适合卖方期权和 Wheel 策略。本仪表盘可帮助你可视化收益、管理组合风险，并更有信心地使用保证金交易。",
        dropzone: {
            dragAndDrop: "拖放",
            or: "或",
            clickToUpload: "点击上传",
            yourCsvFile: "你的 CSV 文件",
            acceptedFormats: "（支持 .csv 或 .txt 格式）"
        },
        privacyNote: "提示：所有处理都在你的浏览器中完成。你的数据不会上传到任何服务器。",
        instructions: {
            title: "如何获取活动报表",
            step1_part1: "登录 Interactive Brokers，并进入 ",
            step1_strong: "“Performance & Reports”",
            step1_part2: " 标签页。",
            step2_part1: "在 “Statements” 下找到 ",
            step2_strong1: "“Activity”",
            step2_part2: "，然后点击 ",
            step2_strong2: "“Run”",
            step2_part3: " 按钮（箭头图标）。",
            caption1: "步骤 1 和 2：进入活动报表页面。",
            step3_part1: "在弹窗中选择需要的 ",
            step3_strong: "周期",
            step3_part2: "（例如 “Monthly” 或 “Year to Date”）。",
            step4_part1: "找到 ",
            step4_strong1: "CSV",
            step4_part2: " 格式选项，并点击对应的 ",
            step4_strong2: "“Download”",
            step4_part3: " 按钮保存文件。",
            caption2: "步骤 3 和 4：选择周期并下载 CSV。",
            notes: {
                title: "重要提示",
                note1: "请确认下载的是 Activity 报表，其他类型的报表可能不兼容。",
                note2: "推荐使用 CSV 格式。虽然应用也能处理结构相同的 .txt 文件，但 CSV 更稳妥。",
                note3: "更长的周期可以提供更完整的分析数据。“Year to Date” 是一个不错的起点。",
                note4: "不要用 Excel 等表格软件打开并重新保存 CSV 文件，因为这可能改变日期或数字格式并导致解析错误。请下载后直接上传到这里。"
            }
        },
        guide: {
            title: "Wheel 策略新手指南",
            description: "Wheel 是一种用于产生稳定现金流的期权交易策略。它会系统性地卖出现金担保看跌期权和备兑看涨期权，目标是以折扣价买入你认可的股票，然后再卖出获利。"
        }
    },
    dashboard: {
        header: {
            title: "投资组合仪表盘",
            analyzeNewFile: "分析新文件"
        },
        metrics: {
            totalNAV: { title: "总净资产价值", description: "当前投资组合总价值。" },
            twr: { title: "时间加权收益率", description: "报表周期内的 TWR。", tooltip: "衡量投资组合随时间变化的表现，剔除现金流入流出带来的扭曲，更能反映你的个人投资表现。" },
            putLeverage: { title: "卖出 Put 杠杆", description: "指派金额相对 NAV / 现金余额", tooltip: "比较所有卖出 Put 的总指派成本与你的 NAV 和现金。NAV：全部资产总价值。现金：仅现金余额。数值越高，风险越高。" },
            baseCurrency: { title: "基础货币", description: "账户的主要货币。" }
        },
        plSummary: {
            title: "盈亏汇总",
            assetClass: "资产类别",
            realizedPL: "已实现盈亏",
            unrealizedPL: "未实现盈亏",
            totalPL: "总盈亏",
            realizedTooltip: "来自已平仓头寸的利润或亏损，也就是已经锁定的盈亏。",
            unrealizedTooltip: "仍持有头寸当前账面上的利润或亏损，会随市场波动而变化。",
            stocks: "股票",
            options: "期权",
            forex: "外汇",
            total: "合计"
        },
        navSankey: {
            title: "NAV 流向",
            nodes: {
                startingNAV: "期初 NAV",
                deposits: "入金",
                m2mGains: "盯市收益",
                interestFXGains: "利息与外汇收益",
                grossValue: "总价值",
                endingNAV: "期末 NAV",
                withdrawals: "出金",
                m2mLosses: "盯市亏损",
                commissions: "佣金",
                feesTax: "费用与税费",
                interestPaid: "支付利息"
            }
        },
        tickerPL: {
            title: "按标的划分的盈亏贡献",
            tooltip: { totalPL: "总盈亏" }
        },
        monthlyPerformance: {
            title: {
                income: "月度收入追踪",
                pl: "月度盈亏追踪"
            },
            buttons: {
                income: "收入",
                pl: "盈亏"
            },
            legend: {
                optionsPremium: "期权权利金",
                optionsPL: "期权盈亏",
                stocksPL: "股票盈亏",
                forexPL: "外汇盈亏",
                syepIncome: "SYEP 收入",
                interest: "利息"
            },
            tooltip: {
                total: "合计"
            }
        },
        fees: {
            title: "月度成本明细",
            legend: {
                commissions: "佣金",
                otherFees: "其他费用",
                salesTax: "销售税",
                paidInterest: "已付利息"
            },
            tooltip: {
                total: "总成本"
            }
        },
        putRisk: {
            title: "卖出 Put 风险分析",
            cashBalance: { title: "当前现金余额", description: "可用于被指派买入股票的现金。" },
            likelyRisk: {
                title: "较可能被指派的风险",
                assignmentValue: { title: "指派金额（ITM）", description: "针对价内或当前亏损的 Put。", tooltip: "所有当前价内（ITM）卖出 Put 若被指派，需要买入股票的总现金。" },
                cashShortfall: { title: "现金缺口", description: "这些较可能被指派头寸所需的额外资金。", tooltip: "如果所有“较可能”（ITM）Put 今天都被指派，还需要补充的现金。计算方式为：指派金额 - 现金余额。" }
            },
            unlikelyRisk: {
                title: "较不可能被指派的风险",
                assignmentValue: { title: "指派金额（OTM）", description: "针对价外或当前盈利的 Put。", tooltip: "所有当前价外（OTM）卖出 Put 若被指派，需要买入股票的总现金。" },
                additionalShortfall: { title: "额外缺口", description: "如果这些 Put 也被指派，还需要的更多资金。", tooltip: "在已经考虑较可能被指派头寸占用现金后，如果所有“较不可能”（OTM）Put 也被指派，还需要补充的现金。" }
            }
        },
        shortOptionsStrategy: {
            title: "卖方期权策略",
            openPositions: {
                title: "未平仓头寸表现",
                putsTitle: "卖出 Put（未平仓）",
                callsTitle: "卖出 Call（未平仓）",
                totalPremium: { title: "总权利金", tooltipPuts: "所有未平仓卖出 Put 已收取的总权利金。", tooltipCalls: "所有未平仓卖出 Call 已收取的总权利金。" },
                currentValue: { title: "当前价值（平仓成本）", tooltipPuts: "未平仓卖出 Put 的当前市值，表示买回并平仓所需的成本。", tooltipCalls: "未平仓卖出 Call 的当前市值，表示买回并平仓所需的成本。" },
                premiumCapture: { title: "权利金捕获率", tooltip: "初始权利金中目前已经转化为利润的比例。计算方式为：（权利金 - 当前价值）/ 权利金。" },
                returnOnMaxRisk: { title: "最大风险收益率", tooltip: "未平仓卖出 Put 的总权利金占其潜在总指派成本的比例，用于显示风险资本上的潜在回报。" }
            },
            realizedIncome: {
                title: "已实现收入（全部来源）",
                winRate: { title: "整体胜率", description: "{{total}} 笔已平仓卖方期权中盈利 {{wins}} 笔。", tooltip: "所有已平仓卖方期权交易（Put 和 Call）中实现盈利的比例。" },
                syepIncome: { title: "SYEP 收入", description: "来自股票收益增强计划。", tooltip: "允许 IBKR 出借你的全额付款股票而获得的收入。" }
            },
            closedPuts: {
                title: "已平仓卖出 Put 深度分析",
                totalPL: { title: "总已实现盈亏", description: "来自到期作废或买回平仓的 Put。", tooltip: "来自卖出 Put 到期价外作废或买回平仓产生的总利润。" },
                contractsClosed: { title: "已平仓合约数", description: "已平仓 Put 合约总数。", tooltip: "到期作废或买回平仓的卖出 Put 单份合约总数量。" },
                avgPL: { title: "每张合约平均盈亏", description: "每张已平仓合约的平均利润或亏损。", tooltip: "每张已平仓卖出 Put 合约产生的平均收入或亏损。" },
                assignmentRate: { title: "被指派率", description: "卖出 Put 中被指派的比例。", tooltip: "在所有已平仓卖出 Put 中，被指派（也就是必须买入股票）的比例。" },
                avgAroc: { title: "平均年化 ROC", description: "盈利的已平仓 Put 的平均年化收益率。", tooltip: "年化资本回报率。对盈利的卖出 Put，根据风险资本和持仓时长进行年化，便于比较不同持仓周期的交易。" }
            }
        },
        allocations: {
            byTickerTitle: "按标的划分的组合配置",
            byTickerTooltip: "按底层标的显示配置。注意：股票和 Call 按市值加权，卖出 Put 按潜在指派成本（担保金）加权。",
            byAssetClassTitle: "资产类别配置（按价值）",
            filters: {
                stocks: "股票",
                puts: "Put 期权",
                calls: "Call 期权"
            },
            assetClasses: {
                stocks: "股票",
                options: "期权",
                cash: "现金"
            }
        },
        openPositions: {
            title: "未平仓头寸",
            total: "合计",
            stocks: {
                title: "股票",
                symbol: "代码",
                qty: "数量",
                currentPrice: "当前价格",
                currentPriceTooltip: "股票最新可用收盘价。",
                costBasis: "成本基础",
                costBasisTooltip: "买入这些股票所支付的总金额，包括佣金，并已换算为基础货币。",
                marketValue: "市值",
                marketValueTooltip: "头寸当前总价值（数量 × 当前价格）。",
                unrealizedPL: "未实现盈亏",
                unrealizedPLTooltip: "该头寸当前账面上的利润或亏损。"
            },
            puts: {
                title: "Put",
                symbol: "代码",
                qty: "数量",
                strike: "行权价",
                breakeven: "盈亏平衡点",
                breakevenTooltip: "到期时该头寸盈亏平衡的股价（行权价 - 每股净权利金）。",
                moneyness: "价内/价外程度",
                moneynessTooltip: "当前股价相对行权价的距离（百分比）。正数表示价外（较好），负数表示价内（风险较高）。",
                dte: "到期天数",
                dteTooltip: "距离期权到期的自然日天数。",
                premium: "权利金",
                premiumTooltip: "卖出该期权获得的净收入，并已换算为基础货币。",
                unrealizedPL: "未实现盈亏",
                assignmentCost: "指派成本",
                assignmentCostTooltip: "如果被指派，需要买入股票的总现金（行权价 × 数量 × 乘数）。",
                moneynessPriceAvailable: "基于 {{baseSymbol}} 的最新收盘价：{{price}}",
                moneynessPriceUnavailable: "无法获得 {{baseSymbol}} 的最新股价，因为该标的没有未平仓股票头寸。"
            },
            calls: {
                title: "Call",
                symbol: "代码",
                qty: "数量",
                strike: "行权价",
                breakeven: "盈亏平衡点",
                breakevenTooltip: "到期时该头寸盈亏平衡的股价（行权价 + 每股净权利金）。",
                moneyness: "价内/价外程度",
                moneynessTooltip: "当前股价相对行权价的距离（百分比）。正数表示价内（风险较高），负数表示价外（较好）。",
                dte: "到期天数",
                dteTooltip: "距离期权到期的自然日天数。",
                premium: "权利金",
                premiumTooltip: "卖出该期权获得的净收入，并已换算为基础货币。",
                unrealizedPL: "未实现盈亏",
                moneynessPriceAvailable: "基于 {{baseSymbol}} 的最新收盘价：{{price}}",
                moneynessPriceUnavailable: "无法获得 {{baseSymbol}} 的最新股价，因为该标的没有未平仓股票头寸。"
            }
        },
        closedPositions: {
            title: "已平仓头寸（已实现盈亏）",
            assetCategory: "资产类别",
            symbol: "代码",
            realizedPL: "已实现盈亏",
            aroc: "AROC",
            arocTooltip: "年化资本回报率。对盈利的卖出 Put，根据风险资本和持仓时长进行年化，便于比较不同持仓周期的交易。"
        },
        wheelSummary: {
            title: "Wheel 策略表现汇总",
            totalPL: { title: "Wheel 总盈亏", description: "所有已完成 Wheel 周期的总已实现盈亏。", tooltip: "每个已完成 Wheel 周期的利润和亏损之和（Put 权利金 + Call 权利金 + 股票盈亏）。" },
            totalPremium: { title: "已收总权利金", description: "来自所有已完成和待完成的 Wheel 周期。", tooltip: "所有 Wheel 周期中已收取的 Put 和 Call 权利金之和，包括已完成和尚在进行的周期。" },
            avgDuration: { title: "平均周期时长", description: "已完成 Wheel 周期的平均持续时间。", value: "{{days}} 天", tooltip: "从周期开始（Put 被指派）到周期结束（股票卖出）的平均天数。" },
            annualizedReturn: { title: "整体年化收益率", description: "已完成周期按资本和时间加权后的年化收益率。", tooltip: "所有已完成周期按时间和资本加权后的年化收益率，更准确呈现该策略整体效率。" }
        },
        wheel: {
            title: "Wheel 周期分析",
            pending: {
                title: "待完成周期",
                headers: {
                    symbol: "代码",
                    startDate: "开始日期",
                    netCostBasis: "净成本基础",
                    callPremium: "Call 权利金",
                    currentValue: "当前价值",
                    unrealizedStockPL: "股票未实现盈亏",
                    currentTotalPL: "当前总盈亏"
                },
                tooltips: {
                    startDate: "你被指派买入股票的日期，也标志着该周期开始。",
                    netCostBasis: "扣除最初 Put 权利金后的有效持股成本（总成本 - Put 权利金）。",
                    currentTotalPL: "如果现在结束整个周期，当前的未实现盈亏（股票未实现盈亏 + 总 Call 权利金）。"
                }
            },
            completed: {
                title: "已完成周期",
                headers: {
                    symbol: "代码",
                    startDate: "开始日期",
                    endDate: "结束日期",
                    duration: "持续时间（天）",
                    callPremium: "Call 权利金",
                    stockPL: "股票盈亏",
                    totalPL: "总盈亏",
                    returnOnCost: "净成本收益率"
                },
                tooltips: {
                    endDate: "结束日期",
                    duration: "持续时间（天）",
                    totalPL: "整个周期最终的利润或亏损（Call 权利金 + 股票盈亏）。",
                    returnOnCost: "该周期总盈亏占被指派股票净成本基础的比例。"
                }
            },
            details: {
                costBasisTitle: "周期成本基础",
                costBasisPLTitle: "周期成本基础与盈亏",
                assignment: "指派",
                assignmentText: "{{shares}} 股 @ {{price}}",
                grossCostBasis: "总成本基础",
                putPremiumApplied: "已抵扣 Put 权利金",
                netCostBasis: "净成本基础",
                sale: "卖出",
                saleText: "{{shares}} 股 @ {{price}}",
                totalSaleProceeds: "总卖出收入",
                stockPLOnNet: "股票盈亏（按净成本）",
                tradeLogTitle: "完整交易记录",
                log: {
                    date: "日期",
                    description: "描述",
                    amount: "金额"
                }
            }
        }
    },
    publicDashboard: {
        title: "公开分享视图",
        backButton: "返回私密视图",
        publicViewButtonTooltip: "切换到公开视图",
        export: "导出",
        exporting: "正在导出...",
        exportAsPng: "导出为 PNG",
        exportAsSvg: "导出为 SVG",
        reportTitle: "我的投资组合快照",
        period: "周期",
        generatedBy: "由 IBKR 投资组合分析器生成",
        metrics: {
            winRate: {
                title: "胜率",
                description: "所有已平仓卖方期权"
            },
            assignmentRate: {
                title: "被指派率",
                description: "所有已平仓卖出 Put"
            },
            annualizedReturn: {
                title: "Wheel 年化收益率",
                description: "基于已完成周期"
            }
        }
    },
    metricCard: {
        showDetails: "详情",
        hideDetails: "收起详情"
    },
    pagination: {
        page: "第 {{currentPage}} 页，共 {{totalPages}} 页",
        prev: "上一页",
        next: "下一页"
    },
    assetCategories: {
        stocks: "股票",
        options: "期权",
        forex: "外汇"
    },
    dynamicHeaders: {
        expiryDate: "到期日",
        assignmentCost: "指派成本",
        symbol: "代码",
        daysOpen: "持仓天数",
        premium: "权利金",
        aroc: "AROC"
    },
    footer: {
        disclaimerTitle: "免责声明",
        disclaimerText: "本应用仅用于信息参考。应用仍在开发中，可能存在错误。我们不对任何基于本应用分析结果所作出的金融决策负责。请始终自行研究。",
        createdBy: "作者",
        version: "版本"
    },
    guide: {
        title: "Wheel 策略新手指南",
        description: "Wheel 是一种用于产生稳定现金流的期权交易策略。它会系统性地卖出现金担保看跌期权和备兑看涨期权，目标是以折扣价买入你认可的股票，然后再卖出获利。",
        diagram: {
            footer: "动画展示了 Wheel 的两个主要循环。完整循环包括被指派买入股票，然后之后卖出股票。较短的循环发生在期权到期作废时，你可以直接保留权利金并重复该步骤。",
            nodes: {
                yourCash: "你的现金",
                startEnd: "开始与结束",
                sellPut: "1. 卖出 Put",
                collectPremium: "收取权利金",
                ownShares: "持有 100 股",
                fromAssignment: "来自指派",
                sellCall: "2. 卖出 Call",
                sellShares: "卖出 100 股",
                calledAway: "股票被行权卖出"
            },
            legend: {
                title: "动画图例",
                cashFlow: "现金流",
                premiumIncome: "权利金收入",
                stockHolding: "持有股票",
                assignment: "指派"
            },
            stockPrice: "股价",
            pl: "盈亏",
            strikePrice: "行权价",
            breakeven: "盈亏平衡点",
            breakevenPutDesc: "（行权价 - 权利金）",
            breakevenCallDesc: "（成本 - 权利金）",
            maxProfit: "最大利润",
            maxProfitDesc: "（权利金）",
            maxProfitCapped: "（上限受限）",
            lossArea: "亏损区域",
            yourCostBasis: "你的成本基础"
        },
        step1: {
            title: "卖出现金担保 Put",
            description: "第一步是在你真正愿意持有的股票上卖出 Put。你选择一个低于当前市场价的行权价，也就是你愿意买入的价格。作为卖出该期权的回报，你会立即收到一笔收入，称为权利金。",
            outcomeA: {
                title: "结果 A：成功！（股价保持在行权价之上）",
                description: "期权到期作废。你保留 100% 权利金作为纯利润。随后可以重复这一步，继续卖出 Put 产生收入。"
            },
            outcomeB: {
                title: "结果 B：被指派（股价跌破行权价）",
                description: "你被指派，必须按行权价买入 100 股。但由于你已经收取了权利金，有效成本基础会低于行权价。你相当于以折扣价持有了股票。"
            }
        },
        step2: {
            title: "卖出备兑 Call",
            description: "只有当你在第一步被指派买入股票后，才进入这一步。现在你持有 100 股，可以卖出以这些股票为担保的 Call 来继续产生收入。你会选择一个高于成本基础的行权价。",
            outcomeA: {
                title: "结果 A：成功！（股价保持在行权价之下）",
                description: "期权到期作废。你保留权利金和 100 股股票。随后可以重复这一步，继续卖出 Call 获取收入。"
            },
            outcomeB: {
                title: "结果 B：股票被行权卖出（股价涨破行权价）",
                description: "你的 100 股会按行权价卖出。你保留 Call 的权利金，并获得股票高于成本基础卖出的利润。Wheel 完成，你回到现金状态，可以重新开始。"
            }
        },
        benefits: {
            title: "主要优势",
            benefit1: { title: "产生收入", description: "通过卖出 Put 和 Call 持续收取权利金。" },
            benefit2: { title: "更便宜地买入股票", description: "以更低的有效价格买入你认可的股票。" },
            benefit3: { title: "价格由你决定", description: "你设定自己愿意买入以及可能卖出的价格。" }
        },
        risks: {
            title: "重要风险",
            risk1: { title: "持仓风险", description: "主要风险是被指派买入后，股票价格大幅下跌。你可能长期持有亏损股票。" },
            risk2: { title: "收益上限", description: "卖出备兑 Call 会限制股票潜在上涨收益。" },
            risk3: { title: "需要耐心", description: "不要在你不愿意长期持有的股票上使用 Wheel 策略。" }
        },
        copilot: {
            title: "本应用是你的 Wheel 策略助手",
            description: "手动追踪 Wheel 交易很复杂。这个分析器会替你完成繁重工作。它会自动识别已完成和待完成的 Wheel 周期，并计算每个周期的精确盈亏、总权利金、持续时间和年化收益。少一点猜测，多一点清晰。"
        }
    }
};
