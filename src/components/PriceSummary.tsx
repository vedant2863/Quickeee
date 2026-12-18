import { Link } from "react-router-dom";
import { Tag, Truck, ChevronRight } from "lucide-react";
import { useStore } from "../store/useStore";
import {
  calcPriceSummary,
  formatINR,
  FREE_DELIVERY_THRESHOLD,
} from "../utils/pricing";

interface PriceSummaryProps {
  /** When true, shows the "View coupons / applied coupon" row */
  showCouponRow?: boolean;
  /** When true, renders a full-width "Proceed to Checkout" button */
  showCheckoutButton?: boolean;
  /** When true, renders a full-width "Place Order" button (checkout page) */
  showPlaceOrderButton?: boolean;
  onPlaceOrder?: () => void;
  isProcessing?: boolean;
}

export default function PriceSummary({
  showCouponRow = false,
  showCheckoutButton = false,
  showPlaceOrderButton = false,
  onPlaceOrder,
  isProcessing = false,
}: PriceSummaryProps) {
  const items = useStore((s) => s.items);
  const activeCoupon = useStore((s) => s.activeCoupon);
  const removeCoupon = useStore((s) => s.removeCoupon);

  const {
    mrpTotal,
    productDiscount,
    couponDiscount,
    delivery,
    total,
    freeDeliveryShortfall,
  } = calcPriceSummary(items, activeCoupon);

  const hasItems = items.length > 0;

  return (
    <div className="bg-white border border-[#E5E4DC] rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-5 pb-3 border-b border-[#E5E4DC]">
        <h2 className="font-display text-lg font-bold text-[#171717]">
          Price Details
        </h2>
      </div>

      <div className="px-5 py-4 space-y-3">
        {/* Line 1: Total MRP */}
        <PriceLine
          label={`MRP Total (${items.reduce((a, i) => a + i.quantity, 0)} items)`}
          value={formatINR(mrpTotal)}
          muted
        />

        {/* Line 2: Product Discount */}
        {productDiscount > 0 && (
          <PriceLine
            label="Product Discount"
            value={`−${formatINR(productDiscount)}`}
            highlight
          />
        )}

        {/* Line 3: Coupon Discount */}
        {couponDiscount > 0 && (
          <PriceLine
            label={`Coupon (${activeCoupon?.code ?? ""})`}
            value={`−${formatINR(couponDiscount)}`}
            highlight
          />
        )}

        {/* Line 4: Delivery Fee */}
        <PriceLine
          label="Delivery"
          value={delivery === 0 ? "FREE" : formatINR(delivery)}
          highlight={delivery === 0}
        />

        {/* Free delivery progress nudge */}
        {freeDeliveryShortfall > 0 && hasItems && (
          <p className="text-xs text-[#6B7280] bg-[#F8F7F0] rounded-lg px-3 py-2">
            Add{" "}
            <span className="font-semibold text-[#171717]">
              {formatINR(freeDeliveryShortfall)}
            </span>{" "}
            more for free delivery
          </p>
        )}

        {/* Divider */}
        <div className="border-t border-dashed border-[#E5E4DC] pt-3">
          {/* Line 5: Payable Total */}
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-base text-[#171717]">
              Total Payable
            </span>
            <span className="font-display font-bold text-xl text-[#171717]">
              {formatINR(total)}
            </span>
          </div>

          {/* Total savings callout */}
          {productDiscount + couponDiscount > 0 && (
            <p className="mt-1 text-xs text-[#171717] bg-[#D9FF43] rounded-md px-2 py-1 inline-block font-semibold">
              You're saving {formatINR(productDiscount + couponDiscount)}!
            </p>
          )}
        </div>
      </div>

      {/* Coupon row */}
      {showCouponRow && (
        <div className="px-5 pb-4 border-t border-[#E5E4DC] pt-4">
          {activeCoupon ? (
            <div className="flex items-center justify-between gap-2 bg-[#D9FF43]/20 border border-[#D9FF43] rounded-xl px-3 py-2">
              <div className="flex items-center gap-2">
                <Tag size={15} className="text-[#171717] shrink-0" />
                <span className="text-sm font-semibold text-[#171717]">
                  {activeCoupon.code}
                </span>
                <span className="text-xs text-[#6B7280]">applied</span>
              </div>
              <button
                onClick={removeCoupon}
                className="text-xs font-semibold text-[#FF7043] hover:underline"
                aria-label={`Remove coupon ${activeCoupon.code}`}
              >
                Remove
              </button>
            </div>
          ) : (
            <Link
              to="/coupons"
              className="flex items-center justify-between w-full text-sm font-medium text-[#171717] hover:text-[#171717] group"
            >
              <span className="flex items-center gap-2">
                <Tag size={15} className="text-[#6B7280]" />
                View available coupons
              </span>
              <ChevronRight
                size={15}
                className="text-[#6B7280] group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          )}
        </div>
      )}

      {/* Checkout button */}
      {showCheckoutButton && hasItems && (
        <div className="px-5 pb-5">
          <Link
            to="/checkout"
            className="block w-full text-center bg-[#D9FF43] hover:bg-[#c8ee32] text-[#171717] font-display font-bold py-3.5 rounded-xl transition-colors text-base"
          >
            Proceed to Checkout
          </Link>
        </div>
      )}

      {/* Place Order button (checkout page) */}
      {showPlaceOrderButton && onPlaceOrder && (
        <div className="px-5 pb-5">
          <button
            onClick={onPlaceOrder}
            disabled={!hasItems || isProcessing}
            className="w-full bg-[#D9FF43] hover:bg-[#c8ee32] disabled:opacity-50 disabled:cursor-not-allowed text-[#171717] font-display font-bold py-3.5 rounded-xl transition-colors text-base"
            aria-label={`Pay ${formatINR(total)}`}
          >
            {isProcessing ? "Processing…" : `Pay ${formatINR(total)}`}
          </button>
        </div>
      )}

      {/* Free delivery badge */}
      {delivery === 0 && hasItems && (
        <div className="px-5 pb-4">
          <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
            <Truck size={13} />
            <span>
              {activeCoupon?.type === "freeship"
                ? `Free delivery applied with ${activeCoupon.code}`
                : `Free delivery on orders above ${formatINR(FREE_DELIVERY_THRESHOLD)}`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Helper component ─────────────────────────────────────────────────────────

function PriceLine({
  label,
  value,
  muted = false,
  highlight = false,
}: {
  label: string;
  value: string;
  muted?: boolean;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span
        className={`text-sm ${muted ? "text-[#6B7280]" : "text-[#171717]"}`}
      >
        {label}
      </span>
      <span
        className={`text-sm font-medium ${
          highlight
            ? "text-green-600"
            : muted
              ? "text-[#6B7280]"
              : "text-[#171717]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
