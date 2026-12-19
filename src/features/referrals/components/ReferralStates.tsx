import { AlertCircle, ChevronDown, Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReferralOverviewLoading() {
  return (
    <div
      role="status"
      aria-label="Loading referral overview"
      className="min-w-[1024px] animate-pulse"
    >
      {/* Top navigation */}
      <header className="flex h-[72px] items-center justify-between border-b border-border bg-card px-8">
        <div className="h-9 w-[440px] rounded-md bg-muted" />

        <div className="flex items-center gap-5">
          <div className="h-6 w-20 rounded-full bg-muted" />
          <div className="size-8 rounded-full bg-muted" />

          <div className="ml-6 flex items-center gap-3">
            <div className="size-8 rounded-full bg-muted" />
            <div className="space-y-2">
              <div className="h-3 w-24 rounded bg-muted" />
              <div className="h-2.5 w-16 rounded bg-muted" />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] space-y-5 px-8 pb-8 pt-6">
        {/* Page heading */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-8 w-56 rounded bg-muted" />
            <div className="h-3 w-[420px] rounded bg-muted" />
          </div>
          <div className="h-9 w-32 rounded-md bg-muted" />
        </div>

        {/* Tabs */}
        <div className="flex gap-5 border-b border-border pb-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-5 w-28 rounded bg-muted" />
          ))}
        </div>

        {/* Program status */}
        <div className="flex items-center gap-4 rounded-md border border-border bg-card px-4 py-4">
          <div className="h-5 w-40 rounded-full bg-muted" />
          <div className="h-5 w-48 rounded bg-muted" />
          <div className="h-3 flex-1 rounded bg-muted" />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }, (_, i) => (
            <article
              key={i}
              className="space-y-3 rounded-lg border border-border bg-card p-4"
            >
              <div className="h-3 w-28 rounded bg-muted" />
              <div className="h-8 w-20 rounded bg-muted" />
              <div className="h-3 w-32 rounded bg-muted" />
            </article>
          ))}
        </div>

        {/* Referral journey */}
        <section className="space-y-4 rounded-lg border border-border bg-card p-5">
          <div className="h-5 w-36 rounded bg-muted" />
          <div className="grid grid-cols-4 gap-5">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-3 w-24 rounded bg-muted" />
                <div className="h-6 w-16 rounded bg-muted" />
                <div className="h-2 w-full rounded-full bg-muted" />
              </div>
            ))}
          </div>
        </section>

        {/* Performance chart and rules */}
        <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] gap-5">
          <section className="space-y-5 rounded-lg border border-border bg-card p-5">
            <div className="h-5 w-44 rounded bg-muted" />

            <div className="flex h-48 items-end justify-around gap-3 border-b border-border">
              {[35, 50, 42, 65, 48, 72, 58, 85, 70, 95, 78, 88].map(
                (height, i) => (
                  <div
                    key={i}
                    style={{ height: `${height}%` }}
                    className="w-full max-w-10 rounded-t-md bg-muted"
                  />
                ),
              )}
            </div>
          </section>

          <section className="space-y-5 rounded-lg border border-border bg-card p-5">
            <div className="h-5 w-32 rounded bg-muted" />
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="size-9 shrink-0 rounded-md bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-28 rounded bg-muted" />
                  <div className="h-3 w-40 rounded bg-muted" />
                </div>
              </div>
            ))}
          </section>
        </div>

        {/* Attention panel */}
        <section className="space-y-3 rounded-lg border border-border bg-card p-5">
          <div className="h-5 w-40 rounded bg-muted" />
          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="h-14 rounded-md bg-muted" />
            ))}
          </div>
        </section>

        {/* Referrers and recent referrals tables */}
        {Array.from({ length: 2 }, (_, i) => (
          <section
            key={i}
            className="space-y-4 rounded-lg border border-border bg-card p-5"
          >
            <div className="flex justify-between">
              <div className="h-5 w-40 rounded bg-muted" />
              <div className="h-4 w-16 rounded bg-muted" />
            </div>

            <div className="grid grid-cols-6 gap-4 rounded-md bg-muted/30 p-3">
              {Array.from({ length: 6 }, (_, j) => (
                <div key={j} className="h-3 w-16 rounded bg-muted" />
              ))}
            </div>

            {Array.from({ length: 4 }, (_, j) => (
              <div
                key={j}
                className="grid grid-cols-6 items-center gap-4 border-t border-border py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="size-8 shrink-0 rounded-full bg-muted" />
                  <div className="h-3 w-24 rounded bg-muted" />
                </div>

                {Array.from({ length: 5 }, (_, k) => (
                  <div key={k} className="h-4 w-20 rounded bg-muted" />
                ))}
              </div>
            ))}
          </section>
        ))}
      </main>
    </div>
  );
}

export function ReferralActivityLoading() {
  return (
    <div
      role="status"
      aria-label="Loading referral activity"
      className="mx-auto min-w-[1024px] max-w-[1600px] space-y-5 px-6 py-6"
    >
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-7 w-48 animate-pulse rounded bg-muted" />
          <div className="h-3 w-80 animate-pulse rounded bg-muted" />
        </div>
        <div className="h-9 w-48 animate-pulse rounded-md bg-muted" />
      </div>

      <div className="h-10 w-72 animate-pulse rounded-md bg-muted" />

      <div className="grid w-[86%] grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="space-y-3 rounded-lg border border-border bg-card p-4"
          >
            <div className="h-3 w-28 animate-pulse rounded bg-muted" />
            <div className="h-8 w-20 animate-pulse rounded bg-muted" />
            <div className="h-3 w-24 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="space-y-2 p-5">
          <div className="h-5 w-32 animate-pulse rounded bg-muted" />
          <div className="h-3 w-64 animate-pulse rounded bg-muted" />
        </div>

        <div className="flex gap-3 px-5 pb-4">
          <div className="h-9 w-56 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-28 animate-pulse rounded-md bg-muted" />
        </div>

        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="grid grid-cols-6 gap-6 border-t border-border px-5 py-4"
          >
            {Array.from({ length: 6 }, (_, j) => (
              <div key={j} className="h-4 animate-pulse rounded bg-muted" />
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}

export function ReferralActivityError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex min-h-[360px] flex-col items-center justify-center gap-3 rounded-lg border border-border bg-card p-6 text-center"
    >
      <div className="rounded-full bg-destructive/10 p-3 text-destructive">
        <AlertCircle className="size-6" />
      </div>

      <h2 className="text-lg font-semibold">
        Unable to load referral activity
      </h2>

      <p className="text-sm text-muted-foreground">
        Something went wrong. Please try again.
      </p>

      <Button variant="outline" onClick={onRetry}>
        <RefreshCw className="mr-2 size-4" />
        Try again
      </Button>
    </div>
  );
}

export function ReferrersDirectoryLoading() {
  return (
    <div
      role="status"
      aria-label="Loading referrers directory"
      className="mx-auto min-w-[1024px] max-w-[1600px] space-y-5 px-6 py-6"
    >
      <header className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-3 w-32 animate-pulse rounded bg-muted" />
          <div className="h-8 w-40 animate-pulse rounded bg-muted" />
          <div className="h-3 w-96 animate-pulse rounded bg-muted" />
        </div>

        <div className="flex gap-2">
          <div className="h-9 w-52 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-border pb-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-5 w-28 animate-pulse rounded bg-muted" />
        ))}
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="space-y-3 rounded-lg border border-border bg-card p-4"
          >
            <div className="h-3 w-28 animate-pulse rounded bg-muted" />
            <div className="h-8 w-20 animate-pulse rounded bg-muted" />
            <div className="h-3 w-24 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>

      {/* Directory table */}
      <section className="space-y-4 rounded-lg border border-border bg-card p-5">
        <div className="space-y-2">
          <div className="h-4 w-28 animate-pulse rounded bg-muted" />
          <div className="h-3 w-64 animate-pulse rounded bg-muted" />
        </div>

        <div className="flex gap-3">
          <div className="h-9 flex-1 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-36 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-40 animate-pulse rounded-md bg-muted" />
        </div>

        <div className="overflow-hidden rounded-md border border-border">
          <div className="grid grid-cols-8 gap-4 bg-muted/30 p-3">
            {Array.from({ length: 8 }, (_, i) => (
              <div
                key={i}
                className="h-3 w-16 animate-pulse rounded bg-muted"
              />
            ))}
          </div>

          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className="grid min-h-[60px] grid-cols-8 items-center gap-4 border-t border-border px-3 py-2"
            >
              <div className="flex items-center gap-3">
                <div className="size-8 shrink-0 animate-pulse rounded-full bg-muted" />
                <div className="space-y-1.5">
                  <div className="h-3 w-20 animate-pulse rounded bg-muted" />
                  <div className="h-2.5 w-24 animate-pulse rounded bg-muted" />
                </div>
              </div>

              {Array.from({ length: 7 }, (_, j) => (
                <div
                  key={j}
                  className="h-4 w-14 animate-pulse rounded bg-muted"
                />
              ))}
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2">
          <div className="h-8 w-20 animate-pulse rounded-md bg-muted" />
          <div className="h-8 w-20 animate-pulse rounded-md bg-muted" />
        </div>
      </section>
    </div>
  );
}

export function ReferrersDirectoryError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex min-h-[360px] flex-col items-center justify-center gap-3 rounded-lg border border-border bg-card p-6 text-center"
    >
      <div className="rounded-full bg-destructive/10 p-3 text-destructive">
        <AlertCircle className="size-6" />
      </div>

      <h2 className="text-lg font-semibold">Unable to load referrers</h2>

      <p className="text-sm text-muted-foreground">
        Something went wrong while loading the directory. Please try again.
      </p>

      <Button variant="outline" onClick={onRetry}>
        <RefreshCw className="mr-2 size-4" />
        Try again
      </Button>
    </div>
  );
}
export function ReferralEarningsLoading() {
  return (
    <div
      role="status"
      aria-label="Loading referral earnings"
      className="mx-auto min-w-[1024px] max-w-[1600px] space-y-5 px-6 py-6"
    >
      <header className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="h-3 w-96 animate-pulse rounded bg-muted" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-44 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
          <div className="size-9 animate-pulse rounded-md bg-muted" />
        </div>
      </header>

      <div className="flex gap-4 border-b border-border pb-3">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-5 w-28 animate-pulse rounded bg-muted" />
        ))}
      </div>

      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, i) => (
          <article
            key={i}
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
          >
            <div className="h-10 w-[3px] animate-pulse rounded bg-muted" />
            <div className="space-y-2">
              <div className="h-3 w-24 animate-pulse rounded bg-muted" />
              <div className="h-7 w-28 animate-pulse rounded bg-muted" />
              <div className="h-3 w-36 animate-pulse rounded bg-muted" />
            </div>
          </article>
        ))}
      </div>

      {/* Earnings chart */}
      <section className="space-y-5 rounded-lg border border-border bg-card p-5">
        <div className="h-5 w-40 animate-pulse rounded bg-muted" />
        <div className="flex h-48 items-end justify-around gap-4 border-b border-border px-4">
          {[40, 65, 50, 80, 55, 90, 70, 45, 75, 60, 85, 65].map((height, i) => (
            <div
              key={i}
              style={{ height: `${height}%` }}
              className="w-full max-w-12 animate-pulse rounded-t-md bg-muted"
            />
          ))}
        </div>
      </section>

      {/* Earning records */}
      <section className="space-y-4 rounded-lg border border-border bg-card p-5">
        <div className="flex justify-between">
          <div className="space-y-2">
            <div className="h-4 w-32 animate-pulse rounded bg-muted" />
            <div className="h-3 w-80 animate-pulse rounded bg-muted" />
          </div>
          <div className="h-8 w-20 animate-pulse rounded-md bg-muted" />
        </div>

        <div className="flex gap-3">
          <div className="h-9 w-64 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-40 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-32 animate-pulse rounded-md bg-muted" />
        </div>

        <div className="grid grid-cols-7 gap-4 bg-muted/30 p-3">
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} className="h-3 w-16 animate-pulse rounded bg-muted" />
          ))}
        </div>

        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className="grid h-10 grid-cols-7 items-center gap-4 border-t border-border"
          >
            {Array.from({ length: 7 }, (_, j) => (
              <div
                key={j}
                className="h-4 w-20 animate-pulse rounded bg-muted"
              />
            ))}
          </div>
        ))}

        <div className="flex justify-end gap-2">
          <div className="h-8 w-20 animate-pulse rounded-md bg-muted" />
          <div className="h-8 w-20 animate-pulse rounded-md bg-muted" />
        </div>
      </section>
    </div>
  );
}

export function ReferralEarningsError({
  onRetry,
  isFetching = false,
}: {
  onRetry: () => void;
  isFetching?: boolean;
}) {
  return (
    <div
      role="alert"
      className="flex min-h-[360px] flex-col items-center justify-center gap-3 rounded-lg border border-border bg-card p-6 text-center"
    >
      <div className="rounded-full bg-destructive/10 p-3 text-destructive">
        <AlertCircle className="size-6" />
      </div>

      <h2 className="text-lg font-semibold">
        Unable to load referral earnings
      </h2>

      <p className="text-sm text-muted-foreground">
        Something went wrong while loading earnings. Please try again.
      </p>

      <Button variant="outline" onClick={onRetry} disabled={isFetching}>
        <RefreshCw
          className={`mr-2 size-4 ${isFetching ? "animate-spin" : ""}`}
        />
        {isFetching ? "Retrying..." : "Try again"}
      </Button>
    </div>
  );
}
