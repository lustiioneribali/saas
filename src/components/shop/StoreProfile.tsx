import { useState } from "react";
import { Check } from "lucide-react";
import { storeConfig } from "@/data/storeData";

export const StoreProfile = () => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [couponRedeemed, setCouponRedeemed] = useState(false);

  return (
    <div className="bg-background px-4 py-3">
      {/* Store Info Row */}
      <div className="flex items-center gap-3">
        {/* Store Logo - Now using image */}
        <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
          <img 
            src={storeConfig.logo} 
            alt={storeConfig.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Store Name and Sales */}
        <div className="flex-1 min-w-0">
          <h1 className="text-[16px] font-bold text-foreground truncate">{storeConfig.name}</h1>
          <p className="text-[13px] text-[#86868b]">
            {storeConfig.totalSales} vendido(s)
          </p>
        </div>

        {/* Follow Button */}
        <div className="flex gap-2">
          <button 
            onClick={() => setIsFollowing(!isFollowing)}
            className={`px-5 py-1.5 rounded-full text-[13px] font-medium transition-colors flex items-center gap-1 ${
              isFollowing 
                ? "bg-secondary text-foreground border border-border" 
                : "bg-primary text-white"
            }`}
          >
            {isFollowing ? (
              <>
                <Check className="w-3 h-3" />
                Seguindo
              </>
            ) : (
              "Seguir"
            )}
          </button>
        </div>
      </div>

      {/* Coupon Section */}
      <div className="mt-3 flex items-center justify-between bg-[#f8f8f8] rounded-lg p-3">
        <div>
          <p className="text-[14px] font-medium text-foreground">{storeConfig.coupon.title}</p>
          <p className="text-[12px] text-[#86868b]">
            {storeConfig.coupon.description} {storeConfig.coupon.minValue}
          </p>
        </div>
        <button 
          onClick={() => setCouponRedeemed(true)}
          disabled={couponRedeemed}
          className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-colors flex items-center gap-1 ${
            couponRedeemed 
              ? "bg-secondary text-muted-foreground cursor-default" 
              : "bg-primary text-white"
          }`}
        >
          {couponRedeemed ? (
            <>
              <Check className="w-3 h-3" />
              Resgatado
            </>
          ) : (
            "Resgatar"
          )}
        </button>
      </div>
    </div>
  );
};
