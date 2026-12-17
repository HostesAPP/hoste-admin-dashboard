import { apiClient } from "@/lib/api-client";
import { ReferralParams } from "./schemas/referral.filter.schema";
import {
  ReferrerDirectory,
  TopReferrerResponse,
} from "./types/referrers.types";
// import { PayoutParams } from "./types/payouts.types";
import { EarningsParams } from "./schemas/earnings.schema";
import { ReferrersParams } from "./schemas/referrers.filter.schema";
import { PayoutsParams } from "./schemas/payouts.filter.schema";
import { PayoutsResponse } from "./types/payouts.types";
import { ReferralsResponse } from "./types/referrals.types";
import { ReferralEarningsResponse } from "./types/earnings.types";
import { ReferralStatsResponse } from "./types/referrals.overview.types";

export class ReferralsApi {
  static async getReferral(id: string) {
    return apiClient(`/api/v1/referrals/${id}`, {
      method: "GET",
    });
  }
  static async getReferrals(params: ReferralParams) {
    const query = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
      if (value !== null && value !== undefined) {
        query.set(key, String(value));
      }
    }
    const queryString = query.toString();
    return apiClient<ReferralsResponse>(
      `/referrals/admin${queryString ? `?${queryString}` : ""}`,
      {
        method: "GET",
      },
    );
  }

  static async getReferralOverview(days: number) {
    return apiClient<ReferralStatsResponse>(
      `/referrals/admin/overview${days ? `?${days}` : ""}`,
      {
        method: "GET",
      },
    );
  }

  static async getTopReferrers(limit: number) {
    return apiClient<TopReferrerResponse>(
      `/referrals/admin/top-referrers?limit=${limit}`,
    );
  }

  static async getReferrers(params: ReferrersParams) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== null && value !== undefined) {
        query.set(key, String(value));
      }
    }
    const queryString = query.toString();
    return apiClient<ReferrerDirectory>(
      `/referrals/admin/referrers${queryString ? `?${queryString}` : ""}`,
    );
  }
  static async getPayouts(params: PayoutsParams) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== null && value !== undefined) {
        query.set(key, String(value));
      }
    }
    const queryString = query.toString();
    return apiClient<PayoutsResponse>(
      `/referrals/admin/payouts${queryString ? `?${queryString}` : ""}`,
    );
  }
  static async getEarnings(params: EarningsParams) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== null && value !== undefined) {
        query.set(key, String(value));
      }
    }
    const queryString = query.toString();
    return apiClient<ReferralEarningsResponse>(
      `/referrals/admin/earnings${queryString ? `?${queryString}` : ""}`,
    );
  }

  static async disburseReferralEarning(id: string) {
    return apiClient(`/api/v1/referrals/admin/${id}/disburse`, {
      method: "POST",
    });
  }
}
