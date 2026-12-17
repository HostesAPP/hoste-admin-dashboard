"use client";
import { ReferralDateFilters } from "./referral.date.filters";
import { referralInDateRange } from "../referrals.date.utils";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type {
  ReferredPerson,
  ReferrersDetails,
} from "../types/referrers.types";
import type { ReferralStatus } from "../types/referrals.types";
import {
  ReferrerStatusBadge,
  ReferrersPagination,
  ReferrersSelect,
} from "./ReferrersControls";

type statusFilter = ReferralStatus | "All";

export function ReferrerDetails({
  referrer,
  history,
  onBack,
  backLabel = "Back to Referrers",
}: {
  referrer: ReferrersDetails;
  history: ReferredPerson[];
  onBack: () => void;
  backLabel?: string;
}) {
  const [status, setStatus] = useState("All");
  const [dates, setDates] = useState({ dateFrom: "", dateTo: "" });
  const [pageState, setPageState] = useState({ page: 1, key: "" });
  const [selected, setSelected] = useState<ReferredPerson | null>(null);
  const key = `${status}:${dates.dateFrom}:${dates.dateTo}`;
  const qualificationRate =
    Number(referrer.totalReferred) > 0
      ? (
          (Number(referrer.qualified) / Number(referrer.totalReferred)) *
          100
        ).toFixed(2) + "%"
      : "0%";
  const qualified = Number(referrer.qualified);
  const totalReferred = Number(referrer.totalReferred);
  const pending = totalReferred - qualified;
  const earning = 1000;

  const filtered = history.filter((referred) => {
    return (
      (status === "All" || referred.referralStatus === status) &&
      referralInDateRange(referred.referredAt, dates.dateFrom, dates.dateTo)
    );
  });
  const page =
    pageState.key === key
      ? Math.min(pageState.page, Math.max(1, Math.ceil(filtered.length / 5)))
      : 1;
  // const threshold = referrer.threshold;
  const metrics = [
    {
      label: "TOTAL REFERRALS",
      value: String(Number(referrer.totalReferred)),
      detail: "People referred",
      tone: "text-foreground",
    },
    {
      label: "QUALIFIED",
      value: String(Number(referrer.qualified)),
      detail: "Successful referrals",
      tone: "text-success",
    },
    {
      label: "QUALIFICATION RATE",
      value: qualificationRate,
      detail: `${Number(referrer.qualified)} of ${Number(referrer.totalReferred)} referrals`,
      tone: "text-foreground",
    },
    {
      label: "REFERRAL EARNINGS",
      value: `₦${Number(referrer.earnings).toLocaleString()}`,
      detail: "Total rewards generated",
      tone: "text-primary",
    },
  ];
  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-muted-foreground">
            Referrals / Referrer Details
          </p>
          <h1 className="text-2xl font-bold">{referrer.displayName}</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            View referral activity, qualification progress and earnings for this
            referrer.
          </p>
        </div>
        <Button variant="outline" className="text-xs" onClick={onBack}>
          <ArrowLeft className="size-3.5" />
          {backLabel}
        </Button>
      </header>
      <section className="flex items-center gap-5 rounded-lg border border-border bg-card p-5">
        <Avatar className="size-11">
          <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
            {referrer.displayName
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-sm font-bold">{referrer.displayName}</h2>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Referral Code: {referrer.referrerCode}
          </p>
        </div>
        <div className="ml-10 border-l border-border pl-6">
          <ReferrerStatusBadge status={referrer.profileStatus} />
          <p className="mt-1 text-[11px] text-muted-foreground">
            {referrer.email}
          </p>
        </div>
      </section>
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-lg border border-border bg-card p-4"
          >
            <h2
              className={`text-[10px] font-semibold ${metric.tone === "text-foreground" ? "text-muted-foreground" : metric.tone}`}
            >
              {metric.label}
            </h2>
            <p className={`mt-1 text-2xl font-bold ${metric.tone}`}>
              {metric.value}
            </p>
            <p
              className={`mt-1 text-[11px] ${metric.tone === "text-foreground" ? "text-muted-foreground" : metric.tone}`}
            >
              {metric.detail}
            </p>
          </article>
        ))}
      </div>
      <div className="grid grid-cols-[1fr_1fr] gap-5">
        <section className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-sm font-bold">Referral Status Breakdown</h2>
              <div className="mt-1 text-[11px] text-muted-foreground flex justify-between">
                <p className="flex flex-col items-center gap-2">
                  <span>{referrer.qualified}</span> <span>Qualified</span>
                </p>
                <p className="flex flex-col items-center gap-2">
                  <span>
                    {Number(referrer.totalReferred) -
                      Number(referrer.qualified)}
                  </span>{" "}
                  <span>Pending</span>
                </p>
                <p className="flex flex-col items-center gap-2">
                  <span>{referrer.totalReferred}</span>
                  <span>Total</span>
                </p>
              </div>
            </div>
          </div>
          <div
            role="progressbar"
            aria-label="Referral threshold progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={qualified}
            aria-valuetext={`${qualified} of ${totalReferred} people`}
            className="mt-4 h-2 overflow-hidden rounded-full bg-muted"
          >
            <div
              className={
                referrer.qualified === referrer.totalReferred
                  ? "h-full bg-success"
                  : "h-full bg-primary"
              }
              style={{
                width: `${(qualified / totalReferred) * 100}%`,
              }}
            />
          </div>
          <p
            className={`mt-2 text-[11px] font-semibold ${qualified === totalReferred ? "text-success" : "text-primary"}`}
          >
            {qualified === totalReferred ? "Threshold reached" : "In progress"}
          </p>
          <div className="mt-2 flex justify-between gap-5 text-[10px] text-muted-foreground">
            <span>
              {((qualified / totalReferred) * 100).toFixed(2)}% Qualified
            </span>
            <span>{((pending / totalReferred) * 100).toFixed(2)}% Pending</span>
          </div>
        </section>
        <section className="rounded-lg border border-border bg-card p-5">
          <h2 className="text-sm font-bold">Earnings Summary</h2>
          <dl className="mt-6 grid grid-cols-3 gap-3">
            {[
              ["Total Earned", referrer.earnings],
              ["Paid Out", referrer.paid],
              ["Pending", Number(referrer.earnings) - Number(referrer.paid)],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[11px] text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-lg font-bold">
                  {typeof value === "number"
                    ? `₦${value.toLocaleString()}`
                    : "—"}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <section className="rounded-lg border border-border bg-card p-5">
        <div className="flex justify-between">
          <div>
            <h2 className="text-sm font-bold">Referral History</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              All referrals generated by {referrer.displayName}.
            </p>
          </div>
          <div className="text-right">
            <span className="rounded border border-border bg-muted/20 px-3 py-1 text-[10px] font-semibold">
              Referral Performance
            </span>
            <p className="mt-2 text-[10px] text-success">
              {referrer.qualified} of {referrer.totalReferred} referrals
              qualified
            </p>
          </div>
        </div>
        <div className="my-4 flex gap-3">
          <ReferrersSelect
            label="History status"
            value={status}
            options={[
              { value: "All", label: "All Statuses" },
              { value: "PENDING", label: "Pending" },
              { value: "QUALIFIED", label: "Qualified" },
              { value: "PAID", label: "Paid" },
              { value: "EXPIRED", label: "Expired" },
              { value: "CANCELLED", label: "Cancelled" },
            ]}
            onChange={(next) => setStatus(next)}
          />
          <ReferralDateFilters
            label="Referral date range"
            {...dates}
            onChange={(name, value) =>
              setDates((previous) => ({ ...previous, [name]: value }))
            }
          />
        </div>
        <Table className="text-xs">
          <TableHeader className="bg-muted/20">
            <TableRow>
              {[
                "Referred Person",
                "Referral Date",
                "Referral Status",
                "Qualifying Status",
                "Earning",
                "Action",
              ].map((label) => (
                <TableHead
                  key={label}
                  className="h-9 text-[10px] font-semibold uppercase text-muted-foreground"
                >
                  {label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.slice((page - 1) * 5, page * 5).map((row) => (
              <TableRow key={row.profileId} className="h-11">
                <TableCell>{row.displayName}</TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(row.referredAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </TableCell>
                <TableCell>
                  <ReferrerStatusBadge status={row.referralStatus} />
                </TableCell>
                <TableCell>
                  <ReferrerStatusBadge status={row.qualifyingStatus} />
                </TableCell>
                <TableCell
                  className={
                    earning ? "font-semibold text-success" : "font-semibold"
                  }
                >
                  ₦{earning}
                </TableCell>
                <TableCell>
                  <Button
                    variant="link"
                    size="xs"
                    onClick={() => setSelected(row)}
                    aria-label={`View referral for ${row.displayName}`}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-14 text-center text-muted-foreground"
                >
                  No referral history matches these filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <ReferrersPagination
          page={page}
          size={5}
          count={filtered.length}
          noun="referrals"
          onChange={(next) => setPageState({ page: next, key })}
        />
      </section>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selected?.displayName}</DialogTitle>
            <DialogDescription>
              Referral from {referrer.displayName}
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <dl className="space-y-3 text-xs">
              {[
                ["Referral date", selected.referredAt],
                ["Referral status", selected.referralStatus],
                ["Qualifying status", selected.qualifyingStatus],
                ["Earning", `₦${earning}`],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between border-b border-border pb-2"
                >
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
