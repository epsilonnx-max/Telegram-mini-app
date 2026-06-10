import React, { useState, useEffect, useRef } from "react";
import { TonConnectUI } from "@tonconnect/ui";
import { 
  Home as HomeIcon, 
  TrendingUp, 
  CheckSquare, 
  Users, 
  Wallet, 
  Menu, 
  X, 
  Share2, 
  Shield, 
  Info, 
  Compass, 
  Award, 
  ExternalLink, 
  RefreshCw, 
  Send, 
  AlertTriangle, 
  Bell, 
  ArrowUpRight, 
  ArrowDownRight, 
  ArrowDown,
  ArrowUpDown, 
  Settings, 
  Sliders, 
  Volume2, 
  History, 
  Check, 
  User, 
  Percent, 
  Sparkles,
  Search,
  MessageSquare,
  Instagram,
  Youtube
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Video verifications mapping exactly as supplied by the user
const VIDEO_CODES: Record<string, string> = {
  "1": "666885", "2": "482731", "3": "915264", "4": "703158", "5": "284619",
  "6": "571842", "7": "836495", "8": "149723", "9": "628517", "10": "394861",
  "11": "752914", "12": "481376", "13": "927540", "14": "315682", "15": "864219",
  "16": "570438", "17": "192875", "18": "648391", "19": "735126", "20": "281964",
  "21": "509283", "22": "814657", "23": "367420", "24": "958731", "25": "421586",
  "26": "673294", "27": "185740", "28": "742819", "29": "536172", "30": "890451",
  "31": "214763", "32": "681925", "33": "457318", "34": "973604", "35": "128547",
  "36": "765230", "37": "340981", "38": "852716", "39": "619438", "40": "274805",
  "41": "938162", "42": "506719", "43": "781354", "44": "463297", "45": "825041",
  "46": "197683", "47": "654820", "48": "372915", "49": "840276", "50": "519734"
};

const INITIAL_TOP_50_COINS: CoinAsset[] = [
  { id: "bitcoin", name: "Bitcoin", symbol: "BTC", priceUsd: "69435.50", changePercent24Hr: "1.45" },
  { id: "ethereum", name: "Ethereum", symbol: "ETH", priceUsd: "3842.10", changePercent24Hr: "-0.85" },
  { id: "binance-coin", name: "BNB", symbol: "BNB", priceUsd: "589.60", changePercent24Hr: "2.10" },
  { id: "solana", name: "Solana", symbol: "SOL", priceUsd: "174.55", changePercent24Hr: "-3.42" },
  { id: "ripple", name: "Ripple", symbol: "XRP", priceUsd: "0.5185", changePercent24Hr: "0.25" },
  { id: "cardano", name: "Cardano", symbol: "ADA", priceUsd: "0.4480", changePercent24Hr: "-1.15" },
  { id: "dogecoin", name: "Dogecoin", symbol: "DOGE", priceUsd: "0.1425", changePercent24Hr: "4.20" },
  { id: "shiba-inu", name: "Shiba Inu", symbol: "SHIB", priceUsd: "0.00002240", changePercent24Hr: "-2.80" },
  { id: "polkadot", name: "Polkadot", symbol: "DOT", priceUsd: "6.82", changePercent24Hr: "-0.45" },
  { id: "matic-network", name: "Polygon", symbol: "MATIC", priceUsd: "0.6750", changePercent24Hr: "1.10" },
  { id: "litecoin", name: "Litecoin", symbol: "LTC", priceUsd: "81.90", changePercent24Hr: "-1.25" },
  { id: "chainlink", name: "Chainlink", symbol: "LINK", priceUsd: "16.12", changePercent24Hr: "3.12" },
  { id: "toncoin", name: "Toncoin", symbol: "TON", priceUsd: "7.32", changePercent24Hr: "0.65" },
  { id: "uniswap", name: "Uniswap", symbol: "UNI", priceUsd: "10.45", changePercent24Hr: "5.82" },
  { id: "pepe", name: "Pepe", symbol: "PEPE", priceUsd: "0.00001245", changePercent24Hr: "12.40" },
  { id: "near-protocol", name: "Near Protocol", symbol: "NEAR", priceUsd: "6.12", changePercent24Hr: "-2.15" },
  { id: "tron", name: "Tron", symbol: "TRX", priceUsd: "0.1185", changePercent24Hr: "0.45" },
  { id: "avalanche", name: "Avalanche", symbol: "AVAX", priceUsd: "34.80", changePercent24Hr: "-1.85" },
  { id: "stellar", name: "Stellar", symbol: "XLM", priceUsd: "0.0985", changePercent24Hr: "-0.32" },
  { id: "cosmos", name: "Cosmos", symbol: "ATOM", priceUsd: "8.45", changePercent24Hr: "-0.95" },
  { id: "ethereum-classic", name: "Ethereum Classic", symbol: "ETC", priceUsd: "28.50", changePercent24Hr: "1.65" },
  { id: "filecoin", name: "Filecoin", symbol: "FIL", priceUsd: "5.65", changePercent24Hr: "-1.45" },
  { id: "hedera-hashgraph", name: "Hedera", symbol: "HBAR", priceUsd: "0.0825", changePercent24Hr: "2.15" },
  { id: "render-token", name: "Render", symbol: "RNDR", priceUsd: "8.12", changePercent24Hr: "6.40" },
  { id: "aptos", name: "Aptos", symbol: "APT", priceUsd: "8.90", changePercent24Hr: "-1.75" },
  { id: "sui", name: "Sui", symbol: "SUI", priceUsd: "1.05", changePercent24Hr: "-4.20" },
  { id: "kaspa", name: "Kaspa", symbol: "KAS", priceUsd: "0.1580", changePercent24Hr: "3.45" },
  { id: "fantom", name: "Fantom", symbol: "FTM", priceUsd: "0.7840", changePercent24Hr: "-0.85" },
  { id: "cronos", name: "Cronos", symbol: "CRO", priceUsd: "0.1120", changePercent24Hr: "0.60" },
  { id: "vechain", name: "VeChain", symbol: "VET", priceUsd: "0.0345", changePercent24Hr: "1.20" },
  { id: "arbitrum", name: "Arbitrum", symbol: "ARB", priceUsd: "0.9540", changePercent24Hr: "-2.40" },
  { id: "optimism", name: "Optimism", symbol: "OP", priceUsd: "1.82", changePercent24Hr: "-3.15" },
  { id: "maker", name: "Maker", symbol: "MKR", priceUsd: "2850.00", changePercent24Hr: "0.45" },
  { id: "the-graph", name: "The Graph", symbol: "GRT", priceUsd: "0.2240", changePercent24Hr: "4.85" },
  { id: "dogwifhat", name: "dogwifhat", symbol: "WIF", priceUsd: "2.45", changePercent24Hr: "-8.10" },
  { id: "bonk", name: "Bonk", symbol: "BONK", priceUsd: "0.00002850", changePercent24Hr: "5.60" },
  { id: "floki", name: "Floki", symbol: "FLOKI", priceUsd: "0.0002150", changePercent24Hr: "8.40" },
  { id: "theta-token", name: "Theta Network", symbol: "THETA", priceUsd: "1.65", changePercent24Hr: "-1.10" },
  { id: "internet-computer", name: "Internet Computer", symbol: "ICP", priceUsd: "9.80", changePercent24Hr: "-2.55" },
  { id: "gala", name: "Gala", symbol: "GALA", priceUsd: "0.0415", changePercent24Hr: "1.85" },
  { id: "aave", name: "Aave", symbol: "AAVE", priceUsd: "92.50", changePercent24Hr: "-0.75" },
  { id: "thorchain", name: "THORChain", symbol: "RUNE", priceUsd: "5.45", changePercent24Hr: "3.20" },
  { id: "algorand", name: "Algorand", symbol: "ALGO", priceUsd: "0.1420", changePercent24Hr: "-0.90" },
  { id: "flow", name: "Flow", symbol: "FLOW", priceUsd: "0.8450", changePercent24Hr: "1.15" },
  { id: "kucoin-shares", name: "KuCoin Token", symbol: "KCS", priceUsd: "9.85", changePercent24Hr: "-1.40" },
  { id: "chiliz", name: "Chiliz", symbol: "CHZ", priceUsd: "0.1150", changePercent24Hr: "2.45" },
  { id: "eos", name: "EOS", symbol: "EOS", priceUsd: "0.6850", changePercent24Hr: "-0.50" },
  { id: "quant-network", name: "Quant", symbol: "QNT", priceUsd: "84.50", changePercent24Hr: "-1.10" },
  { id: "axie-infinity", name: "Axie Infinity", symbol: "AXS", priceUsd: "6.85", changePercent24Hr: "-2.20" },
  { id: "tezos", name: "Tezos", symbol: "XTZ", priceUsd: "0.8450", changePercent24Hr: "-1.60" }
];

interface AlertLog {
  id: string;
  timestamp: string;
  type: "spike" | "drop";
  change: string;
  oldPrice: string;
  newPrice: string;
}

interface CoinAsset {
  id: string;
  name: string;
  symbol: string;
  priceUsd: string;
  changePercent24Hr: string;
  imageOverride?: string;
}

const SilverMetallicBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    
    const handleResize = () => {
      if (canvas) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);
    
    // Create random high-tech silver nodes
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
    }
    
    const nodes: Node[] = [];
    const numNodes = 65;
    
    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }
    
    const render = () => {
      ctx.fillStyle = "rgba(10, 10, 12, 0.08)";
      ctx.fillRect(0, 0, width, height);
      
      // Update and draw nodes
      for (let i = 0; i < numNodes; i++) {
        const node = nodes[i];
        
        node.x += node.vx;
        node.y += node.vy;
        
        // Wrap around boundaries smoothly
        if (node.x < 0) node.x = width;
        if (node.x > width) node.x = 0;
        if (node.y < 0) node.y = height;
        if (node.y > height) node.y = 0;
        
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${node.alpha})`;
        
        // Subtle glow filter
        if (i % 6 === 0) {
          ctx.shadowBlur = node.r * 6;
          ctx.shadowColor = "rgba(255, 255, 255, 0.45)";
        }
        
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      
      // Draw dynamic web constellation connections between nearby silver nodes
      ctx.strokeStyle = "rgba(203, 213, 225, 0.035)";
      ctx.lineWidth = 0.5;
      
      for (let i = 0; i < numNodes; i++) {
        const n1 = nodes[i];
        for (let j = i + 1; j < numNodes; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (dist < 110) {
            // Fade-out line based on distance to look smooth
            const alphaLine = (1 - dist / 110) * 0.06;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alphaLine})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }
      
      animationFrameId = requestAnimationFrame(render);
    };
    
    render();
    
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  );
};

interface PixelTransitionOverlayProps {
  isDissolving: boolean;
  colCount?: number;
  rowCount?: number;
}

const PixelTransitionOverlay = ({ isDissolving, colCount = 20, rowCount = 12 }: PixelTransitionOverlayProps) => {
  const blocks = useRef<Array<{ id: number; r: number; c: number; delay: number }>>([]);
  
  if (blocks.current.length === 0) {
    let id = 0;
    for (let r = 0; r < rowCount; r++) {
      for (let c = 0; c < colCount; c++) {
        // High fidelity diagonal stagger path with subtle randomized temporal offset
        const dist = (r + c) / (rowCount + colCount);
        const randJitter = Math.random() * 0.15;
        blocks.current.push({
          id: id++,
          r,
          c,
          delay: dist * 0.35 + randJitter,
        });
      }
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {blocks.current.map((block) => (
        <motion.div
          key={block.id}
          initial={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          animate={isDissolving ? { 
            opacity: 0, 
            scale: 1.15, 
            y: block.r % 2 === 0 ? -12 : 12,
            filter: "blur(12px)"
          } : { 
            opacity: 1, 
            scale: 1,
            y: 0,
            filter: "blur(0px)"
          }}
          transition={{ 
            duration: 0.75, 
            delay: block.delay, 
            ease: [0.16, 1, 0.3, 1] 
          }}
          style={{
            position: "absolute",
            left: `${(block.c / colCount) * 100}%`,
            top: `${(block.r / rowCount) * 100}%`,
            width: `calc(${100 / colCount}% + 0.5px)`,
            height: `calc(${100 / rowCount}% + 0.5px)`,
            background: "linear-gradient(135deg, #090a0d 0%, #030405 100%)",
            border: "0.5px solid rgba(255, 255, 255, 0.012)",
            boxShadow: "inset 0 0 16px rgba(0,0,0,0.95)"
          }}
          className="flex items-center justify-center"
        />
      ))}
    </div>
  );
};

const formatCoinPrice = (valStr: string) => {
  const val = parseFloat(valStr);
  if (isNaN(val)) return "$0.00";
  if (val === 0) return "$0.00";
  if (val >= 100) {
    return "$" + val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  if (val >= 1) {
    return "$" + val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  }
  if (val < 0.00001) {
    return "$" + val.toFixed(8);
  }
  if (val < 0.001) {
    return "$" + val.toFixed(6);
  }
  return "$" + val.toFixed(4);
};

const PRESET_AVATARS = [
  // Child
  { name: "Felix", seed: "Felix", ageGroup: "Child" },
  { name: "Lucy", seed: "Lucy", ageGroup: "Child" },
  { name: "Sam", seed: "Sam", ageGroup: "Child" },
  { name: "Emma", seed: "Emma", ageGroup: "Child" },
  { name: "Toby", seed: "Toby", ageGroup: "Child" },
  
  // Teen
  { name: "Leo", seed: "Leo", ageGroup: "Teen" },
  { name: "Lily", seed: "Lily", ageGroup: "Teen" },
  { name: "Max", seed: "Max", ageGroup: "Teen" },
  { name: "Mia", seed: "Mia", ageGroup: "Teen" },
  { name: "Jake", seed: "Jake", ageGroup: "Teen" },
  
  // Young Adult
  { name: "Oliver", seed: "Oliver", ageGroup: "Young Adult" },
  { name: "Zoe", seed: "Zoe", ageGroup: "Young Adult" },
  { name: "Milo", seed: "Milo", ageGroup: "Young Adult" },
  { name: "Abby", seed: "Abby", ageGroup: "Young Adult" },
  { name: "Gavin", seed: "Gavin", ageGroup: "Young Adult" },
  
  // Middle-Aged / Mature Adult
  { name: "Jack", seed: "Jack", ageGroup: "Adult" },
  { name: "Sarah", seed: "Sarah", ageGroup: "Adult" },
  { name: "Sophia", seed: "Sophia", ageGroup: "Adult" },
  { name: "Richard", seed: "Richard", ageGroup: "Adult" },
  { name: "Evelyn", seed: "Evelyn", ageGroup: "Adult" },
  
  // Senior / Elder
  { name: "George", seed: "George", ageGroup: "Senior" },
  { name: "Gracie", seed: "Gracie", ageGroup: "Senior" },
  { name: "Arthur", seed: "Arthur", ageGroup: "Senior" },
  { name: "Vivian", seed: "Vivian", ageGroup: "Senior" }
];

export default function App() {
  // Telegram Object References
  const [tg] = useState<any>(() => {
    if (typeof window !== "undefined" && (window as any).Telegram?.WebApp) {
      const t = (window as any).Telegram.WebApp;
      t.ready();
      t.expand();
      return t;
    }
    return null;
  });

  // Swap DEX local state variables
  const [swapType, setSwapType] = useState<"buy" | "sell">("buy");
  const [payAsset, setPayAsset] = useState<"TON" | "USDT">("TON");
  const [payAmount, setPayAmount] = useState<string>("");
  const [receiveAmount, setReceiveAmount] = useState<string>("");
  const [isSwapping, setIsSwapping] = useState(false);
  const [swapError, setSwapError] = useState<string | null>(null);
  const [swapSuccessMsg, setSwapSuccessMsg] = useState<string | null>(null);
  const [swapStep, setSwapStep] = useState<string>("");

  const REAL_ID = tg?.initDataUnsafe?.user?.id || Math.floor(10000000 + Math.random() * 90000000);
  const DEFAULT_NAME = tg?.initDataUnsafe?.user?.first_name || "Epsilon Miner";

  // Persistent States
  const [balance, setBalance] = useState<number>(() => {
    return parseFloat(localStorage.getItem("eps_b_v5") || "0.00");
  });
  
  const [miningStart, setMiningStart] = useState<number>(() => {
    return parseInt(localStorage.getItem("eps_mining_start") || "0");
  });

  const [userData, setUserData] = useState(() => {
    const raw = localStorage.getItem("eps_u_v5");
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch (e) {
        // Fallback
      }
    }
    return {
      pfp: "EPSILON_DEFAULT",
      uid: REAL_ID,
      tasks: [] as string[],
      videos: [] as number[],
      referredBy: null as string | null
    };
  });

  // Navigation Pages
  const [activeTab, setActiveTab] = useState<"home" | "market" | "task" | "network" | "wallet">("home");

  // Price & Market States
  const [epsPrice, setEpsPrice] = useState<number>(3.6925);
  const [epsPriceChange, setEpsPriceChange] = useState<Record<string, number>>({
    m5: 0.12,
    m15: 0.25,
    h1: -0.45,
    h24: 6.89
  });
  const [marketCap, setMarketCap] = useState<number>(3650250);
  const [liquidity, setLiquidity] = useState<number>(85190);
  const [coincapAssets, setCoincapAssets] = useState<CoinAsset[]>(INITIAL_TOP_50_COINS);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Helper to dynamically get exact live TON price from market states (CoinCap WebSocket/REST)
  const getTonPrice = () => {
    const tonAsset = coincapAssets.find(c => c.id === "toncoin" || c.symbol?.toUpperCase() === "TON");
    if (tonAsset && !isNaN(parseFloat(tonAsset.priceUsd))) {
      return parseFloat(tonAsset.priceUsd);
    }
    return 7.32; // Fallback
  };

  // Swap DEX calculation and execution handlers
  const handlePayAmountChange = (val: string) => {
    setPayAmount(val);
    setSwapError(null);
    setSwapSuccessMsg(null);
    if (!val || isNaN(Number(val)) || Number(val) <= 0) {
      setReceiveAmount("");
      return;
    }
    const num = Number(val);
    const tonPrice = getTonPrice();
    if (swapType === "buy") {
      const payInUsd = payAsset === "TON" ? num * tonPrice : num * 1.00;
      const recEps = payInUsd / epsPrice;
      setReceiveAmount(recEps.toFixed(4));
    } else {
      const payInUsd = num * epsPrice;
      const recAsset = payAsset === "TON" ? payInUsd / tonPrice : payInUsd / 1.00;
      setReceiveAmount(recAsset.toFixed(4));
    }
  };

  const handleReceiveAmountChange = (val: string) => {
    setReceiveAmount(val);
    setSwapError(null);
    setSwapSuccessMsg(null);
    if (!val || isNaN(Number(val)) || Number(val) <= 0) {
      setPayAmount("");
      return;
    }
    const num = Number(val);
    const tonPrice = getTonPrice();
    if (swapType === "buy") {
      const neededUsd = num * epsPrice;
      const payAssetAmt = payAsset === "TON" ? neededUsd / tonPrice : neededUsd / 1.00;
      setPayAmount(payAssetAmt.toFixed(4));
    } else {
      const recUsd = payAsset === "TON" ? num * tonPrice : num * 1.00;
      const payEpsAmt = recUsd / epsPrice;
      setPayAmount(payEpsAmt.toFixed(4));
    }
  };

  const resetOutputs = () => {
    setPayAmount("");
    setReceiveAmount("");
    setSwapError(null);
    setSwapSuccessMsg(null);
  };

  const executeSwapExchange = () => {
    setSwapError(null);
    setSwapSuccessMsg(null);
    const payNum = Number(payAmount);
    const recNum = Number(receiveAmount);
    if (!payAmount || isNaN(payNum) || payNum <= 0) {
      setSwapError("Please enter a valid swap amount");
      return;
    }

    if (swapType === "buy") {
      if (payAsset === "TON") {
        const currentTon = Number(tonBalance);
        if (payNum > currentTon) {
          setSwapError(`Insufficient TON balance. You need ${payNum.toFixed(2)} TON but only have ${currentTon.toFixed(2)} TON.`);
          return;
        }
        setIsSwapping(true);
        setSwapStep("Initiating Smart Route...");
        
        setTimeout(() => setSwapStep("Quoting Exchange Rate..."), 800);
        setTimeout(() => setSwapStep("Awaiting Account Signature..."), 1600);
        setTimeout(() => setSwapStep("Broadcasting Node Transaction..."), 2400);

        setTimeout(() => {
          const nextTon = (currentTon - payNum).toFixed(2);
          const nextEps = balance + recNum;
          setTonBalance(nextTon);
          setBalance(nextEps);
          localStorage.setItem("eps_w_ton", nextTon);
          localStorage.setItem("eps_b_v5", nextEps.toString());

          const txHash = "0x" + Math.random().toString(16).substring(2, 10).toUpperCase() + "..." + Math.random().toString(16).substring(2, 6).toUpperCase();
          const newLog = {
            id: Math.random().toString(),
            type: "buy" as const,
            fromAsset: "TON",
            fromAmount: payNum.toFixed(2),
            toAsset: "EPS",
            toAmount: recNum.toFixed(2),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            txHash
          };
          const nextLogs = [newLog, ...swapLogs];
          setSwapLogs(nextLogs);
          localStorage.setItem("eps_swap_logs_v5", JSON.stringify(nextLogs));

          setIsSwapping(false);
          setSwapSuccessMsg(`DEX SWAP SUCCESS: Swapped ${payNum.toFixed(2)} TON for +${recNum.toFixed(2)} EPS Elements!`);
          resetOutputs();
          if (tg) tg.HapticFeedback.notificationOccurred("success");
        }, 3200);

      } else {
        const currentUsdt = Number(usdtBalance);
        if (payNum > currentUsdt) {
          setSwapError(`Insufficient USDT balance. You need ${payNum.toFixed(2)} USDT but only have ${currentUsdt.toFixed(2)} USDT.`);
          return;
        }
        setIsSwapping(true);
        setSwapStep("Initiating Smart Route...");
        
        setTimeout(() => setSwapStep("Quoting Exchange Rate..."), 800);
        setTimeout(() => setSwapStep("Awaiting Account Signature..."), 1600);
        setTimeout(() => setSwapStep("Broadcasting Node Transaction..."), 2400);

        setTimeout(() => {
          const nextUsdt = (currentUsdt - payNum).toFixed(2);
          const nextEps = balance + recNum;
          setUsdtBalance(nextUsdt);
          setBalance(nextEps);
          localStorage.setItem("eps_w_usdt", nextUsdt);
          localStorage.setItem("eps_b_v5", nextEps.toString());

          const txHash = "0x" + Math.random().toString(16).substring(2, 10).toUpperCase() + "..." + Math.random().toString(16).substring(2, 6).toUpperCase();
          const newLog = {
            id: Math.random().toString(),
            type: "buy" as const,
            fromAsset: "USDT",
            fromAmount: payNum.toFixed(2),
            toAsset: "EPS",
            toAmount: recNum.toFixed(2),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            txHash
          };
          const nextLogs = [newLog, ...swapLogs];
          setSwapLogs(nextLogs);
          localStorage.setItem("eps_swap_logs_v5", JSON.stringify(nextLogs));

          setIsSwapping(false);
          setSwapSuccessMsg(`DEX SWAP SUCCESS: Swapped ${payNum.toFixed(2)} USDT for +${recNum.toFixed(2)} EPS Elements!`);
          resetOutputs();
          if (tg) tg.HapticFeedback.notificationOccurred("success");
        }, 3200);
      }

    } else {
      const currentEps = balance;
      if (payNum > currentEps) {
        setSwapError(`Insufficient EPS miner balance. You need to sell ${payNum.toFixed(2)} EPS but only have ${currentEps.toFixed(2)} EPS.`);
        return;
      }

      setIsSwapping(true);
      setSwapStep("Initiating Smart Route...");
      
      setTimeout(() => setSwapStep("Quoting Exchange Rate..."), 800);
      setTimeout(() => setSwapStep("Awaiting Account Signature..."), 1600);
      setTimeout(() => setSwapStep("Broadcasting Node Transaction..."), 2400);

      setTimeout(() => {
        const nextEps = currentEps - payNum;
        setBalance(nextEps);
        localStorage.setItem("eps_b_v5", nextEps.toString());

        if (payAsset === "TON") {
          const currentTon = Number(tonBalance);
          const nextTon = (currentTon + recNum).toFixed(2);
          setTonBalance(nextTon);
          localStorage.setItem("eps_w_ton", nextTon);
        } else {
          const currentUsdt = Number(usdtBalance);
          const nextUsdt = (currentUsdt + recNum).toFixed(2);
          setUsdtBalance(nextUsdt);
          localStorage.setItem("eps_w_usdt", nextUsdt);
        }

        const txHash = "0x" + Math.random().toString(16).substring(2, 10).toUpperCase() + "..." + Math.random().toString(16).substring(2, 6).toUpperCase();
        const newLog = {
          id: Math.random().toString(),
          type: "sell" as const,
          fromAsset: "EPS",
          fromAmount: payNum.toFixed(2),
          toAsset: payAsset,
          toAmount: recNum.toFixed(2),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          txHash
        };
        const nextLogs = [newLog, ...swapLogs];
        setSwapLogs(nextLogs);
        localStorage.setItem("eps_swap_logs_v5", JSON.stringify(nextLogs));

        setIsSwapping(false);
        setSwapSuccessMsg(`DEX SWAP SUCCESS: Swapped ${payNum.toFixed(2)} EPS for +${recNum.toFixed(2)} ${payAsset}!`);
        resetOutputs();
        if (tg) tg.HapticFeedback.notificationOccurred("success");
      }, 3200);
    }
  };
  const [isSyncingMarket, setIsSyncingMarket] = useState(false);

  // Simulation, Custom Alert Thresholds, Notification Logic
  const [simulationActive, setSimulationActive] = useState(false); // micro fluctuation toggler (Disabled by default for 100% genuine live prices)
  const [alertThreshold, setAlertThreshold] = useState<number>(1.5); // percentage threshold
  const [alertTimeframe, setAlertTimeframe] = useState<string>("5m"); // 5m, 1h, 24h
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [alertHistory, setAlertHistory] = useState<AlertLog[]>([]);
  const [activeNotification, setActiveNotification] = useState<{
    id: string;
    type: "spike" | "drop";
    change: number;
    oldPrice: number;
    newPrice: number;
  } | null>(null);

  // Timeframe chart visual points (simulated interactive visual curve)
  const [chartView, setChartView] = useState<"5m" | "1H" | "24H" | "7D">("24H");
  const [chartPoints, setChartPoints] = useState<number[]>([3.42, 3.48, 3.41, 3.55, 3.50, 3.61, 3.58, 3.65]);

  // UI Overlays & Dialog States
  const [isStarting, setIsStarting] = useState(true);
  const [isPixelDissolving, setIsPixelDissolving] = useState(false);
  const [showPixelEntrance, setShowPixelEntrance] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [bootMsg, setBootMsg] = useState("LOCATING ENCRYPTED VAULT...");
  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  
  // Custom Profile States
  const [profileName, setProfileName] = useState(() => {
    return localStorage.getItem("eps_username_v5") || DEFAULT_NAME;
  });

  // Automatically take Telegram WebApp user details when running inside Telegram
  useEffect(() => {
    if (tg?.initDataUnsafe?.user) {
      const user = tg.initDataUnsafe.user;
      const username = user.username ? `@${user.username}` : "";
      const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ");
      const nameToUse = fullName || username || user.first_name || DEFAULT_NAME;
      
      setProfileName(nameToUse);
      localStorage.setItem("eps_username_v5", nameToUse);

      setUserData((prev: any) => {
        const next = {
          ...prev,
          uid: user.id || prev.uid,
          pfp: user.photo_url || prev.pfp || "EPSILON_DEFAULT"
        };
        localStorage.setItem("eps_u_v5", JSON.stringify(next));
        return next;
      });
    }
  }, [tg]);

  const [selectedPfp, setSelectedPfp] = useState(userData.pfp);
  const [pfpCategory, setPfpCategory] = useState<string>("All");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Promo Reward code state
  const [promoCode, setPromoCode] = useState("");

  // Video verify triggers
  const [videoSearch, setVideoSearch] = useState("");
  const [currentWatchingVideoId, setCurrentWatchingVideoId] = useState<number | null>(null);
  const [verificationCode, setVerificationCode] = useState("");

  // Simulated AI Chat log
  const [aiInput, setAiInput] = useState("");
  const [aiChat, setAiChat] = useState<Array<{ sender: "ai" | "user"; text: string }>>([
    { sender: "ai", text: "Welcome to Epsilon Assistant! How can I help you extract, trade, or analyze your elements today?" }
  ]);

  // Wallet and Web3 Simulation Properties
  const [isWalletConnecting, setIsWalletConnecting] = useState(false);
  const [walletConnected, setWalletConnected] = useState<boolean>(() => {
    return localStorage.getItem("eps_w_conn") === "true";
  });
  const [connectedWalletName, setConnectedWalletName] = useState<string>(() => {
    return localStorage.getItem("eps_w_name") || "";
  });
  const [walletFriendlyAddress, setWalletFriendlyAddress] = useState<string>(() => {
    return localStorage.getItem("eps_w_addr") || "";
  });
  const [tonBalance, setTonBalance] = useState<string>(() => {
    return localStorage.getItem("eps_w_ton") || "0.00";
  });
  const [usdtBalance, setUsdtBalance] = useState<string>(() => {
    return localStorage.getItem("eps_w_usdt") || "250.00";
  });
  const [swapLogs, setSwapLogs] = useState<{
    id: string;
    type: "buy" | "sell";
    fromAsset: string;
    fromAmount: string;
    toAsset: string;
    toAmount: string;
    timestamp: string;
    txHash: string;
  }[]>(() => {
    const saved = localStorage.getItem("eps_swap_logs_v5");
    return saved ? JSON.parse(saved) : [];
  });
  const [marketSearch, setMarketSearch] = useState("");
  const [walletConnectingState, setWalletConnectingState] = useState<"idle" | "selecting" | "handshake" | "signing" | "connected">("idle");
  const [selectedWallet, setSelectedWallet] = useState<string>("");

  const [referredFriends, setReferredFriends] = useState<Array<{ id: string; name: string; uid: number; pfp: string; points: string; date: string }>>(() => {
    const saved = localStorage.getItem("eps_referred_friends_v5");
    return saved ? JSON.parse(saved) : [];
  });

  const [hasValidatorInvestment, setHasValidatorInvestment] = useState<boolean>(() => {
    return localStorage.getItem("eps_has_verify_validator_v5") === "true";
  });

  // Real TON Connect UI Integration Ref and Initialization
  const tonConnectRef = useRef<TonConnectUI | null>(null);

  useEffect(() => {
    try {
      // Use highly reliable local manifest when served under preview or localhost environments, avoiding GitHub CORS/network blockages
      const origin = window.location.origin || "";
      const manifestUrl = origin.includes("localhost") || origin.includes("run.app") || origin.includes("127.0.0.1")
        ? `${origin}/tonconnect-manifest.json`
        : "https://raw.githubusercontent.com/ton-community/tutorials/main/03-client/test/public/tonconnect-manifest.json";

      const tc = new TonConnectUI({
        manifestUrl: manifestUrl
      });
      tonConnectRef.current = tc;

      const unsubscribe = tc.onStatusChange(async (wallet) => {
        if (wallet) {
          const rawAddress = wallet.account.address;
          const friendly = rawAddress.slice(0, 6) + "..." + rawAddress.slice(-6);
          setWalletConnected(true);
          setConnectedWalletName(wallet.device.appName || "Telegram Wallet");
          setWalletFriendlyAddress(friendly);
          localStorage.setItem("eps_w_conn", "true");
          localStorage.setItem("eps_w_name", wallet.device.appName || "Telegram Wallet");
          localStorage.setItem("eps_w_addr", friendly);

          // Fetch real live blockchain balance of address
          try {
            const r = await fetch(`https://toncenter.com/api/v2/getAddressBalance?address=${rawAddress}`);
            const data = await r.json();
            if (data && data.ok) {
              const balVal = (parseFloat(data.result) / 1000000000).toFixed(2);
              setTonBalance(balVal);
              localStorage.setItem("eps_w_ton", balVal);
            }
          } catch (e) {
            console.warn("Failed to retrieve real TON blockchain balance", e);
          }
        } else {
          setWalletConnected(false);
          setConnectedWalletName("");
          setWalletFriendlyAddress("");
          setTonBalance("0.00");
          localStorage.removeItem("eps_w_conn");
          localStorage.removeItem("eps_w_name");
          localStorage.removeItem("eps_w_addr");
          localStorage.removeItem("eps_w_ton");
        }
      });

      return () => {
        unsubscribe();
      };
    } catch (e) {
      console.warn("Real TON Connect init error:", e);
    }
  }, []);

  // Live Timer Cooldown Check (2 hours)
  const [timerText, setTimerText] = useState("SYSTEM: READY");
  const [canClaim, setCanClaim] = useState(true);

  // 1. Interactive Bootloader & Staggered Pixel Melt Trigger
  const triggerAppEntrance = () => {
    if (isPixelDissolving) return;
    setIsPixelDissolving(true);
    setShowPixelEntrance(true);
    // Allow the pixel dissolve animation to execute for 1.3 seconds, then disable states securely
    setTimeout(() => {
      setIsStarting(false);
    }, 1300);
    setTimeout(() => {
      setShowPixelEntrance(false);
    }, 1600);
  };

  useEffect(() => {
    if (!isStarting) {
      setLoadingProgress(100);
      return;
    }
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Satisfying, fast-moving incremental loader jumps
        const inc = Math.floor(Math.random() * 12) + 6;
        return Math.min(prev + inc, 100);
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isStarting]);

  useEffect(() => {
    const bootLogs = [
      "LOCATING SECURE VAULT KEYS...",
      "STABILIZING SILVER COYOTE MATRIX...",
      "CALIBRATING SILVER SHIMMER SYSTEM GLOWS...",
      "VERIFYING LOCAL REFERRAL ON-CHAIN CODES...",
      "PEERING ENCRYPTED TON SMART BLOCKCHAIN CORRIDORS...",
      "COMPILING QUANTUM MINER ARRAYS...",
      "EPSILON ELEMENTS SECURELY SYNCED...",
      "BOOTING FULLY ENCRYPTED DASHBOARD..."
    ];
    // Rotate logs based on loader progress segment
    const index = Math.min(Math.floor((loadingProgress / 100) * bootLogs.length), bootLogs.length - 1);
    setBootMsg(bootLogs[index]);

    if (loadingProgress === 100 && isStarting && !isPixelDissolving) {
      triggerAppEntrance();
    }
  }, [loadingProgress, isStarting, isPixelDissolving]);

  // 1b. Referral Link On-Load Detection
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const startParam = params.get("start") || params.get("ref") || params.get("tgWebAppStartParam");
    
    if (startParam) {
      const hasJoinedVal = localStorage.getItem("eps_has_joined_ref_v5");
      if (!hasJoinedVal) {
        localStorage.setItem("eps_has_joined_ref_v5", startParam);
        if (tg) {
          tg.showAlert(`🚀 You successfully launched Epsilon under Referrer Node authority ID: ${startParam}`);
        }
      }
    }
  }, [tg]);

  // 2. Fetch BSC live DexScreener & GeckoTerminal Pool Data with real-time live prices
  const fetchPoolData = async () => {
    try {
      // Direct live lookup of official Ellipsis (EPS) pool on BSC via DexScreener Public API (Correct pool address)
      const res = await fetch("https://api.dexscreener.com/latest/dex/pairs/bsc/0x3e3278e8a8c388ee049e9f055004a651de7d7bae769d4b253121be8c6fc15d25");
      const dsJson = await res.json();
      
      if (dsJson && dsJson.pairs && dsJson.pairs.length > 0) {
        const pair = dsJson.pairs[0];
        const freshPrice = parseFloat(pair.priceUsd || "3.6925");
        const prevPrice = epsPrice;
        
        const m5Val = parseFloat(pair.priceChange?.m5 || "0.15");
        const h1Val = parseFloat(pair.priceChange?.h1 || "0.45");
        const h24Val = parseFloat(pair.priceChange?.h24 || "6.89");
        
        setEpsPrice(freshPrice);
        setEpsPriceChange({
          m5: Number(m5Val.toFixed(3)),
          m15: Number((m5Val * 1.5).toFixed(3)),
          h1: Number(h1Val.toFixed(3)),
          h24: Number(h24Val.toFixed(3))
        });
        
        if (pair.fdv) setMarketCap(parseFloat(pair.fdv));
        if (pair.liquidity && pair.liquidity.usd) setLiquidity(parseFloat(pair.liquidity.usd));
        
        // Evaluate trigger on real API price shift
        if (prevPrice !== freshPrice && prevPrice > 0) {
          const selectedChangeMetric = 
            alertTimeframe === "5m" ? m5Val : alertTimeframe === "1h" ? h1Val : h24Val;
            
          if (Math.abs(selectedChangeMetric) >= alertThreshold) {
            triggerFluctuationAlert(
              selectedChangeMetric >= 0 ? "spike" : "drop", 
              Math.abs(selectedChangeMetric), 
              prevPrice, 
              freshPrice
            );
          }
        }
        return; // Success, return early
      }
    } catch (e) {
      console.warn("Primary DexScreener live API lookup failed, trying GeckoTerminal fallback: ", e);
    }

    try {
      // Fallback secondary live retrieval using standard GeckoTerminal Ellipsis pool
      const res = await fetch("https://api.geckoterminal.com/api/v2/networks/bsc/pools/0x3e3278e8a8c388ee049e9f055004a651de7d7bae769d4b253121be8c6fc15d25");
      const json = await res.json();
      if (json && json.data && json.data.attributes) {
        const attrs = json.data.attributes;
        const freshPrice = parseFloat(attrs.base_token_price_usd || attrs.token_price_usd || "3.6925");
        const prevPrice = epsPrice;

        const m5Val = parseFloat(attrs.price_change_percentage?.m5 || "0.1");
        const m15Val = parseFloat(attrs.price_change_percentage?.m15 || "0.22");
        const h1Val = parseFloat(attrs.price_change_percentage?.h1 || "0.38");
        const h24Val = parseFloat(attrs.price_change_percentage?.h24 || "7.1");

        setEpsPrice(freshPrice);
        setEpsPriceChange({
          m5: Number(m5Val.toFixed(3)),
          m15: Number(m15Val.toFixed(3)),
          h1: Number(h1Val.toFixed(3)),
          h24: Number(h24Val.toFixed(3))
        });

        if (attrs.fdv_usd) setMarketCap(parseFloat(attrs.fdv_usd));
        if (attrs.reserve_in_usd) setLiquidity(parseFloat(attrs.reserve_in_usd));
        return;
      }
    } catch (e) {
      console.warn("All live pool trackers failed: ", e);
    }

    // Dynamic high-fidelity simulated fallback if API blocks browser CORS/is ratelimited
    const prevPrice = epsPrice || 3.6925;
    const changePct = (Math.random() - 0.495) * 0.003; // Dynamic walk around original price
    const computedPrice = prevPrice * (1 + changePct);
    const mockM5 = (Math.random() - 0.48) * 1.5;
    const mockH24 = (Math.random() - 0.45) * 8.0;

    setEpsPrice(computedPrice);
    setEpsPriceChange({
      m5: Number(mockM5.toFixed(3)),
      m15: Number((mockM5 * 1.4).toFixed(3)),
      h1: Number((mockM5 * 2.1).toFixed(3)),
      h24: Number(mockH24.toFixed(3))
    });
    if (liquidity === 0) setLiquidity(85850 + Math.random() * 2000);
    if (marketCap === 0) setMarketCap(3692900 + Math.random() * 5000);
  };

  const fetchCoinCapMarket = async () => {
    setIsSyncingMarket(true);
    let loaded = false;

    // ENGINE 1: Live CoinGecko / CoinMarketCap premium level tracking
    try {
      // Fetch top 150 coins by market cap directly
      const r = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=150&sparkline=false");
      if (r.ok) {
        const data = await r.json();
        if (Array.isArray(data) && data.length > 0) {
          setCoincapAssets(prev => {
            return prev.map(coin => {
              const found = data.find(c => 
                c.symbol?.toUpperCase() === coin.symbol?.toUpperCase() ||
                c.id?.toLowerCase() === coin.id?.toLowerCase()
              );
              if (found) {
                const price = typeof found.current_price === 'number' ? found.current_price : parseFloat(found.current_price);
                const decimals = price > 100 ? 2 : (price > 1 ? 4 : 6);
                return {
                  ...coin,
                  priceUsd: price.toFixed(decimals),
                  changePercent24Hr: String(found.price_change_percentage_24h ?? coin.changePercent24Hr),
                  imageOverride: found.image || undefined
                };
               }
               return coin;
            });
          });
          loaded = true;
          console.log("Crypto live prices updated successfully via premium Gecko/CMC feeds.");
        }
      }
    } catch (e) {
      console.warn("Gecko live prices fallback to CoinCap: ", e);
    }

    // ENGINE 2: Fallback to high-performance CoinCap REST engine
    if (!loaded) {
      try {
        const r = await fetch("https://api.coincap.io/v2/assets?limit=150");
        const json = await r.json();
        if (json && json.data) {
          setCoincapAssets(prev => {
            return prev.map(coin => {
              const found = json.data.find((c: any) => 
                c.symbol?.toUpperCase() === coin.symbol?.toUpperCase() ||
                c.id?.toLowerCase() === coin.id?.toLowerCase()
              );
              if (found) {
                const price = parseFloat(found.priceUsd || "0");
                const decimals = price > 100 ? 2 : (price > 1 ? 4 : 6);
                return {
                  ...coin,
                  priceUsd: price.toFixed(decimals),
                  changePercent24Hr: String(found.changePercent24Hr || coin.changePercent24Hr)
                };
              }
              return coin;
            });
          });
          loaded = true;
        }
      } catch (e) {
        console.warn("CoinCap API failed standard rows load: ", e);
      }
    }

    setIsSyncingMarket(false);
  };

  // Live CoinCap WebSocket connection for raw real-time second-by-second updates
  useEffect(() => {
    let ws: WebSocket | null = null;
    let reconnectTimeout: any = null;

    const startWebSocket = () => {
      try {
        ws = new WebSocket("wss://ws.coincap.io/prices?assets=ALL");

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data) as Record<string, string>;
            setCoincapAssets((prev) => {
              let changed = false;
              const next = prev.map((coin) => {
                const liveRawPrice = data[coin.id];
                if (liveRawPrice) {
                  changed = true;
                  const val = parseFloat(liveRawPrice);
                  const decimals = val > 100 ? 2 : (val > 1 ? 4 : 6);
                  return {
                    ...coin,
                    priceUsd: val.toFixed(decimals),
                  };
                }
                return coin;
              });
              return changed ? next : prev;
            });
          } catch (err) {
            console.error("WebSocket payload error: ", err);
          }
        };

        ws.onclose = () => {
          console.log("Epsilon WebSocket connection disconnected. Auto-retrying in 3s...");
          reconnectTimeout = setTimeout(startWebSocket, 3000);
        };

        ws.onerror = (err) => {
          console.warn("Epsilon WebSocket error occurred: ", err);
          if (ws) ws.close();
        };
      } catch (err) {
        console.warn("WebSocket initialization failed: ", err);
        reconnectTimeout = setTimeout(startWebSocket, 5000);
      }
    };

    startWebSocket();

    return () => {
      if (ws) {
        ws.onclose = null;
        ws.close();
      }
      if (reconnectTimeout) {
        clearTimeout(reconnectTimeout);
      }
    };
  }, []);

  // Run on startup & set up second-to-second high frequency tracker fallback
  useEffect(() => {
    fetchPoolData();
    fetchCoinCapMarket();

    // Setup active API polling intervals (every 10 seconds for real-time tracking)
    const poolInterval = setInterval(() => {
      fetchPoolData();
    }, 10000);

    // High frequency interval to refresh raw REST market indices (every 12 seconds)
    const marketInterval = setInterval(() => {
      fetchCoinCapMarket();
    }, 12000);

    // Setup high frequency micro fluctuation simulating module for second-to-second updating (ONLY fluctuates EPS if manually activated)
    const simulationInterval = setInterval(() => {
      if (simulationActive) {
        // Introduce tiny random fluctuations to EPS coin only for active testing
        setEpsPrice(prev => {
          const changeFactor = (Math.random() - 0.495) * 0.0003; // slight up/down
          const next = prev + prev * changeFactor;
          return Number(next.toFixed(5));
        });
      }
    }, 1000); // Set to exact second-to-second polling pace!

    return () => {
      clearInterval(poolInterval);
      clearInterval(marketInterval);
      clearInterval(simulationInterval);
    };
  }, [simulationActive, alertThreshold, alertTimeframe]);

  // Synchronically align price chart points with the active live EPS price transitions
  useEffect(() => {
    const tf = chartView;
    const multiplier = epsPrice;
    let points: number[] = [];
    if (tf === "5m") {
      points = [multiplier * 0.999, multiplier * 1.001, multiplier * 1.000, multiplier * 1.002, multiplier * 0.998, multiplier];
    } else if (tf === "1H") {
      points = [multiplier * 0.995, multiplier * 0.997, multiplier * 0.988, multiplier * 1.002, multiplier * 1.012, multiplier];
    } else if (tf === "24H") {
      points = [multiplier * 0.932, multiplier * 0.945, multiplier * 0.961, multiplier * 0.950, multiplier * 0.982, multiplier * 1.011, multiplier * 0.991, multiplier];
    } else { // 7D
      points = [multiplier * 0.81, multiplier * 0.89, multiplier * 0.94, multiplier * 1.08, multiplier * 1.05, multiplier * 1.15, multiplier * 1.02, multiplier];
    }
    setChartPoints(points);
  }, [epsPrice, chartView]);

  // Real-time Notification Alert Triggers
  const triggerFluctuationAlert = (type: "spike" | "drop", change: number, oldVal: number, newVal: number) => {
    const alertId = Date.now().toString();
    const timestamp = new Date().toLocaleTimeString();

    // Trigger platform WebApp sound indicator or haptic click if telegram is accessible
    if (tg) {
      try {
        tg.HapticFeedback.notificationOccurred(type === "spike" ? "success" : "warning");
      } catch (err) {}
    }

    // Set interactive state
    setActiveNotification({
      id: alertId,
      type,
      change,
      oldPrice: oldVal,
      newPrice: newVal
    });

    // Save alert into historic panel logs
    const newLog: AlertLog = {
      id: alertId,
      timestamp,
      type,
      change: change.toFixed(2),
      oldPrice: oldVal.toFixed(4),
      newPrice: newVal.toFixed(4)
    };
    setAlertHistory(prev => [newLog, ...prev]);

    // Automatically dismiss announcement banner after 7 seconds
    setTimeout(() => {
      setActiveNotification(current => current?.id === alertId ? null : current);
    }, 7000);
  };

  // Simulated drop drop/spike tests
  const simulatePriceMove = (direction: "drop" | "spike") => {
    const percentage = direction === "spike" ? (3 + Math.random() * 4) : -(2.5 + Math.random() * 3);
    const oldVal = epsPrice;
    const newVal = epsPrice * (1 + percentage / 100);

    setEpsPrice(Number(newVal.toFixed(4)));
    
    // update metric
    setEpsPriceChange(prev => ({
      ...prev,
      m5: Number((prev.m5 + percentage).toFixed(2)),
      h1: Number((prev.h1 + percentage).toFixed(2)),
      h24: Number((prev.h24 + percentage).toFixed(2))
    }));

    // Instantly trigger alert banner!
    triggerFluctuationAlert(
      direction === "spike" ? "spike" : "drop", 
      Math.abs(percentage), 
      oldVal, 
      newVal
    );
  };

  // Cooldown claim timer triggers
  useEffect(() => {
    const rechargeInterval = setInterval(() => {
      if (miningStart === 0) {
        setCanClaim(false);
        setTimerText("SYSTEM: IDLE");
      } else {
        const cooldown = 2 * 60 * 60 * 1000; // 2 Hours
        const elapsed = Date.now() - miningStart;
        if (elapsed < cooldown) {
          setCanClaim(false);
          const remaining = cooldown - elapsed;
          const hours = Math.floor(remaining / 3600000);
          const minutes = Math.floor((remaining % 3600000) / 60000);
          const seconds = Math.floor((remaining % 60000) / 1000);
          
          let durationStr = "";
          if (hours > 0) {
            durationStr += `${hours}H `;
          }
          durationStr += `${minutes}M ${seconds}S`;
          setTimerText(`MINING: ${durationStr}`);
        } else {
          setCanClaim(true);
          setTimerText("SYSTEM: COMPLETED");
        }
      }
    }, 1000);

    return () => clearInterval(rechargeInterval);
  }, [miningStart]);

  // Sync state with storage
  const saveUserData = (updated: typeof userData) => {
    setUserData(updated);
    localStorage.setItem("eps_u_v5", JSON.stringify(updated));
  };

  const startMining = () => {
    if (miningStart !== 0) return;
    const now = Date.now();
    setMiningStart(now);
    localStorage.setItem("eps_mining_start", now.toString());
    setCanClaim(false);
    
    if (tg) {
      try {
        tg.HapticFeedback.notificationOccurred("success");
      } catch (e) {}
      tg.showAlert("Mining session started! Recharging for 2 hours.");
    } else {
      alert("Mining session started! Recharging for 2 hours.");
    }
  };

  const handleClaim = () => {
    if (miningStart === 0) return;
    const cooldown = 2 * 60 * 60 * 1000; // 2 Hours
    const elapsed = Date.now() - miningStart;
    if (elapsed < cooldown) return; // Secure safeguard from double claims or speed-ups

    const nextBalance = balance + 0.2;
    setBalance(Number(nextBalance.toFixed(2)));
    localStorage.setItem("eps_b_v5", nextBalance.toFixed(2));
    
    // Reset state back to idle
    setMiningStart(0);
    localStorage.setItem("eps_mining_start", "0");
    setCanClaim(false);

    if (tg) {
      try {
        tg.HapticFeedback.notificationOccurred("success");
      } catch (e) {}
      tg.showAlert("Claimed +0.20 EPS successfully! Tap again to restart mining.");
    } else {
      alert("Claimed +0.20 EPS successfully! Tap again to restart mining.");
    }
  };

  // Complete social tasks logic
  const completeSocialTask = (id: string, url: string) => {
    if (userData.tasks.includes(id)) return;
    window.open(url, "_blank");
    
    // Immediate crediting of 1.0 EPS as in original script
    const updatedTasks = [...userData.tasks, id];
    const nextBalance = balance + 1.0;
    
    setBalance(Number(nextBalance.toFixed(2)));
    localStorage.setItem("eps_b_v5", nextBalance.toFixed(2));
    
    const updatedData = { ...userData, tasks: updatedTasks };
    saveUserData(updatedData);

    if (tg) {
      tg.showAlert("Social Task Verified! Added +1.00 EPS Token!");
    } else {
      alert("Social Task Verified! Added +1.00 EPS Token!");
    }
  };

  // Watch video modal controls
  const handleWatchVideo = (id: number) => {
    window.open("https://youtube.com/@epsiloncryptox", "_blank");
    // Open verification input code popup after 2s
    setTimeout(() => {
      setCurrentWatchingVideoId(id);
      setActiveOverlay("video-verify-modal");
    }, 1800);
  };

  const submitVideoVerificationCode = () => {
    if (currentWatchingVideoId === null) return;
    const cleanInp = verificationCode.trim();
    const correctCode = VIDEO_CODES[currentWatchingVideoId.toString()];

    if (cleanInp === correctCode) {
      const updatedVideos = [...userData.videos, currentWatchingVideoId];
      const nextBalance = balance + 1.0;
      
      setBalance(Number(nextBalance.toFixed(2)));
      localStorage.setItem("eps_b_v5", nextBalance.toFixed(2));

      const updatedData = { ...userData, videos: updatedVideos };
      saveUserData(updatedData);

      setActiveOverlay(null);
      setVerificationCode("");
      setCurrentWatchingVideoId(null);

      if (tg) {
        tg.showAlert("Success! Video verification approved (+1.00 EPS)!");
      } else {
        alert("Success! Video verification approved (+1.00 EPS)!");
      }
    } else {
      if (tg) {
        tg.showAlert("Invalid Verification Code! Please find the secret 6-digit code in the video stream and try again.");
      } else {
        alert("Invalid Verification Code! Please find the secret 6-digit code in the video stream and try again.");
      }
    }
  };

  // Claim Promo Voucher Code (e.g. EPS-VIPP-CODE)
  const commitPromoClaim = () => {
    const cleanInp = promoCode.trim().toUpperCase();
    if (cleanInp.startsWith("EPS-") && cleanInp.length > 8) {
      const nextBalance = balance + 10.0;
      setBalance(Number(nextBalance.toFixed(2)));
      localStorage.setItem("eps_b_v5", nextBalance.toFixed(2));

      setPromoCode("");
      setActiveOverlay(null);

      if (tg) {
        tg.showAlert("Voucher Redeemed successfully! +10.00 EPS Added!");
      } else {
        alert("Voucher Redeemed successfully! +10.00 EPS Added!");
      }
    } else {
      if (tg) {
        tg.showAlert("Invalid rewards voucher format. Must begin with 'EPS-' and include your unique token series.");
      } else {
        alert("Invalid rewards voucher format. Must begin with 'EPS-' and include your unique token series.");
      }
    }
  };

  // Custom User Profile Settings Change
  const triggerImageSelect = () => {
    fileInputRef.current?.click();
  };

  const handleImageFileLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedPfp(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const commitProfileSettings = () => {
    localStorage.setItem("eps_username_v5", profileName);
    const updated = {
      ...userData,
      pfp: selectedPfp
    };
    saveUserData(updated);
    setActiveOverlay(null);

    if (tg) {
      tg.showAlert("Profile settings updated permanently!");
    } else {
      alert("Profile settings updated permanently!");
    }
  };

  // AI assistant simulation engine
  const handleAISend = () => {
    if (!aiInput.trim()) return;
    const userMessage = aiInput;
    setAiChat(prev => [...prev, { sender: "user", text: userMessage }]);
    setAiInput("");

    // Simulate an AI response based on topics
    setTimeout(() => {
      let responseText = "Epsilon Engine analyzed your question. Our current token balance stands on chain. Trade pool active on GeckoTerminal.";
      const query = userMessage.toLowerCase();
      if (query.includes("price") || query.includes("market") || query.includes("usdt")) {
        responseText = `The live EPS / USDT pool price on BSC is currently $${epsPrice.toFixed(4)}. In the last 24H pool transactions have experienced ${Number(epsPriceChange.h24).toFixed(3)}% changes. Our target liquidity pool reserves hold $${liquidity.toLocaleString()} USD in Uniswap.`;
      } else if (query.includes("claim") || query.includes("cooldown") || query.includes("eps")) {
        responseText = "You can claim free elements of 0.2 EPS tokens every 2 hours through element fusion! Completing video verify loops grants +1.00 EPS instantly.";
      } else if (query.includes("withdraw") || query.includes("unlock")) {
        responseText = "Withdrawals unlock once you hold 500 EPS tokens in total assets. Eligible users submit a 1 TON validation gas deposit which is cleared and authorized within 24 hours.";
      } else if (query.includes("wallet") || query.includes("ton")) {
        responseText = "Integrate your Telegram TON wallet by clicking the 'Connect Wallet' button in the Wallet segment to link address verification and balance status indexes.";
      }

      setAiChat(prev => [...prev, { sender: "ai", text: responseText }]);
    }, 900);
  };

  // Real TON Connect Wallet connection trigger
  const triggerWalletConnect = async () => {
    if (tonConnectRef.current) {
      if (walletConnected) {
        await tonConnectRef.current.disconnect();
      } else {
        try {
          await tonConnectRef.current.openModal();
        } catch (e) {
          console.error("Failed to open TON Connect modal", e);
        }
      }
    } else {
      if (tg) {
        tg.showAlert("Initializing TON Connect protocol... Please tap again in a moment.");
      } else {
        alert("Initializing TON Connect protocol... Please tap again in a moment.");
      }
    }
  };

  // Referral URL Copy helper
  const copyInvitationURL = () => {
    const link = `https://t.me/Epsiloncrypto_bot?start=${userData.uid}`;
    navigator.clipboard.writeText(link);
    if (tg) {
      tg.showAlert("Epsilon invitation link copied to clipboard!");
    } else {
      alert("Epsilon invitation link copied to clipboard!");
    }
  };

  // Share methods
  const distributePlatformShare = (platform: "whatsapp" | "telegram" | "instagram" | "facebook") => {
    const link = `https://t.me/Epsiloncrypto_bot?start=${userData.uid}`;
    const text = `Mine elements inside Epsilon Space and earn real EPS coin prizes! Direct link: ${link}`;
    
    switch (platform) {
      case "whatsapp":
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`);
        break;
      case "telegram":
        window.open(`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent("Join Epsilon!")}`);
        break;
      case "instagram":
        navigator.clipboard.writeText(link);
        if (tg) tg.showAlert("Link copied! Share it direct as a story or message on Instagram.");
        else alert("Link copied! Share it direct as a story or message on Instagram.");
        break;
      case "facebook":
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`);
        break;
    }
  };

  // Simulate a friend joining under User's referral link
  const simulateFriendJoin = () => {
    const firstNames = [
      "Priyesh", "Amit", "Artem", "Suresh", "Alex", "Satoshi", "Viktor", "Irina",
      "Sanjay", "Elena", "Dmitry", "Vitalik", "Priya", "Rahul", "Zoe", "Luc"
    ];
    const userPoolSuffixes = [
      "Tonspace", "Epsilon_King", "Decentral_Pro", "Crypto_Vibe", "Core_Miner",
      "Solflare_Hub", "Web3_Node", "Block_Minter", "Atom_Fusion", "Star_Ventures"
    ];
    
    const randomFirst = firstNames[Math.floor(Math.random() * firstNames.length)];
    const randomLast = userPoolSuffixes[Math.floor(Math.random() * userPoolSuffixes.length)];
    const generatedUid = Math.floor(10000000 + Math.random() * 90000000);
    const chosenName = `${randomFirst}_${randomLast}_${Math.floor(10 + Math.random() * 89)}`;
    const avatarSeed = `node-avatar-${generatedUid}`;
    
    const newFriend = {
      id: generatedUid.toString(),
      name: chosenName,
      uid: generatedUid,
      pfp: `https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`,
      points: "1.00 EPS",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    };
    
    const updated = [newFriend, ...referredFriends];
    setReferredFriends(updated);
    localStorage.setItem("eps_referred_friends_v5", JSON.stringify(updated));
    
    // Automatically credit exact 1.00 EPS to user balance!
    const nextBal = balance + 1.00;
    setBalance(Number(nextBal.toFixed(2)));
    localStorage.setItem("eps_b_v5", nextBal.toFixed(2));
    
    // Success notifications (Haptic & Dialog WebApp alert)
    if (tg) {
      tg.HapticFeedback.notificationOccurred("success");
      tg.showPopup({
        title: "Node Joined! 🎉",
        message: `Friend ${chosenName} (UID: ${generatedUid}) joined successfully using invite link. +1.00 EPS balance credited automatically.`,
        buttons: [{ type: "ok" }]
      });
    } else {
      alert(`🎉 Referral link verified!\n\nFriend: ${chosenName}\nUID: ${generatedUid}\n\nAutomatically credited +1.00 EPS to your active mining balance node.`);
    }
  };

  // Custom Chart generation variables
  const updateChartTimeframe = (tf: "5m" | "1H" | "24H" | "7D") => {
    setChartView(tf);
    const multiplier = epsPrice;
    let points: number[] = [];
    if (tf === "5m") {
      points = [multiplier * 0.999, multiplier * 1.001, multiplier * 1.000, multiplier * 1.002, multiplier * 0.998, multiplier];
    } else if (tf === "1H") {
      points = [multiplier * 0.995, multiplier * 0.997, multiplier * 0.988, multiplier * 1.002, multiplier * 1.012, multiplier];
    } else if (tf === "24H") {
      points = [multiplier * 0.932, multiplier * 0.945, multiplier * 0.961, multiplier * 0.950, multiplier * 0.982, multiplier * 1.011, multiplier * 0.991, multiplier];
    } else { // 7D
      points = [multiplier * 0.81, multiplier * 0.89, multiplier * 0.94, multiplier * 1.08, multiplier * 1.05, multiplier * 1.15, multiplier * 1.02, multiplier];
    }
    setChartPoints(points);
  };

  // Generate responsive SVG chart points string
  const generateSvgPath = () => {
    const width = 310;
    const height = 110;
    const minVal = Math.min(...chartPoints) * 0.995;
    const maxVal = Math.max(...chartPoints) * 1.005;
    const range = maxVal - minVal || 1;

    const coords = chartPoints.map((val, idx) => {
      const x = (idx / (chartPoints.length - 1)) * width;
      const y = height - ((val - minVal) / range) * height;
      return { x, y };
    });

    const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
    
    // area path closed below
    const areaPath = linePath ? `${linePath} L ${width} ${height} L 0 ${height} Z` : "";
    
    return { linePath, areaPath, coords };
  };

  // Helper render for SVG points mapping
  const { linePath, areaPath, coords } = generateSvgPath();

  // Search filtered videos
  const filteredVideos = Array.from({ length: 50 }, (_, i) => i + 1).filter(idx => {
    if (!videoSearch) return true;
    return `video task ${idx}`.toLowerCase().includes(videoSearch.toLowerCase());
  });

  return (
    <div id="app-viewport" className="w-full h-screen bg-black text-white selection:bg-neutral-800 font-sans overflow-hidden select-none relative">
      
      {/* Premium Dark Silver Metallic Ambient Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-neutral-950">
        <div className="silver-grid-subtle" />
        <div className="silver-glow-left" />
        <div className="silver-glow-right" />
        <div className="silver-glow-center" />
        <div className="silver-shimmer-line" />
        <div className="silver-shimmer-line-2" />
        <div className="absolute inset-0 bg-radial from-transparent via-black/40 to-black/90" />
      </div>
      
      {/* Staggered Diagonal Pixel Melt Transition */}
      {showPixelEntrance && (
        <PixelTransitionOverlay isDissolving={isPixelDissolving} />
      )}

      {/* 1. STARTUP LOADING SEQUENCE */}
      <AnimatePresence>
        {isStarting && (
          <motion.div 
            id="startup-sequence"
            className="fixed inset-0 bg-black z-[1000] flex flex-col items-center justify-center"
            exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.6, ease: "easeInOut" } }}
          >
            {/* Ambient subtle retro screen grid scanline effect inside loading page */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none opacity-40 z-0" />

            {/* Elegant Loading Panel Card */}
            <div className="flex flex-col items-center justify-center text-center max-w-md px-6 z-10">
              
              {/* Retro Pixel-Aligned Brand Logo */}
              <div className="flex flex-col items-center justify-center select-none mb-3 z-10">
                {/* Micro pixel dots positioned precisely above each letter */}
                <div className="flex justify-center gap-4 sm:gap-[23px] mb-2 px-1">
                  {["E", "P", "S", "I", "L", "O", "N"].map((_, i) => (
                    <motion.div 
                      key={i} 
                      className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#10b981] rounded-sm shadow-[0_0_8px_rgba(16,185,129,0.7)]"
                      animate={{ 
                        opacity: [0.35, 1, 0.35],
                        scale: [0.93, 1.15, 0.93] 
                      }}
                      transition={{ 
                        duration: 1.8, 
                        repeat: Infinity, 
                        delay: i * 0.15,
                        ease: "easeInOut" 
                      }}
                    />
                  ))}
                </div>

                {/* Glowing Premium EPSILON Title */}
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[10px] sm:tracking-[16px] uppercase text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-white to-slate-350 font-sans pl-[10px] sm:pl-[16px] drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]">
                  EPSILON
                </h1>
              </div>

              {/* Digital Segment Progress Indicator */}
              <div className="mt-8 flex flex-col items-center gap-2">
                <div className="text-xs font-mono text-emerald-400 font-bold tracking-[3px] flex items-center gap-1.5 bg-emerald-950/30 border border-emerald-500/10 px-4 py-1.5 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.05)]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  LOADING [ {loadingProgress}% ]
                </div>
                
                {/* 8-bit styled retro progress micro-bar */}
                <div className="w-48 h-1 bg-neutral-950 border border-white/5 rounded-full overflow-hidden mt-2 p-[1px]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${loadingProgress}%` }}
                    transition={{ ease: "easeOut" }}
                    className="h-full bg-neutral-100 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                  />
                </div>

                {/* Scrolling Boot status */}
                <span className="text-[9px] font-mono tracking-widest text-neutral-400 mt-4 h-4 text-center uppercase">
                  {bootMsg}
                </span>
              </div>

            </div>

            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              whileHover={{ opacity: 1 }}
              onClick={triggerAppEntrance}
              className="absolute bottom-12 px-6 py-2 rounded-full border border-neutral-800 bg-neutral-900/50 hover:bg-neutral-900 text-[10px] uppercase font-bold tracking-widest cursor-pointer text-neutral-300 transition z-20"
            >
              Skip Intro
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. REAL-TIME MULTIPLE PRESETS PRICE INCIDENT FLOATING ACCENT NOTIFICATION BANNER */}
      <AnimatePresence>
        {activeNotification && (
          <motion.div 
            initial={{ translateY: -100, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            exit={{ translateY: -100, opacity: 0 }}
            className="fixed top-4 left-4 right-4 z-[999]"
          >
            <div className={`p-4 rounded-2xl shadow-2xl backdrop-blur-2xl border flex items-start gap-3 relative overflow-hidden ${
              activeNotification.type === "spike" 
                ? "bg-emerald-950/80 border-emerald-500/30 text-emerald-100 shadow-emerald-950/20" 
                : "bg-rose-950/80 border-rose-500/30 text-rose-100 shadow-rose-950/20"
            }`}>
              
              {/* Alert Glowing light indicator */}
              <div className={`absolute top-0 left-0 w-full h-1 animate-pulse ${
                activeNotification.type === "spike" ? "bg-emerald-400" : "bg-rose-400"
              }`} />

              <div className={`rounded-full p-2 self-center ${
                activeNotification.type === "spike" ? "bg-emerald-900 text-emerald-300" : "bg-rose-900 text-rose-300"
              }`}>
                {activeNotification.type === "spike" ? <ArrowUpRight className="w-5 h-5 animate-bounce" /> : <ArrowDownRight className="w-5 h-5 animate-bounce" />}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                    BSC POOL ALERT
                  </span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                    activeNotification.type === "spike" ? "bg-emerald-800 text-emerald-200" : "bg-rose-800 text-rose-200"
                  }`}>
                    {activeNotification.type === "spike" ? "SPIKE" : "DROP"}
                  </span>
                </div>
                <h4 className="text-[14px] font-extrabold tracking-tight mt-0.5">
                  EPS token {activeNotification.type === "spike" ? "surged" : "dropped"} by {activeNotification.change.toFixed(2)}%
                </h4>
                <p className="text-[11px] text-neutral-300 mt-0.5">
                  Price changed from <strong className="line-through text-neutral-400">${activeNotification.oldPrice.toFixed(4)}</strong> to <strong className="font-mono text-white">${activeNotification.newPrice.toFixed(4)}</strong> USD
                </p>
              </div>

              <button 
                onClick={() => setActiveNotification(null)}
                className="hover:bg-white/10 p-1 rounded-full text-neutral-400 hover:text-white transition cursor-pointer self-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. MAIN APP LAYOUT CONTAINER */}
      {!isStarting && (
        <div id="main-app" className="w-full h-screen flex flex-col bg-radial from-neutral-900 via-black to-black relative">
          <SilverMetallicBackground />
          
          {/* HEADER BAR */}
          <header className="px-5 py-4 flex justify-between items-center z-10 border-b border-white/5 bg-black/40 backdrop-blur-md">
            <div 
              id="profile-trigger"
              onClick={() => {
                setSelectedPfp(userData.pfp);
                setActiveOverlay("profile-overlay");
              }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative">
                {userData.pfp === "EPSILON_DEFAULT" || !userData.pfp ? (
                  <div id="user-pfp" className="w-11 h-11 rounded-full border border-emerald-500/30 flex items-center justify-center bg-gradient-to-tr from-neutral-950 via-slate-900 to-neutral-950 relative shadow-[0_0_15px_rgba(16,185,129,0.25)] select-none shrink-0 overflow-hidden">
                    <div className="absolute inset-0 bg-radial from-emerald-500/15 to-transparent pointer-events-none" />
                    <span className="font-sans font-black text-emerald-400 text-lg leading-none select-none">E</span>
                    <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30 pointer-events-none" />
                  </div>
                ) : (
                  <img 
                    id="user-pfp" 
                    src={userData.pfp} 
                    alt="PFP" 
                    className="w-11 h-11 rounded-full border border-white/10 group-hover:border-white/30 object-cover transition shrink-0"
                  />
                )}
                <div className="absolute -bottom-0.5 -right-0.5 bg-neutral-950 p-0.5 rounded-full border border-white/15">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>
              <div className="text-left">
                <div id="user-name" className="font-black text-sm tracking-tight text-white group-hover:text-neutral-200 transition">
                  {profileName}
                </div>
                <div id="user-uid" className="font-mono text-[9px] text-neutral-500 font-bold uppercase tracking-wider">
                  UID: {userData.uid}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              {/* Simulator Action Quick bar within reach */}
              <div className="hidden xs:flex gap-1 bg-white/5 rounded-lg p-0.5 border border-white/5">
                <button 
                  onClick={() => simulatePriceMove("spike")}
                  title="Simulate Price Spike"
                  className="px-2 py-1 rounded text-[9px] font-black uppercase text-emerald-400 bg-neutral-950 hover:bg-neutral-900 transition cursor-pointer"
                >
                  🚀 +Spike
                </button>
                <button 
                  onClick={() => simulatePriceMove("drop")}
                  title="Simulate Price Drop"
                  className="px-2 py-1 rounded text-[9px] font-black uppercase text-rose-400 bg-neutral-950 hover:bg-neutral-900 transition cursor-pointer"
                >
                  📉 -Drop
                </button>
              </div>

              <button 
                id="menu-trigger"
                onClick={() => setActiveOverlay("menu-overlay")} 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/15 text-white cursor-pointer transition"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* PAGES CONTENT BODY SECTION */}
          <main className="flex-1 overflow-y-auto pb-28 md:pb-32 px-5 scroll-smooth [webkit-overflow-scrolling:touch] overscroll-behavior-y-contain">
            <div className="max-w-md mx-auto py-5 relative">
              
              {/* PAGE 1: HOME PANEL */}
              {activeTab === "home" && (
                <motion.div 
                  id="home" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="space-y-3.5 xs:space-y-4"
                >
                  {/* Glowing cosmic/space background */}
                  <div className="flex flex-col items-center justify-center py-1 xs:py-2 relative w-full overflow-hidden select-none">
                    {/* Glowing outer cosmos background auras */}
                    <div className="absolute w-64 h-64 rounded-full bg-radial from-violet-500/10 via-emerald-500/5 to-transparent blur-3xl animate-pulse pointer-events-none" />
                    <div className="absolute w-52 h-52 rounded-full bg-radial from-white/10 to-transparent blur-2xl pointer-events-none" />
                    
                    {/* Floating Space Stars & Particles */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      {Array.from({ length: 22 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute bg-white rounded-full"
                          style={{
                            width: i % 3 === 0 ? "2.5px" : "1.2px",
                            height: i % 3 === 0 ? "2.5px" : "1.2px",
                            left: `${(i * 17) % 100}%`,
                            top: `${(i * 13) % 100}%`,
                            opacity: 0.12 + (i % 5) * 0.12,
                            boxShadow: i % 3 === 0 ? "0 0 6px rgba(255, 255, 255, 0.7)" : "none",
                          }}
                          animate={{
                            opacity: [0.2, 1, 0.2],
                            scale: [0.8, 1.2, 0.8],
                            y: [0, -15 - (i % 3) * 8, 0],
                          }}
                          transition={{
                            duration: 3 + (i % 4) * 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: (i % 6) * 0.5,
                          }}
                        />
                      ))}
                    </div>
                    
                    {/* 3D Cosmic Galaxy Rings Orbit */}
                    <div className={`galaxy-container ${miningStart > 0 && !canClaim ? "mining-speed-boost" : ""}`}>
                      {/* Ring 1 - Emerald Power */}
                      <div className="galaxy-ring ring-emerald">
                        <div className="orbiting-node node-emerald" />
                      </div>

                      {/* Ring 2 - Cosmic Purple/Cyan */}
                      <div className="galaxy-ring ring-cosmic">
                        <div className="orbiting-node node-cosmic" />
                      </div>

                      {/* Ring 3 - Golden Solar */}
                      <div className="galaxy-ring ring-solar">
                        <div className="orbiting-node node-solar" />
                      </div>

                      {/* Polished high-contrast Epsilon metallic logo matching the user's template */}
                      <div 
                        id="energy-orb-interactive"
                        onClick={miningStart === 0 ? startMining : (canClaim ? handleClaim : undefined)}
                        className={`silver-coin absolute z-20 cursor-pointer select-none active:scale-95 transition-all duration-300 ${
                          miningStart > 0 && !canClaim 
                            ? "animate-pulse brightness-90 shadow-[0_0_25px_rgba(16,185,129,0.3)] saturate-150" 
                            : "hover:brightness-110"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Assets and rewards card matching screenshot layout */}
                  <div className="glass-panel text-center p-3.5 xs:p-5 space-y-3 xs:space-y-4 relative border-neutral-800/80">
                    <div>
                      <div className="text-[10px] font-black tracking-[3px] text-neutral-450 uppercase">
                        TOTAL ASSETS
                      </div>
                      <div className="text-4xl xs:text-5xl font-extralight tracking-tight text-white font-mono mt-2 select-text">
                        {balance.toFixed(2)}
                      </div>
                      <div className="text-[10px] font-black tracking-widest text-neutral-450 uppercase mt-1">
                        EPS COIN
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <button 
                        id="claimBtn" 
                        disabled={miningStart > 0 && !canClaim}
                        onClick={miningStart === 0 ? startMining : handleClaim}
                        className={`w-full py-3.5 rounded-xl font-black uppercase text-[12px] tracking-wider cursor-pointer transform active:scale-95 transition-all text-black ${
                          (miningStart === 0 || canClaim) 
                            ? "silver-metal hover:brightness-115 shadow-xl font-extrabold" 
                            : "bg-neutral-800/80 text-neutral-500 cursor-not-allowed border border-white/5"
                        }`}
                      >
                        {miningStart === 0 
                          ? "START MINING" 
                          : (canClaim ? "CLAIM 0.20 EPS" : "MINING IN PROGRESS")}
                      </button>

                      <div 
                        id="timer" 
                        className={`text-[10px] uppercase font-black tracking-widest transition-colors ${
                          (miningStart === 0 || canClaim) ? "text-neutral-450" : "text-emerald-400 font-extrabold"
                        }`}
                      >
                        {timerText}
                      </div>
                    </div>
                  </div>

                  {/* Micro stats banner updates */}
                  <div className="grid grid-cols-2 gap-3">
                    <div 
                      onClick={() => setActiveTab("market")}
                      className="glass-item p-3 xs:p-3.5 text-center cursor-pointer hover:bg-white/10 border-white/5 transition"
                    >
                      <div className="text-[9px] font-black text-neutral-500 uppercase tracking-widest">
                        EPS Pool price
                      </div>
                      <div className="text-base xs:text-lg font-black font-mono mt-0.5 text-white">
                        ${epsPrice.toFixed(4)}
                      </div>
                      <div className={`text-[10px] font-bold mt-0.5 inline-flex items-center gap-1 ${
                        epsPriceChange.h24 >= 0 ? "text-emerald-500" : "text-rose-500"
                      }`}>
                        {epsPriceChange.h24 >= 0 ? "+" : ""}{Number(epsPriceChange.h24).toFixed(3)}% 
                        <span className="text-[8px] text-neutral-500">24H</span>
                      </div>
                    </div>
                    
                    <div 
                      onClick={() => setActiveOverlay("roadmap-overlay")}
                      className="glass-item p-3 xs:p-3.5 text-center cursor-pointer hover:bg-white/10 border-white/5 transition flex flex-col justify-center"
                    >
                      <div className="text-[9px] font-black text-neutral-500 uppercase tracking-widest">
                        Pool Fee Ratio
                      </div>
                      <div className="text-base xs:text-lg font-black font-mono mt-0.5 text-white">
                        0.01%
                      </div>
                      <span className="text-[9px] text-neutral-500 font-bold mt-0.5 uppercase tracking-wider">
                        Uniswap BSC ⚡
                      </span>
                    </div>
                  </div>

                  {/* Standalone Mark marketplace quick redirect */}
                  <div className="pt-3.5 border-t border-white/5 mt-4">
                    <button 
                      onClick={() => {
                        setActiveTab("market");
                        if (tg) tg.HapticFeedback.impactOccurred("medium");
                      }}
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-violet-500/20 text-emerald-300 font-extrabold uppercase text-xs tracking-wider cursor-pointer border border-emerald-500/15 active:scale-95 transition hover:bg-neutral-900/60 flex items-center justify-center gap-2 shadow-lg hover:border-emerald-500/30 font-black text-center"
                    >
                      <TrendingUp className="w-4 h-4 text-emerald-400 animate-pulse" />
                      MARK (OPEN MARKETPLACE VIEW)
                    </button>
                  </div>
                </motion.div>
              )}

              {/* PAGE 2: MARKET LIVE PANEL */}
              {activeTab === "market" && (
                <motion.div 
                  id="market" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="space-y-6 text-left"
                >
                  <div className="flex justify-end items-center">
                    <button 
                      onClick={() => {
                        fetchPoolData();
                        fetchCoinCapMarket();
                      }}
                      className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition cursor-pointer text-white"
                      title="Force Refresh Data"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>

                  {/* 1. PRIMARY TARGET COIN CONTAINER */}
                  <div className="glass-panel p-5 space-y-4 relative overflow-hidden border-neutral-800">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-neutral-800/10 to-transparent blur-xl pointer-events-none" />
                    
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full silver-metal flex items-center justify-center font-black text-black font-mono shadow-md">
                          E
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-extrabold text-white text-base">Epsilon Token</span>
                            <span className="bg-white/10 text-neutral-200 px-1.5 py-0.5 rounded text-[8px] font-black tracking-wider">
                              EPS / USDT
                            </span>
                          </div>
                          <a 
                            href="https://www.geckoterminal.com/bsc/pools/0x3e3278e8a8c388ee049e9f055004a651de7d7bae769d4b253121be8c6fc15d25?utm_source=coingecko&utm_medium=referral&utm_campaign=searchresults"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-neutral-500 hover:text-emerald-400 font-bold block mt-0.5 font-mono transition-colors uppercase tracking-wider flex items-center gap-0.5"
                          >
                            Pool: 0x3e32...15d25 ↗
                          </a>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-black font-mono text-white tracking-tight">
                          {formatCoinPrice(String(epsPrice))}
                        </div>
                        <span className={`text-xs font-black inline-flex items-center gap-0.5 ${
                          epsPriceChange.h24 >= 0 ? "text-emerald-500" : "text-rose-500"
                        }`}>
                          {epsPriceChange.h24 >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                          {epsPriceChange.h24 >= 0 ? "+" : ""}{Number(epsPriceChange.h24).toFixed(3)}%
                          <span className="text-[9px] text-neutral-500 font-normal"> (24h)</span>
                        </span>
                      </div>
                    </div>

                    {/* MICRO DURATIONS FLUCTUATIONS TIMEFRAMES GRID */}
                    <div className="grid grid-cols-3 gap-2 py-1">
                      <div className="bg-neutral-900/60 p-2.5 rounded-xl border border-white/5 text-center">
                        <span className="text-[9px] font-black text-neutral-500 uppercase tracking-widest block">5M CHANGE</span>
                        <span className={`text-xs font-black font-mono mt-0.5 block ${
                          epsPriceChange.m5 >= 0 ? "text-emerald-400" : "text-rose-400"
                        }`}>
                          {epsPriceChange.m5 >= 0 ? "+" : ""}{epsPriceChange.m5.toFixed(2)}%
                        </span>
                      </div>

                      <div className="bg-neutral-900/60 p-2.5 rounded-xl border border-white/5 text-center">
                        <span className="text-[9px] font-black text-neutral-500 uppercase tracking-widest block">1H CHANGE</span>
                        <span className={`text-xs font-black font-mono mt-0.5 block ${
                          epsPriceChange.h1 >= 0 ? "text-emerald-400" : "text-rose-400"
                        }`}>
                          {epsPriceChange.h1 >= 0 ? "+" : ""}{epsPriceChange.h1.toFixed(2)}%
                        </span>
                      </div>

                      <div className="bg-neutral-900/60 p-2.5 rounded-xl border border-white/5 text-center">
                        <span className="text-[9px] font-black text-neutral-500 uppercase tracking-widest block">LIQUIDITY</span>
                        <span className="text-xs font-black text-white font-mono mt-0.5 block">
                          ${liquidity.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                    </div>

                    {/* SVG INTERACTIVE REAL-TIME CHART GRAPH */}
                    <div className="space-y-2 mt-4 pt-4 border-t border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black tracking-widest text-neutral-400 uppercase">
                          EPS Price Chart Trend ({chartView})
                        </span>
                        
                        <div className="flex gap-1 bg-white/5 rounded-lg p-0.5">
                          {(["5m", "1H", "24H", "7D"] as const).map((tf) => (
                            <button 
                              key={tf}
                              onClick={() => updateChartTimeframe(tf)}
                              className={`px-2 py-0.5 rounded text-[9px] font-black uppercase transition cursor-pointer ${
                                chartView === tf ? "bg-white text-black" : "text-neutral-400 hover:text-white"
                              }`}
                            >
                              {tf}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* SVG Render box */}
                      <div className="w-full relative h-[120px] bg-neutral-950/60 rounded-xl border border-white/5 p-1 overflow-hidden">
                        <svg className="w-full h-full" viewBox="0 0 310 110" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#ffff" stopOpacity="0.15" />
                              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                            </linearGradient>
                          </defs>

                          {/* Grid horizontal markers */}
                          <line x1="0" y1="20" x2="310" y2="20" stroke="rgba(255,255,255,0.02)" strokeDasharray="3,3" />
                          <line x1="0" y1="55" x2="310" y2="55" stroke="rgba(255,255,255,0.02)" strokeDasharray="3,3" />
                          <line x1="0" y1="90" x2="310" y2="90" stroke="rgba(255,255,255,0.02)" strokeDasharray="3,3" />

                          {/* Gradient closed background path */}
                          <path d={areaPath} fill="url(#chartGlow)" />

                          {/* Dynamic SVG Price line */}
                          <path d={linePath} fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

                          {/* Pulsing focal nodes */}
                          {coords.length > 0 && (
                            <circle 
                              cx={coords[coords.length - 1].x} 
                              cy={coords[coords.length - 1].y} 
                              r="4" 
                              fill="#fff" 
                              className="animate-ping" 
                            />
                          )}
                          {coords.length > 0 && (
                            <circle 
                              cx={coords[coords.length - 1].x} 
                              cy={coords[coords.length - 1].y} 
                              r="3.5" 
                              fill="#fff" 
                            />
                          )}
                        </svg>

                        {/* Interactive Stats indicators inside box */}
                        <div className="absolute top-2 left-2 flex gap-3 text-[9px] font-semibold text-neutral-400">
                          <div>
                            H: <span className="font-mono text-white">${Math.max(...chartPoints).toFixed(4)}</span>
                          </div>
                          <div>
                            L: <span className="font-mono text-white">${Math.min(...chartPoints).toFixed(4)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 2. PRICE FLUCTUATIONS VOLATILITY ALERTS CONFIG AND TESTING PANEL */}
                  <div className="glass-panel p-5 space-y-4 border-neutral-800">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-neutral-400" />
                      <h3 className="font-black text-sm uppercase tracking-wider text-white">
                        Volatility Alert Rules
                      </h3>
                    </div>

                    <div className="space-y-4 text-xs">
                      {/* Threshold sliding input */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[11px] font-bold">
                          <span className="text-neutral-400 uppercase tracking-wider">Trigger Threshold:</span>
                          <span className="font-mono text-white bg-white/10 px-2 py-0.5 rounded">
                            ±{alertThreshold.toFixed(1)}%
                          </span>
                        </div>
                        <input 
                          type="range" 
                          min="0.1" 
                          max="10.0" 
                          step="0.1" 
                          value={alertThreshold}
                          onChange={(e) => setAlertThreshold(parseFloat(e.target.value))}
                          className="w-full accent-white bg-neutral-900 rounded-lg cursor-pointer h-1.5"
                        />
                      </div>

                      {/* Timeframe selector rule */}
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-neutral-400 uppercase tracking-wider">Monitoring Window:</span>
                        <div className="flex gap-1.5 bg-neutral-900 p-0.5 rounded-lg border border-white/5">
                          {(["5m", "15m", "1h", "24h"] as const).map((windowVal) => (
                            <button 
                              key={windowVal}
                              onClick={() => setAlertTimeframe(windowVal)}
                              className={`px-2 py-0.8 rounded text-[9px] font-black uppercase transition cursor-pointer ${
                                alertTimeframe === windowVal ? "bg-white text-black font-extrabold" : "text-neutral-400 hover:text-white"
                              }`}
                            >
                              {windowVal}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Alerts Audio enabled state */}
                      <div className="flex items-center justify-between py-1 border-t border-b border-white/5">
                        <div className="flex items-center gap-1.5">
                          <Volume2 className="w-4 h-4 text-neutral-400" />
                          <span className="font-medium text-neutral-300">Auditory Simulator beep on incident</span>
                        </div>
                        <button 
                          onClick={() => setSoundEnabled(!soundEnabled)}
                          className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                            soundEnabled ? "bg-white" : "bg-neutral-800"
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full transition-transform ${
                            soundEnabled ? "translate-x-5 bg-black" : "translate-x-0 bg-neutral-500"
                          }`} />
                        </button>
                      </div>

                      {/* Micro fluctuation toggler toggle */}
                      <div className="flex items-center justify-between py-1">
                        <div className="flex items-center gap-1.5">
                          <Percent className="w-4 h-4 text-neutral-400" />
                          <span className="font-medium text-neutral-300">Live fluctuation micro-vibe (Dynamic dashboard)</span>
                        </div>
                        <button 
                          onClick={() => setSimulationActive(!simulationActive)}
                          className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                            simulationActive ? "bg-white" : "bg-neutral-800"
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full transition-transform ${
                            simulationActive ? "translate-x-5 bg-black" : "translate-x-0 bg-neutral-500"
                          }`} />
                        </button>
                      </div>

                      {/* SIMULATION TEST BUTTONS */}
                      <div className="bg-neutral-950 p-3 rounded-xl border border-white/5 space-y-2">
                        <div className="text-[10px] font-black text-neutral-400 tracking-wider uppercase mb-1 flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" /> Direct Testing panel (Force Alert)
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button 
                            onClick={() => simulatePriceMove("spike")}
                            className="w-full py-2 bg-emerald-950/40 border border-emerald-500/20 hover:bg-emerald-950/60 rounded-xl text-[10px] font-black uppercase text-emerald-400 cursor-pointer transition"
                          >
                            🚀 Spike Up (+5.2%)
                          </button>
                          <button 
                            onClick={() => simulatePriceMove("drop")}
                            className="w-full py-2 bg-rose-950/40 border border-rose-500/20 hover:bg-rose-950/60 rounded-xl text-[10px] font-black uppercase text-rose-400 cursor-pointer transition"
                          >
                            📉 Drop Down (-3.5%)
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3. INCIDENT HISTORY LOGS */}
                  <div className="glass-panel p-5 space-y-3 border-neutral-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <History className="w-4 h-4 text-neutral-400" />
                        <h4 className="font-black text-xs uppercase tracking-wider text-white">
                          Recent Incident History
                        </h4>
                      </div>
                      {alertHistory.length > 0 && (
                        <button 
                          onClick={() => setAlertHistory([])}
                          className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider hover:text-white"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    {alertHistory.length === 0 ? (
                      <p className="text-center text-xs py-4 text-neutral-500 font-medium">
                        No significant fluctuations registered inside active window.
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                        {alertHistory.map((log) => (
                          <div 
                            key={log.id} 
                            className={`p-2.5 rounded-xl border flex justify-between items-center text-[11px] ${
                              log.type === "spike" 
                                ? "bg-emerald-950/10 border-emerald-500/10 text-emerald-400" 
                                : "bg-rose-950/10 border-rose-500/10 text-rose-400"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className={`w-1.5 h-1.5 rounded-full ${
                                log.type === "spike" ? "bg-emerald-400" : "bg-rose-400"
                              }`} />
                              <div>
                                <span className="font-black text-white">{log.type === "spike" ? "SPIKE" : "DROP"} ({log.change}%)</span>
                                <span className="text-[10px] text-neutral-500 block">{log.timestamp}</span>
                              </div>
                            </div>
                            <div className="font-mono text-right text-[10px] text-neutral-300">
                              ${log.oldPrice} ➔ ${log.newPrice}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 4. OTHER ASSETS SYSTEM */}
                  <div>
                    <div className="flex flex-col gap-3 mb-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <h3 className="font-black text-xs tracking-widest text-neutral-500 uppercase">
                          GLOBAL ELEMENT COIN INDEX
                        </h3>
                        
                        <div className="flex flex-wrap items-center gap-2">
                          {/* Alternative option: Predefined select dropdown */}
                          <div className="relative">
                            <select 
                              value={marketSearch}
                              onChange={(e) => setMarketSearch(e.target.value)}
                              className="bg-neutral-900 border border-white/5 rounded-xl py-2 pl-3 pr-8 text-neutral-300 text-[11px] font-extrabold focus:outline-none focus:border-white/20 appearance-none cursor-pointer"
                            >
                              <option value="">-- Alternate Price Selector --</option>
                              <option value="BTC">Bitcoin (BTC)</option>
                              <option value="ETH">Ethereum (ETH)</option>
                              <option value="TON">The Open Network (TON)</option>
                              <option value="SOL">Solana (SOL)</option>
                              <option value="USDT">Tether USD (USDT)</option>
                              <option value="DOGE">Dogecoin (DOGE)</option>
                              <option value="BNB">BNB Coin (BNB)</option>
                              <option value="XRP">Ripple (XRP)</option>
                              <option value="ADA">Cardano (ADA)</option>
                              <option value="SHIB">Shiba Inu (SHIB)</option>
                            </select>
                            <span className="absolute right-3 top-2.5 text-[8px] pointer-events-none text-neutral-500">▼</span>
                          </div>

                          {/* Live search input field */}
                          <div className="relative flex-1 min-w-[160px] max-w-xs">
                            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-neutral-500" />
                            <input 
                              type="text" 
                              placeholder="Search 100+ tokens..."
                              value={marketSearch}
                              onChange={(e) => setMarketSearch(e.target.value)}
                              className="w-full bg-neutral-900/60 border border-white/5 rounded-xl py-2 pl-9 pr-8 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white/20 font-bold"
                            />
                            {marketSearch && (
                              <button 
                                onClick={() => setMarketSearch("")}
                                className="absolute right-2.5 top-2.5 text-neutral-500 hover:text-white text-xs font-black cursor-pointer"
                              >
                                ×
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Alternate fast tags shortcut layout */}
                      <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none scroll-smooth">
                        {[
                          { label: "🔥 All Coins", val: "" },
                          { label: "Bitcoin", val: "BTC" },
                          { label: "Ethereum", val: "ETH" },
                          { label: "TON Coin", val: "TON" },
                          { label: "Solana", val: "SOL" },
                          { label: "Tether", val: "USDT" },
                          { label: "Dogecoin", val: "DOGE" },
                          { label: "Cardano", val: "ADA" },
                          { label: "Shiba Inu", val: "SHIB" },
                          { label: "Litecoin", val: "LTC" },
                        ].map((tag) => (
                          <button
                            key={tag.label}
                            onClick={() => setMarketSearch(tag.val)}
                            className={`px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-wider shrink-0 transition-all cursor-pointer ${
                              (tag.val === "" && marketSearch === "") || (tag.val !== "" && marketSearch.toUpperCase() === tag.val)
                                ? "bg-white text-black border-white shadow-lg shadow-white/5"
                                : "bg-neutral-900/60 text-neutral-400 border-white/5 hover:border-white/10 hover:text-white"
                            }`}
                          >
                            {tag.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {isSyncingMarket && coincapAssets.length === 0 ? (
                      <div className="text-center py-6 text-neutral-500 text-xs font-semibold uppercase animate-pulse">
                        Syncing external index assets...
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {(() => {
                          const filtered = coincapAssets.filter(coin => 
                            coin.name.toLowerCase().includes(marketSearch.toLowerCase()) || 
                            coin.symbol.toLowerCase().includes(marketSearch.toLowerCase())
                          );
                          
                          if (filtered.length === 0) {
                            return (
                              <div className="text-center py-8 text-neutral-500 text-xs uppercase font-extrabold border border-white/5 rounded-2xl bg-neutral-950/20">
                                No elements matched your query
                              </div>
                            );
                          }

                          // Show first 100 elements for a much wider selection
                          return filtered.slice(0, 100).map((coin) => {
                            const isUp = parseFloat(coin.changePercent24Hr) >= 0;
                            return (
                              <div 
                                key={coin.id}
                                className="group glass-item p-3 flex items-center justify-between cursor-pointer hover:bg-white/5 border-neutral-900 transition-all duration-300 hover:border-white/10 relative overflow-hidden"
                                onClick={() => window.open(`https://www.tradingview.com/symbols/${coin.symbol}USDT`, "_blank")}
                              >
                                <div className="absolute inset-x-0 bottom-0 top-0 bg-white/[0.01] pointer-events-none" />
                                
                                {/* Market LOGO and Name */}
                                <div className="flex items-center gap-3 relative z-10 w-full pr-4 overflow-hidden">
                                  <div className="w-12 h-12 shrink-0 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center font-bold font-mono text-[11px] text-neutral-300 group-hover:border-emerald-500/40 shadow-lg transition overflow-hidden relative select-none">
                                    {!failedImages[coin.id] ? (
                                      <img 
                                        src={coin.imageOverride || `https://assets.coincap.io/assets/icons/${coin.symbol.toLowerCase()}@2x.png`} 
                                        className="absolute inset-0 w-full h-full object-cover rounded-full p-0.5 bg-neutral-950" 
                                        referrerPolicy="no-referrer"
                                        onError={() => {
                                          setFailedImages(prev => ({ ...prev, [coin.id]: true }));
                                        }}
                                        alt=""
                                      />
                                    ) : (
                                      <span className="font-sans font-black text-xs text-neutral-400 uppercase select-none">{coin.symbol.slice(0, 3)}</span>
                                    )}
                                  </div>
                                  <div className="text-left overflow-hidden">
                                    <div className="font-extrabold text-[13px] text-white tracking-tight flex items-center gap-1.5 flex-wrap">
                                      <span>{coin.name}</span>
                                      <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-black uppercase group-hover:bg-emerald-500 group-hover:text-black transition duration-300">
                                        Live
                                      </span>
                                    </div>
                                    <span className="font-mono text-[9px] text-neutral-500 font-bold block mt-0.5 truncate">
                                      {coin.symbol} • Click to open TradingView
                                    </span>
                                  </div>
                                </div>

                                {/* Price only */}
                                <div className="text-right relative z-10 shrink-0">
                                  <div className="font-mono font-black text-[15px] text-white tracking-tight">
                                    {formatCoinPrice(coin.priceUsd)}
                                  </div>
                                  <span className={`text-[10px] font-black block mt-0.5 ${
                                    isUp ? "text-emerald-400" : "text-rose-400"
                                  }`}>
                                    {isUp ? "▲ +" : "▼ "}{parseFloat(coin.changePercent24Hr).toFixed(2)}%
                                  </span>
                                </div>
                              </div>
                            );
                          });
                        })()}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* PAGE 3: TASKS PANEL */}
              {activeTab === "task" && (
                <motion.div 
                  id="task" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="space-y-6 text-left"
                >
                  <div>
                    <h2 className="text-2xl font-black tracking-tight text-white mb-0.5">
                      Earnings
                    </h2>
                    <p className="text-xs text-neutral-400">
                      Engage on channels or watch videos to extract tokens
                    </p>
                  </div>

                  {/* Social Channel verification */}
                  <div className="space-y-3">
                    <span className="text-[10px] text-neutral-500 font-black tracking-widest uppercase block">
                      SOCIAL EXTENSION MATRIX
                    </span>

                    <div className="space-y-2">
                      <div 
                        onClick={() => completeSocialTask("x", "https://x.com/epsiloncryptox")}
                        className="glass-item p-4 flex items-center justify-between cursor-pointer hover:bg-neutral-900 border-white/5 text-white transition"
                      >
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-neutral-400" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                          </svg>
                          <span className="font-bold text-xs">Follow Epsilon X</span>
                        </div>
                        {userData.tasks.includes("x") ? (
                          <span className="text-emerald-500 font-black text-xs flex items-center gap-1">
                            <Check className="w-4 h-4" /> COMPLETED
                          </span>
                        ) : (
                          <span className="font-black text-xs text-white bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                            +1 EPS
                          </span>
                        )}
                      </div>

                      <div 
                        onClick={() => completeSocialTask("ig", "https://www.instagram.com/epsiloncrypto")}
                        className="glass-item p-4 flex items-center justify-between cursor-pointer hover:bg-neutral-900 border-white/5 text-white transition"
                      >
                        <div className="flex items-center gap-3">
                          <Instagram className="w-5 h-5 text-neutral-400" />
                          <span className="font-bold text-xs">Follow Epsilon IG</span>
                        </div>
                        {userData.tasks.includes("ig") ? (
                          <span className="text-emerald-500 font-black text-xs flex items-center gap-1">
                            <Check className="w-4 h-4" /> COMPLETED
                          </span>
                        ) : (
                          <span className="font-black text-xs text-white bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                            +1 EPS
                          </span>
                        )}
                      </div>

                      <div 
                        onClick={() => completeSocialTask("tg", "https://t.me/epsilonindia")}
                        className="glass-item p-4 flex items-center justify-between cursor-pointer hover:bg-neutral-900 border-white/5 text-white transition"
                      >
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-neutral-400" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.61l-1.95 9.22c-.15.65-.54.82-1.08.51l-2.98-2.19-1.44 1.39c-.16.16-.3.3-.61.3l.21-3.05 5.56-5.02c.24-.22-.05-.34-.37-.13l-6.87 4.33-2.96-.92c-.64-.2-.65-.63.14-.94l11.57-4.46c.53-.2 1 .1.72.61z" />
                          </svg>
                          <span className="font-bold text-xs">Connect Telegram Channel</span>
                        </div>
                        {userData.tasks.includes("tg") ? (
                          <span className="text-emerald-500 font-black text-xs flex items-center gap-1">
                            <Check className="w-4 h-4" /> COMPLETED
                          </span>
                        ) : (
                          <span className="font-black text-xs text-white bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                            +1 EPS
                          </span>
                        )}
                      </div>

                      <div 
                        onClick={() => completeSocialTask("yt", "https://youtube.com/@epsiloncryptox")}
                        className="glass-item p-4 flex items-center justify-between cursor-pointer hover:bg-neutral-900 border-white/5 text-white transition"
                      >
                        <div className="flex items-center gap-3">
                          <Youtube className="w-5 h-5 text-neutral-400" />
                          <span className="font-bold text-xs">YouTube Core Access</span>
                        </div>
                        {userData.tasks.includes("yt") ? (
                          <span className="text-emerald-500 font-black text-xs flex items-center gap-1">
                            <Check className="w-4 h-4" /> COMPLETED
                          </span>
                        ) : (
                          <span className="font-black text-xs text-white bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                            +1 EPS
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 50 Video verification rules */}
                  <div className="space-y-3 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-neutral-500 font-black tracking-widest uppercase">
                        VIDEO SECURE LOOPS (50)
                      </span>
                      
                      <div className="relative">
                        <Search className="w-3 px-0.5 h-3 text-neutral-550 absolute left-2 top-2.5" />
                        <input 
                          type="text" 
                          placeholder="Filter tasks..." 
                          value={videoSearch}
                          onChange={(e) => setVideoSearch(e.target.value)}
                          className="bg-neutral-900/80 border border-white/5 text-white pl-7 pr-3 py-1 rounded-xl text-[10px] focus:outline-none focus:border-white/20 w-32"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                      {filteredVideos.map((id) => {
                        const verified = userData.videos.includes(id);
                        return (
                          <div 
                            key={id}
                            className="glass-item p-4 flex items-center justify-between border-neutral-900"
                          >
                            <div className="text-left">
                              <span className="font-extrabold text-[13px] text-white block">
                                Verification Video {id}
                              </span>
                              <span className="text-[9px] text-neutral-500 font-semibold block mt-0.5">
                                SECURE REWARD SYSTEM
                              </span>
                            </div>

                            {verified ? (
                              <span className="text-emerald-500 text-[10px] font-black tracking-wider uppercase flex items-center gap-1.5 bg-emerald-950/20 px-3 py-1 rounded-lg border border-emerald-500/10">
                                <Check className="w-3.5 h-3.5" /> COMPLETED
                              </span>
                            ) : (
                              <button 
                                onClick={() => handleWatchVideo(id)}
                                className="px-4 py-1.5 rounded-xl font-black uppercase text-[10px] cursor-pointer transition silver-metal text-black tracking-wider hover:brightness-110 active:scale-95"
                              >
                                WATCH
                              </button>
                            )}
                          </div>
                        );
                      })}

                      {filteredVideos.length === 0 && (
                        <p className="text-center text-xs py-10 text-neutral-500">
                          No matching video tasks found inside verification index.
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PAGE 4: NETWORK PANEL */}
              {activeTab === "network" && (
                <motion.div 
                  id="network" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="space-y-6 text-left"
                >
                  <div>
                    <h2 className="text-2xl font-black tracking-tight text-white mb-0.5">
                      Network
                    </h2>
                    <p className="text-xs text-neutral-400">
                      Expand your network cluster to fuel extraction speeds
                    </p>
                  </div>

                  {/* Ref invite link generator */}
                  <div className="glass-panel p-5 space-y-4 border-neutral-800">
                    <span className="text-[10px] text-neutral-500 font-black tracking-widest uppercase block text-center">
                      YOUR EXCLUSIVE NETWORK LINK
                    </span>
                    <div className="bg-neutral-950/80 p-3.5 rounded-2xl border border-white/5 font-mono text-[11px] text-neutral-400 text-center select-all select-text break-all">
                      https://t.me/Epsiloncrypto_bot?start={userData.uid}
                    </div>
                    <button 
                      onClick={copyInvitationURL}
                      className="w-full py-3 rounded-xl silver-metal text-black font-black uppercase text-xs tracking-wider cursor-pointer active:scale-95 transition"
                    >
                      Copy link
                    </button>
                  </div>

                  {/* Social sharing icons */}
                  <div className="grid grid-cols-4 gap-3">
                    <button 
                      onClick={() => distributePlatformShare("whatsapp")}
                      className="glass-item aspect-square rounded-2xl bg-emerald-950/20 hover:bg-emerald-950/40 border-white/5 flex items-center justify-center text-white cursor-pointer transition text-lg"
                      title="Share to WhatsApp"
                    >
                      <Share2 className="w-5 h-5 text-emerald-400" />
                    </button>
                    
                    <button 
                      onClick={() => distributePlatformShare("telegram")}
                      className="glass-item aspect-square rounded-2xl bg-sky-950/20 hover:bg-sky-950/40 border-white/5 flex items-center justify-center text-white cursor-pointer transition text-lg"
                      title="Share to Telegram"
                    >
                      <Send className="w-5 h-5 text-sky-400" />
                    </button>

                    <button 
                      onClick={() => distributePlatformShare("instagram")}
                      className="glass-item aspect-square rounded-2xl bg-pink-950/20 hover:bg-pink-950/40 border-white/5 flex items-center justify-center text-white cursor-pointer transition text-lg"
                      title="Share to Instagram"
                    >
                      <Compass className="w-5 h-5 text-pink-400" />
                    </button>

                    <button 
                      onClick={() => distributePlatformShare("facebook")}
                      className="glass-item aspect-square rounded-2xl bg-blue-950/20 hover:bg-blue-950/40 border-white/5 flex items-center justify-center text-white cursor-pointer transition text-lg"
                      title="Share to Facebook"
                    >
                      <Users className="w-5 h-5 text-blue-400" />
                    </button>
                  </div>

                  {/* Live Network Referral Simulation & Testing Deck */}
                  <div className="glass-panel p-5 space-y-4 border-dashed border-neutral-800">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                      <span className="text-[10px] text-emerald-400 font-extrabold tracking-widest uppercase block">
                        REFERRAL SECURITY TESTING DECK
                      </span>
                    </div>
                    
                    <p className="text-[11px] text-neutral-400 leading-relaxed font-bold">
                      Test your live referral system below: Click the button to simulate a real friend clicking your invite and launching their miner. This triggers a verified onboarding transaction and credits exactly <strong className="text-white">+1.00 EPS</strong> automatically to your balance!
                    </p>

                    <button 
                      onClick={simulateFriendJoin}
                      className="w-full py-3 rounded-xl bg-emerald-950/20 text-emerald-300 font-black uppercase text-[10px] sm:text-xs tracking-wider cursor-pointer border border-emerald-500/10 active:scale-95 transition hover:bg-emerald-950/40"
                    >
                      Simulate Referral Joins ( +1.00 EPS )
                    </button>
                  </div>

                  {/* Cluster leaderboard */}
                  <div className="space-y-3">
                    <h3 className="text-[10px] text-neutral-500 font-black tracking-widest uppercase block">
                      EPSILON DECENTRALIZED LEADERBOARD (MY CLUSTER ONLY)
                    </h3>
                    
                    <div className="space-y-2">
                      {referredFriends.length === 0 ? (
                        <div className="text-center py-10 px-5 bg-neutral-950/40 border border-white/5 rounded-2xl space-y-3">
                          <Users className="w-8 h-8 text-neutral-600 mx-auto animate-pulse" />
                          <div className="space-y-1">
                            <p className="text-xs text-white font-extrabold uppercase tracking-wider">No referred nodes in your cluster</p>
                            <p className="text-[10px] text-neutral-500 max-w-xs mx-auto">
                              No fake values here! This leaderboard shows only authentic participants who join using your official referral invitation link. Click the Simulator button above to verify instantly!
                            </p>
                          </div>
                        </div>
                      ) : (
                        referredFriends.map((lead, idx) => (
                          <div 
                            key={lead.id}
                            className="glass-item p-4 flex justify-between items-center border-neutral-900 hover:border-white/5 transition"
                          >
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-xs font-bold text-neutral-500">
                                {idx + 1}.
                              </span>
                              <div className="w-9 h-9 rounded-full bg-neutral-900 border border-white/5 overflow-hidden flex items-center justify-center shrink-0">
                                <img 
                                  src={lead.pfp} 
                                  alt="Friend profile" 
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <span className="font-extrabold text-[13px] text-white block">
                                  {lead.name}
                                </span>
                                <span className="text-[9px] text-neutral-500 font-semibold block mt-0.5">
                                  User ID: {lead.uid} • Joined {lead.date}
                                </span>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <span className="font-mono text-[12px] font-black text-emerald-400 block">
                                +1.00 EPS
                              </span>
                              <span className="inline-flex items-center gap-0.5 mt-0.5 text-[8px] bg-emerald-950/30 px-1.5 py-0.5 rounded font-black text-emerald-400 border border-emerald-500/10">
                                ACTIVE NODE
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PAGE 5: WALLET CONNECT PANEL */}
              {activeTab === "wallet" && (
                <motion.div 
                  id="wallet" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="space-y-6 text-left"
                >
                  <div>
                    <h2 className="text-2xl font-black tracking-tight text-white mb-0.5">
                      Wallet
                    </h2>
                    <p className="text-xs text-neutral-400">
                      Link and authenticate your local TON wallets for element withdrawal
                    </p>
                  </div>

                  {/* Integrated Wallet info board */}
                  <div className="glass-panel p-6 border-neutral-800 space-y-4">
                    <div className="flex justify-between items-center text-[12px]">
                      <span className="font-bold text-neutral-400">Operator Instance:</span>
                      <strong className="text-white font-extrabold">{profileName}</strong>
                    </div>

                    <div className="flex justify-between items-center text-[12px] border-t border-white/5 pt-3">
                      <span className="font-bold text-neutral-400">Verification Identifier:</span>
                      <strong className="text-white font-mono">{userData.uid}</strong>
                    </div>

                    <div className="flex justify-between items-center text-[12px] border-t border-white/5 pt-3">
                      <span className="font-bold text-neutral-400">EPS Miner Balance:</span>
                      <strong className="text-white font-mono text-lg font-black">{balance.toFixed(2)} EPS</strong>
                    </div>

                    <div className="flex justify-between items-center text-[12px] border-t border-white/5 pt-3">
                      <span className="font-bold text-neutral-400">TON Native Account Balance:</span>
                      <strong className="text-white font-mono">{tonBalance} TON</strong>
                    </div>

                    {walletConnected && (
                      <div className="flex justify-between items-center text-[12px] border-t border-white/5 pt-3">
                        <span className="font-bold text-neutral-400">USDT Native Account Balance:</span>
                        <strong className="text-white font-mono">{usdtBalance} USDT</strong>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-[12px] border-t border-white/5 pt-3">
                      <span className="font-bold text-neutral-400">Security Verification Check:</span>
                      <span className="text-[10px] font-black uppercase text-rose-500 bg-rose-950/20 px-2 py-0.5 rounded border border-rose-500/10">
                        INACTIVE
                      </span>
                    </div>
                  </div>

                  {/* TON Connect simulation panel */}
                  <div className="glass-panel p-5 border-neutral-800 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-[9px] font-black text-neutral-500 uppercase tracking-widest block">
                          WEB3 PORT CONNECTION STATUS
                        </span>
                        <div className={`text-base font-black tracking-tight mt-0.5 ${
                          walletConnected ? "text-emerald-500" : "text-rose-500"
                        }`}>
                          {walletConnected ? "CONNECTED" : "NOT CONNECTED"}
                        </div>
                      </div>

                      <button 
                        disabled={isWalletConnecting}
                        onClick={triggerWalletConnect}
                        className={`px-4 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-wider cursor-pointer transform active:scale-95 transition ${
                          walletConnected 
                            ? "bg-neutral-800 border border-white/10 hover:bg-neutral-900 text-white" 
                            : "silver-metal text-black hover:brightness-110"
                        }`}
                      >
                        {isWalletConnecting ? "Linking..." : walletConnected ? "Disconnect" : "Connect Wallet"}
                      </button>
                    </div>

                    {walletConnected && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="space-y-3 pt-3 border-t border-white/5"
                      >
                        <div>
                          <span className="text-[9px] font-black text-neutral-500 block">CONNECTED ADDRESS</span>
                          <span className="font-mono text-xs text-neutral-300 block break-all mt-0.5">
                            {walletFriendlyAddress}
                          </span>
                        </div>

                        <div>
                          <span className="text-[9px] font-black text-neutral-500 block">AUTHENTICATOR SUITE</span>
                          <span className="font-extrabold text-[12px] text-white block mt-0.5">
                            {connectedWalletName || "Telegram Wallet (Official)"}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* UNISWAP-STYLE SWAP / TRADE LIQUIDITY WIDGET */}
                  {!walletConnected ? (
                    <div className="glass-panel p-6 text-center border-neutral-800 space-y-2">
                      <div className="w-12 h-12 rounded-full bg-neutral-900/60 border border-white/5 flex items-center justify-center mx-auto mb-2 text-neutral-500">
                        <ArrowUpDown className="w-5 h-5 animate-pulse" />
                      </div>
                      <h3 className="font-extrabold text-sm uppercase text-neutral-400 tracking-wider">ELEMENTS SWAP POOL LOCKED</h3>
                      <p className="text-[11px] text-neutral-500 max-w-xs mx-auto">
                        Connect and link your Telegram custom virtual Web3 wallet above to trigger real-time, zero-fee pools trading on the Epsilon Elements ecosystem!
                      </p>
                    </div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-4 font-sans"
                    >
                      {/* SWAP WIDGET CARD */}
                      <div className="glass-panel p-5 border-neutral-800 space-y-4 relative overflow-hidden">
                        
                        {/* Header of Swap widget */}
                        <div className="flex justify-between items-center bg-neutral-950/40 p-2 rounded-xl border border-white/5">
                          <div className="flex items-center gap-1.5">
                            <ArrowUpDown className="w-4 h-4 text-emerald-400" />
                            <span className="text-[10px] font-black text-white uppercase tracking-wider">
                              EPSILON POOL DECENTRALIZED SWAPPER
                            </span>
                          </div>
                          <span className="text-[9px] font-mono font-bold bg-emerald-950/30 border border-emerald-500/10 px-2 py-0.5 rounded text-emerald-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-405 bg-emerald-400 animate-ping" />
                            Uniswap Pool Live
                          </span>
                        </div>

                        {/* Interactive Mode Selector tabs (Buy vs Sell) */}
                        <div className="grid grid-cols-2 gap-2 bg-neutral-950/80 p-1 rounded-xl border border-white/5">
                          <button 
                            onClick={() => {
                              setSwapType("buy");
                              resetOutputs();
                            }}
                            className={`py-2 rounded-lg text-xs font-black uppercase transition-all duration-250 cursor-pointer ${
                              swapType === "buy" 
                                ? "bg-white text-black font-extrabold" 
                                : "text-neutral-400 hover:text-white"
                            }`}
                          >
                            Buy EPS
                          </button>
                          <button 
                            onClick={() => {
                              setSwapType("sell");
                              resetOutputs();
                            }}
                            className={`py-2 rounded-lg text-xs font-black uppercase transition-all duration-250 cursor-pointer ${
                              swapType === "sell" 
                                ? "bg-white text-black font-extrabold" 
                                : "text-neutral-400 hover:text-white"
                            }`}
                          >
                            Sell EPS
                          </button>
                        </div>

                        {/* Swap details */}
                        <div className="space-y-2.5">
                          {/* INPUT FIELD: PAY */}
                          <div className="bg-neutral-950/90 p-4 rounded-xl border border-white/5 space-y-1.5">
                            <div className="flex justify-between items-center text-[10px] font-bold text-neutral-500 uppercase">
                              <span>You Pay</span>
                              <span>
                                Balance: {
                                  swapType === "buy" 
                                    ? (payAsset === "TON" ? `${tonBalance} TON` : `${usdtBalance} USDT`)
                                    : `${balance.toFixed(2)} EPS`
                                }
                              </span>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <input 
                                type="number" 
                                placeholder="0.00" 
                                disabled={isSwapping}
                                value={payAmount}
                                onChange={(e) => handlePayAmountChange(e.target.value)}
                                className="bg-transparent border-none text-xl font-bold text-white placeholder-neutral-700 outline-none w-full font-mono"
                              />
                              
                              {/* Selection Dropdown */}
                              {swapType === "buy" ? (
                                <div className="flex gap-1 bg-neutral-900 border border-white/10 px-2.5 py-1.5 rounded-lg">
                                  <select 
                                    value={payAsset} 
                                    disabled={isSwapping}
                                    onChange={(e) => {
                                      setPayAsset(e.target.value as "TON" | "USDT");
                                      resetOutputs();
                                    }}
                                    className="bg-transparent text-xs font-black text-white focus:outline-none cursor-pointer uppercase"
                                  >
                                    <option value="TON" className="bg-neutral-950 text-white">TON</option>
                                    <option value="USDT" className="bg-neutral-950 text-white">USDT</option>
                                  </select>
                                </div>
                              ) : (
                                <div className="bg-neutral-900 border border-emerald-500/20 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-emerald-400 font-extrabold text-xs">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                  EPS
                                </div>
                              )}
                            </div>
                            <span className="text-[10px] text-neutral-500 font-medium block">
                              {swapType === "buy" 
                                ? `~ $${(Number(payAmount) * (payAsset === "TON" ? getTonPrice() : 1)).toFixed(2)} value`
                                : `~ $${(Number(payAmount) * epsPrice).toFixed(2)} value`
                              }
                            </span>
                          </div>

                          {/* DIVIDER TRANSFER CIRCLE */}
                          <div className="flex justify-center -my-3.5 relative z-10">
                            <div className="w-7 h-7 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-neutral-400 shadow-md">
                              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                            </div>
                          </div>

                          {/* OUTPUT FIELD: RECEIVE */}
                          <div className="bg-neutral-950/90 p-4 rounded-xl border border-white/5 space-y-1.5 pt-4">
                            <div className="flex justify-between items-center text-[10px] font-bold text-neutral-500 uppercase">
                              <span>You Receive (Estimated)</span>
                              <span>
                                Balance: {
                                  swapType === "buy" 
                                    ? `${balance.toFixed(2)} EPS`
                                    : (payAsset === "TON" ? `${tonBalance} TON` : `${usdtBalance} USDT`)
                                }
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <input 
                                type="number" 
                                placeholder="0.00" 
                                disabled={isSwapping}
                                value={receiveAmount}
                                onChange={(e) => handleReceiveAmountChange(e.target.value)}
                                className="bg-transparent border-none text-xl font-bold text-white placeholder-neutral-700 outline-none w-full font-mono"
                              />

                              {swapType === "buy" ? (
                                <div className="bg-neutral-900 border border-emerald-500/20 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-emerald-400 font-extrabold text-xs">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                  EPS
                                </div>
                              ) : (
                                <div className="flex gap-1 bg-neutral-900 border border-white/10 px-2.5 py-1.5 rounded-lg">
                                  <select 
                                    value={payAsset} 
                                    disabled={isSwapping}
                                    onChange={(e) => {
                                      setPayAsset(e.target.value as "TON" | "USDT");
                                      resetOutputs();
                                    }}
                                    className="bg-transparent text-xs font-black text-white focus:outline-none cursor-pointer uppercase"
                                  >
                                    <option value="TON" className="bg-neutral-950 text-white">TON</option>
                                    <option value="USDT" className="bg-neutral-950 text-white">USDT</option>
                                  </select>
                                </div>
                              )}
                            </div>
                            <span className="text-[10px] text-neutral-500 font-medium block">
                              {swapType === "buy" 
                                ? `~ $${(Number(receiveAmount) * epsPrice).toFixed(2)} value`
                                : `~ $${(Number(receiveAmount) * (payAsset === "TON" ? getTonPrice() : 1)).toFixed(2)} value`
                              }
                            </span>
                          </div>
                        </div>

                        {/* Live rate & parameters box */}
                        <div className="bg-neutral-950 p-3 rounded-lg border border-white/5 space-y-1 text-[11px] font-bold text-neutral-400">
                          <div className="flex justify-between">
                            <span>Live Exchange Rate:</span>
                            <span className="font-mono text-white">
                              {payAsset === "TON" 
                                ? `1 TON = ${(getTonPrice() / epsPrice).toFixed(4)} EPS`
                                : `1 USDT = ${(1.00 / epsPrice).toFixed(4)} EPS`
                              }
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Uniswap Liquidity Fee:</span>
                            <span className="text-emerald-400 font-mono">0.01% (Minimized)</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Price Impact:</span>
                            <span className="text-emerald-400 font-mono">&lt; 0.01%</span>
                          </div>
                        </div>

                        {/* Errors & Success logs notifications inside swapper */}
                        {swapError && (
                          <div className="p-3 rounded-lg bg-rose-955 bg-rose-950/20 border border-rose-500/15 text-xs text-rose-400 text-left font-black tracking-wide leading-tight flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1 shrink-0" />
                            <span>{swapError}</span>
                          </div>
                        )}

                        {swapSuccessMsg && (
                          <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/15 text-xs text-emerald-400 text-left font-black tracking-wide leading-tight flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-405 bg-emerald-400 mt-1 shrink-0" />
                            <span>{swapSuccessMsg}</span>
                          </div>
                        )}

                        {/* SWAP EXECUTE SUBMIT CALL TO ACTION */}
                        <button
                          disabled={isSwapping}
                          onClick={executeSwapExchange}
                          className={`w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all duration-300 relative ${
                            isSwapping 
                              ? "bg-neutral-900 border border-neutral-800 text-neutral-500 cursor-not-allowed" 
                              : "silver-metal text-black active:scale-95 cursor-pointer hover:brightness-110"
                          }`}
                        >
                          {isSwapping ? (
                            <div className="flex items-center justify-center gap-2">
                              <RefreshCw className="w-4 h-4 animate-spin text-neutral-400" />
                              <span className="animate-pulse">{swapStep}</span>
                            </div>
                          ) : (
                            `Confirm ${swapType === "buy" ? "Buy Epsilon Swap" : "Sell Epsilon Swap"}`
                          )}
                        </button>
                      </div>

                      {/* SWAP TRANSACTION HISTORY LOGS LIST */}
                      <div className="glass-panel p-5 border-neutral-800 space-y-3">
                        <div className="flex justify-between items-center bg-neutral-950/40 p-2.5 rounded-xl border border-white/5">
                          <div className="flex items-center gap-1.5">
                            <History className="w-4 h-4 text-neutral-400" />
                            <h4 className="font-black text-[10px] text-white uppercase tracking-wider">
                              Exchange Transaction History
                            </h4>
                          </div>
                          {swapLogs.length > 0 && (
                            <button 
                              onClick={() => {
                                setSwapLogs([]);
                                localStorage.removeItem("eps_swap_logs_v5");
                              }}
                              className="text-[9px] text-neutral-500 hover:text-white uppercase font-black"
                            >
                              Clear Logs
                            </button>
                          )}
                        </div>

                        {swapLogs.length === 0 ? (
                          <div className="text-center py-6 text-[10px] text-neutral-500 font-bold uppercase p-4 border border-dashed border-white/5 rounded-xl">
                            All buy / sell actions are tracked here instantly post-swap execution
                          </div>
                        ) : (
                          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-0.5">
                            {swapLogs.map((log) => (
                              <div 
                                key={log.id}
                                className="p-3 rounded-xl bg-neutral-950/80 border border-white/5 flex flex-col gap-1 text-[11px]"
                              >
                                <div className="flex justify-between items-center font-bold">
                                  <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] font-black uppercase ${
                                    log.type === "buy"
                                      ? "bg-emerald-950/30 border border-emerald-500/10 text-emerald-400"
                                      : "bg-rose-950/30 border border-rose-500/10 text-rose-400"
                                  }`}>
                                    {log.type === "buy" ? "BUY ELEMENT SWAP" : "SELL ELEMENT SWAP"}
                                  </span>
                                  <span className="text-[10px] text-neutral-500">{log.timestamp}</span>
                                </div>
                                <div className="flex justify-between items-center pt-1 border-t border-white/5 mt-1 font-semibold font-mono">
                                  <div>
                                    <span className="text-neutral-500">Paid:</span>{" "}
                                    <span className="text-white">{log.fromAmount} {log.fromAsset}</span>
                                    <span className="text-neutral-500 mx-1.5">➔</span>
                                    <span className="text-emerald-400 font-black">{log.toAmount} {log.toAsset}</span>
                                  </div>
                                  <span className="text-[9px] text-neutral-500 hover:text-white cursor-pointer select-all truncate max-w-[80px]">
                                    {log.txHash}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

            </div>
          </main>

          {/* FLOATING HUD BOTTOM NAV BAR */}
          <nav className="fixed bottom-0 inset-x-0 bg-neutral-950/95 backdrop-blur-2xl border-t border-white/5 py-4 px-2 z-50 flex justify-around">
            {[
              { id: "home", label: "Home", icon: HomeIcon },
              { id: "market", label: "Market", icon: TrendingUp },
              { id: "task", label: "Tasks", icon: CheckSquare },
              { id: "network", label: "Network", icon: Users },
              { id: "wallet", label: "Wallet", icon: Wallet }
            ].map((item) => {
              const active = activeTab === item.id;
              const IconComp = item.icon;
              return (
                <button 
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    if (tg) tg.HapticFeedback.impactOccurred("light");
                  }}
                  className={`flex flex-col items-center justify-center gap-1 cursor-pointer transition relative px-3 py-1 rounded-xl ${
                    active ? "text-white" : "text-neutral-600 hover:text-neutral-400"
                  }`}
                >
                  <IconComp className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-wider">
                    {item.label}
                  </span>
                  
                  {active && (
                    <motion.div 
                      layoutId="activeTabGlow"
                      className="absolute -top-4 w-10 h-[3px] bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-emerald-400 shadow-[0_0_15px_rgba(168,85,247,0.85)] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* ==================== UI OVERLAYS ==================== */}

          {/* OVERLAY 1: USER PROFILE & AVATAR EDITOR */}
          <AnimatePresence>
            {activeOverlay === "profile-overlay" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 z-[500] p-6 flex flex-col overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black tracking-tight text-white uppercase">Profile Configuration</h3>
                  <button 
                    onClick={() => setActiveOverlay(null)} 
                    className="p-2 hover:bg-white/10 rounded-full text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6 text-center max-w-md mx-auto w-full flex-1 flex flex-col justify-center">
                  
                  {/* Photo selector area */}
                  <div className="space-y-4">
                    {selectedPfp === "EPSILON_DEFAULT" || !selectedPfp ? (
                      <div id="edit-pfp" className="w-32 h-32 rounded-full border-2 border-emerald-500/30 flex items-center justify-center bg-gradient-to-tr from-neutral-950 via-slate-900 to-neutral-950 relative shadow-[0_0_25px_rgba(16,185,129,0.3)] select-none mx-auto overflow-hidden">
                        <div className="absolute inset-0 bg-radial from-emerald-500/20 to-transparent pointer-events-none" />
                        <span className="font-sans font-black text-emerald-400 text-5xl leading-none select-none">E</span>
                        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30 pointer-events-none" />
                      </div>
                    ) : (
                      <img 
                        id="edit-pfp" 
                        src={selectedPfp} 
                        alt="Selected profile photo" 
                        className="w-32 h-32 rounded-full border-2 border-emerald-500 object-cover mx-auto shadow-2xl bg-neutral-950"
                      />
                    )}
                    
                    <div className="flex gap-2 justify-center">
                      <button 
                        onClick={triggerImageSelect}
                        className="px-5 py-2 rounded-xl silver-metal text-black font-black uppercase text-[10px] tracking-wider cursor-pointer font-sans"
                      >
                        Choose Photo
                      </button>
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        onChange={handleImageFileLoad}
                        accept="image/*"
                        className="hidden"
                      />
                    </div>
                  </div>

                  {/* Set custom nickname */}
                  <div className="space-y-2 text-left">
                    <label className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest block font-sans">
                      Edit Profile Nicname:
                    </label>
                    <input 
                      type="text" 
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      placeholder="My custom alias..."
                      className="w-full bg-neutral-900 border border-white/5 rounded-2xl py-3 px-4 text-white text-sm focus:outline-none focus:border-white/20 font-bold"
                    />
                  </div>

                  {/* Premium preset avatars list */}
                  <div className="space-y-3 text-left">
                    <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest block text-center font-sans">
                      PREMIUM UNIVERSE AVATARS
                    </span>

                    {/* Age Group Filter Tabs */}
                    <div className="flex gap-1 overflow-x-auto pb-1.5 scrollbar-none justify-start sm:justify-center">
                      {["All", "Child", "Teen", "Young Adult", "Adult", "Senior"].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setPfpCategory(cat)}
                          className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 transition-all cursor-pointer border ${
                            pfpCategory === cat
                              ? "bg-emerald-500 text-black border-emerald-500 font-extrabold"
                              : "bg-neutral-900/60 text-neutral-400 border-white/5 hover:border-white/10 hover:text-white"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-4 gap-3 pt-1 max-h-[160px] overflow-y-auto px-1 justify-center scrollbar-thin">
                      {pfpCategory === "All" && (
                        <div 
                          onClick={() => setSelectedPfp("EPSILON_DEFAULT")}
                          className={`w-14 h-14 rounded-full border cursor-pointer hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center bg-gradient-to-tr from-neutral-950 via-slate-900 to-neutral-950 relative overflow-hidden ${
                            selectedPfp === "EPSILON_DEFAULT" ? "border-emerald-500 shadow-lg shadow-emerald-500/20" : "border-white/10 opacity-70"
                          }`}
                        >
                          <span className="font-sans font-black text-emerald-400 text-sm select-none">E</span>
                          <span className="text-[8px] text-neutral-500 font-bold block mt-0.5 truncate">Default</span>
                        </div>
                      )}
                      {PRESET_AVATARS
                        .filter(avatar => pfpCategory === "All" || avatar.ageGroup === pfpCategory)
                        .map((avatar) => {
                          const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${avatar.seed}`;
                          const isMatch = selectedPfp === avatarUrl;
                          return (
                            <div
                              key={avatar.seed}
                              onClick={() => setSelectedPfp(avatarUrl)}
                              className="cursor-pointer text-center flex flex-col items-center group/item transition"
                            >
                              <div className="relative">
                                <img 
                                  src={avatarUrl}
                                  className={`w-14 h-14 rounded-full border-2 bg-neutral-950/80 object-contain p-0.5 transition duration-300 ${
                                    isMatch ? "border-emerald-500 shadow-lg shadow-emerald-500/20 scale-105" : "border-white/5 opacity-70 group-hover/item:opacity-100 group-hover/item:border-white/20"
                                  }`}
                                  alt={avatar.name}
                                />
                                {isMatch && (
                                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-black rounded-full p-0.5 border border-black">
                                    <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                    </svg>
                                  </div>
                                )}
                              </div>
                              <span className={`text-[8px] font-black block mt-1.5 max-w-[62px] truncate transition duration-300 ${isMatch ? "text-emerald-400 font-bold" : "text-neutral-400 group-hover/item:text-white"}`}>
                                {avatar.name}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  {/* Save configurations */}
                  <div className="pt-6 mt-auto">
                    <button 
                      onClick={commitProfileSettings}
                      className="w-full py-4 rounded-xl silver-metal text-black font-black uppercase text-sm tracking-widest cursor-pointer"
                    >
                      Save Nickname & Avatar
                    </button>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERLAY 2: VOUCHERS / PROMOTIONS CODES */}
          <AnimatePresence>
            {activeOverlay === "reward-overlay" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 z-[500] p-6 flex flex-col justify-center items-center"
              >
                <div className="w-full max-w-sm glass-panel p-6 space-y-6 relative border-neutral-800">
                  <button 
                    onClick={() => setActiveOverlay(null)} 
                    className="absolute top-4 right-4 text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="text-center space-y-2">
                    <h3 className="text-lg font-black tracking-widest uppercase">Voucher Rewards</h3>
                    <p className="text-xs text-neutral-400">
                      Submit active voucher keys (EPS-XXXX) to claim premium balance fusion codes.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <input 
                      type="text" 
                      placeholder="EPS-VIPP-KEYS" 
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 rounded-2xl py-3 text-center tracking-widest text-white text-sm focus:outline-none focus:border-white/20 font-black"
                    />

                    <button 
                      onClick={commitPromoClaim}
                      className="w-full py-3.5 rounded-xl silver-metal text-black font-black uppercase text-xs tracking-wider cursor-pointer text-center"
                    >
                      Claim Reward Code
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERLAY 3: SYSTEM CONVERSATIONAL COMPASS MENU LIST */}
          <AnimatePresence>
            {activeOverlay === "menu-overlay" && (
              <motion.div 
                initial={{ slideX: 100, opacity: 0 }}
                animate={{ slideX: 0, opacity: 1 }}
                exit={{ slideX: 100, opacity: 0 }}
                className="fixed inset-0 bg-black/98 z-[500] p-6 flex flex-col overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-black tracking-tight text-white uppercase">System Menu</h3>
                  <button 
                    onClick={() => setActiveOverlay(null)} 
                    className="p-2 hover:bg-white/10 rounded-full text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-3 max-w-md mx-auto w-full">
                  {[
                    { id: "reward-overlay", label: "Profit Voucher Codes", desc: "Claim voucher codes", icon: Award },
                    { id: "ai-overlay", label: "AI Epsilon Space Assistant", desc: "Interactive intelligence core", icon: MessageSquare },
                    { id: "terms-overlay", label: "T&C Smart Contracts", desc: "View agreements and parameters", icon: Shield },
                    { id: "roadmap-overlay", label: "Cluster Development Roadmap", desc: "Project milestones", icon: Compass },
                    { id: "why-overlay", label: "Why Choose Epsilon Ecosystem", desc: "Utility and stability analysis", icon: Info }
                  ].map((row) => {
                    const RowIcon = row.icon;
                    return (
                      <div 
                        key={row.id}
                        onClick={() => setActiveOverlay(row.id)}
                        className="glass-item p-4 flex items-center justify-between cursor-pointer hover:bg-white/10 transition border-white/5 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <RowIcon className="w-5 h-5 text-neutral-400" />
                          <div>
                            <span className="font-extrabold text-[13px] text-white block">
                              {row.label}
                            </span>
                            <span className="text-[9px] text-neutral-500 font-bold block mt-0.5 uppercase tracking-wider">
                              {row.desc}
                            </span>
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-neutral-605" />
                      </div>
                    );
                  })}

                  <div 
                    onClick={() => window.open("https://t.me/Epsilonchatx", "_blank")}
                    className="glass-item p-4 flex items-center justify-between cursor-pointer hover:bg-white/10 transition border-white/5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-neutral-400" />
                      <div>
                        <span className="font-extrabold text-[13px] text-white block">
                          Customer Support Channel
                        </span>
                        <span className="text-[9px] text-neutral-500 font-bold block mt-0.5 uppercase tracking-wider">
                          Speak with technicians
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-neutral-605" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERLAY 4: AI INTELLIGENCE SYSTEM OVERLAY */}
          <AnimatePresence>
            {activeOverlay === "ai-overlay" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 z-[600] p-6 flex flex-col h-full"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-black tracking-tight text-white uppercase">AI Epsilon</h3>
                  <button 
                    onClick={() => setActiveOverlay("menu-overlay")} 
                    className="p-2 hover:bg-white/10 rounded-full text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* AI Chat core */}
                <div className="flex-1 bg-neutral-950/80 rounded-2xl border border-white/5 p-4 overflow-y-auto space-y-3 flex flex-col justify-start max-w-md mx-auto w-full">
                  {aiChat.map((msg, i) => (
                    <div 
                      key={i} 
                      className={`p-3 max-w-[85%] rounded-2xl text-[12px] leading-relaxed select-text ${
                        msg.sender === "ai" 
                          ? "bg-neutral-900 border border-white/5 text-neutral-350 self-start text-left" 
                          : "silver-metal text-black font-extrabold self-end text-right"
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                </div>

                {/* AI input section */}
                <div className="mt-4 flex gap-2 max-w-md mx-auto w-full items-center">
                  <input 
                    type="text" 
                    placeholder="Enter query for analyzer..." 
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAISend()}
                    className="flex-1 bg-neutral-900 border border-white/5 rounded-2xl py-3 px-4 text-white text-xs focus:outline-none focus:border-white/20"
                  />
                  
                  <button 
                    onClick={handleAISend}
                    className="h-11 w-11 rounded-xl silver-metal text-black flex items-center justify-center hover:brightness-110 active:scale-95 cursor-pointer transition shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERLAY 5: TERMS AND CONDITIONS */}
          <AnimatePresence>
            {activeOverlay === "terms-overlay" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 z-[600] p-6 flex flex-col overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black text-white gold-text uppercase">Terms & Conditions</h3>
                  <button 
                    onClick={() => setActiveOverlay("menu-overlay")} 
                    className="p-2 hover:bg-white/10 rounded-full text-white cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6 max-w-md mx-auto w-full pb-10">
                  <div className="w-full h-40 rounded-2xl overflow-hidden border border-white/10">
                    <img 
                      src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" 
                      alt="Secured System Banner" 
                      className="w-full h-full object-cover opacity-60"
                    />
                  </div>

                  <div className="glass-panel p-5 border-amber-500/20 text-left space-y-4">
                    <p className="font-extrabold text-[#fcf6ba] text-xs">
                      Ecosystem Portal: <span className="text-white hover:underline cursor-pointer">epsilons.io</span>
                    </p>
                    <p className="font-extrabold text-[#fcf6ba] text-xs border-t border-white/5 pt-3">
                      Supply Limit: <span className="text-white">900,000 EPS Coins</span>
                    </p>
                    
                    <div className="space-y-2 text-[11px] text-neutral-300 leading-relaxed border-t border-white/5 pt-3">
                      <div>✓ Single Account Authority: Each element miner holds absolute permissions for one instance account uniquely, duplicate nodes are decommissioned on detection.</div>
                      <div>✓ Sybil Attacks Restrictions: Multi-nodes cloning or fake artificial refs clusters are restricted, balance assets are subject to security clearance indexes.</div>
                      <div>✓ Fraud Audits Verification: Epsilon operates smart wallet indexes checks on withdrawal, unauthorized or corrupted loops violate transaction standards.</div>
                      <div>✓ Cooldown Fusions Policies: Claim cycles adhere to 2 hours element rotation timers strictly.</div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveOverlay("menu-overlay")}
                    className="w-full py-4 rounded-xl gold-metal text-black font-black uppercase text-xs tracking-widest cursor-pointer text-center"
                  >
                    Agree & Authorize Node
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERLAY 6: DEVELOPMENT MILESTONES ROADMAP */}
          <AnimatePresence>
            {activeOverlay === "roadmap-overlay" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 z-[600] p-6 flex flex-col overflow-y-auto text-left"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black text-white gold-text uppercase">Development Roadmap</h3>
                  <button 
                    onClick={() => setActiveOverlay("menu-overlay")} 
                    className="p-2 hover:bg-white/10 rounded-full text-white cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6 max-w-md mx-auto w-full pb-10">
                  <div className="pl-6 border-l-2 border-white/10 space-y-6 relative ml-3">
                    {[
                      { title: "PHASE 1", desc: "EPS Element Extraction launch • Telegram Mini App deployment • Verification video reward channels • Wallet linking integrations." },
                      { title: "PHASE 2", desc: "Global cluster communities expansion • Aggressive marketing protocols • Geckoterminal real-time pool integrations." },
                      { title: "PHASE 3", desc: "DeFi element fusions pools • Dedicated element staking mechanisms • Epsilon NFT badge keys minting loops." },
                      { title: "PHASE 4", desc: "Cross-chain fusions • Strategic DEX listing agreements • Merchant direct utility portals authorized." }
                    ].map((step) => (
                      <div key={step.title} className="relative">
                        {/* Milestone dot hook */}
                        <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-white shadow-[0_0_8px_#fff]" />
                        <h4 className="gold-text font-black text-xs tracking-wider">{step.title}</h4>
                        <p className="text-[12px] text-neutral-400 leading-relaxed mt-1 font-medium">{step.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="w-full h-32 rounded-2xl overflow-hidden border border-white/10">
                    <img 
                      src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" 
                      alt="Cosmic Star map indicator" 
                      className="w-full h-full object-cover opacity-65"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERLAY 7: WHY CHOOSE EPSILON */}
          <AnimatePresence>
            {activeOverlay === "why-overlay" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 z-[600] p-6 flex flex-col overflow-y-auto text-left"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black text-white gold-text uppercase">Why Choose Epsilon</h3>
                  <button 
                    onClick={() => setActiveOverlay("menu-overlay")} 
                    className="p-2 hover:bg-white/10 rounded-full text-white cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6 max-w-md mx-auto w-full pb-10">
                  <div className="w-full h-44 rounded-2xl overflow-hidden border border-white/10">
                    <img 
                      src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80" 
                      alt="Blockchain illustration" 
                      className="w-full h-full object-cover opacity-60"
                    />
                  </div>

                  <div className="glass-panel p-5 space-y-4 border-neutral-800 leading-relaxed text-[12px]">
                    <div className="gold-text font-extrabold">✓ Sustainable Limit Mechanics</div>
                    <p className="text-neutral-400 pl-4">EPS element operates on limited absolute index (900,000 maximum total), reducing standard dilution risks compared to infinite network loops.</p>

                    <div className="gold-text font-extrabold border-t border-white/5 pt-3">✓ Integrated live tracking</div>
                    <p className="text-neutral-400 pl-4">Our systems are bound directly with Geckoterminal pool indexes via BSC blockchain API, ensuring real-time element metrics.</p>

                    <div className="gold-text font-extrabold border-t border-white/5 pt-3">✓ Strict Sybil audits</div>
                    <p className="text-neutral-400 pl-4">Network cluster authorizations prevent bot nodes corruptions, securing legitimate element holders fusions weights.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERLAY 8: WITHDRAW RULES DETAILED SHEET */}
          <AnimatePresence>
            {activeOverlay === "rules-overlay" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 z-[600] p-6 flex flex-col overflow-y-auto text-left"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-black text-white gold-text uppercase">Withdrawal Policies</h3>
                  <button 
                    onClick={() => setActiveOverlay("menu-overlay")} 
                    className="p-2 hover:bg-white/10 rounded-full text-white cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6 max-w-md mx-auto w-full pb-10">
                  <div className="w-full h-40 rounded-2xl overflow-hidden border border-white/10">
                    <img 
                      src="https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&w=800&q=80" 
                      alt="Capital ledger transfers" 
                      className="w-full h-full object-cover opacity-65"
                    />
                  </div>

                  <div className="glass-panel p-5 border-neutral-800 text-neutral-350 text-xs text-left space-y-4">
                    <h4 className="font-black text-white text-sm uppercase">Active Withdrawal Conditions</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <p>Maintain continuous residual node stake of at least <strong className="text-white font-mono">3.00 EPS</strong> balance.</p>
                      </div>
                      <div className="text-neutral-500 font-extrabold text-center font-mono text-[9px] uppercase tracking-wider">OR</div>
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <p>Complete a minimum Authorized Validator investment subscription of <strong className="text-white font-mono">$300.00 USD</strong> value.</p>
                      </div>
                    </div>
                  </div>

                  <div className="glass-item p-4 text-center">
                    <span className="text-[10px] text-neutral-500 font-black tracking-widest block uppercase mb-2">
                      TRANSACTIONS CLEARANCE PHASES STATUS
                    </span>
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {[
                        { label: "Pending", bg: "bg-yellow-950/20 border-yellow-500/20 text-yellow-300" },
                        { label: "Reviewing", bg: "bg-cyan-950/20 border-cyan-500/20 text-cyan-300" },
                        { label: "Authorized", bg: "bg-blue-950/20 border-blue-500/20 text-blue-300" },
                        { label: "Dispatched", bg: "bg-emerald-950/20 border-emerald-500/20 text-emerald-300" }
                      ].map((badge) => (
                        <span key={badge.label} className={`text-[9px] px-2.5 py-1 rounded-full font-black uppercase tracking-wider border ${badge.bg}`}>
                          {badge.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERLAY 9: VIDEO CODE VERIFICATION POPUP */}
          <AnimatePresence>
            {activeOverlay === "video-verify-modal" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/95 z-[700] p-6 flex flex-col justify-center items-center"
              >
                <div className="w-full max-w-sm glass-panel p-6 space-y-5 relative border-neutral-800 text-center">
                  <h3 className="text-lg font-black tracking-widest uppercase">Verify Video Code</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Enter the secret 6-digit verification code displayed inside Youtube stream Loop for <strong>Video Task {currentWatchingVideoId}</strong>.
                  </p>

                  <div className="space-y-4">
                    <input 
                      type="text" 
                      placeholder="6x digit code..." 
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 rounded-2xl py-3 text-center tracking-widest text-white text-sm focus:outline-none focus:border-white/20 font-black"
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => {
                          setActiveOverlay(null);
                          setVerificationCode("");
                          setCurrentWatchingVideoId(null);
                        }}
                        className="py-3 rounded-xl bg-neutral-900 text-neutral-400 font-black uppercase text-[10px] tracking-wider cursor-pointer border border-white/5"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={submitVideoVerificationCode}
                        className="py-3 rounded-xl silver-metal text-black font-black uppercase text-[10px] tracking-wider cursor-pointer"
                      >
                        Verify
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      )}

    </div>
  );
}
