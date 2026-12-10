import Image from "next/image"

type GatewayItem = {
  name: string
  src?: string
  badgeText?: string
  badgeColor?: string
}

const payStationItems: GatewayItem[] = [
  { name: "Visa", src: "/images/visa.png" },
  { name: "Mastercard", src: "/images/mastercard-modern-design- 1.png" },
  { name: "American Express", src: "/images/american-express-1 1.png" },
  { name: "UnionPay", src: "/images/unionpay 1.png" },
  { name: "bKash", src: "/images/bkash 1.png" },
  { name: "Nagad", src: "/images/nagad-1 1.png" },
  { name: "Rocket", badgeText: "Rocket", badgeColor: "text-purple-400" },
  { name: "Upay", src: "/images/upay.png" },
  { name: "OK Wallet", badgeText: "OK", badgeColor: "text-yellow-400" },
  { name: "Tap", badgeText: "tap", badgeColor: "text-emerald-400" },
  { name: "Islamic Wallet", badgeText: "iWallet", badgeColor: "text-emerald-300" },
  { name: "CellFin", badgeText: "CellFin", badgeColor: "text-sky-400" },
  { name: "MTB", badgeText: "MTB", badgeColor: "text-red-400" },
  { name: "CityTouch", badgeText: "CityTouch", badgeColor: "text-red-500" },
  { name: "Dmoney", badgeText: "Dmoney", badgeColor: "text-amber-400" },
  { name: "MCash", badgeText: "MCash", badgeColor: "text-emerald-400" },
]

const epsItems: GatewayItem[] = [
  { name: "Visa", src: "/images/visa.png" },
  { name: "Mastercard", src: "/images/mastercard-modern-design- 1.png" },
  { name: "American Express", src: "/images/american-express-1 1.png" },
  { name: "DBL Nexus", src: "/images/nexus.png" },
  { name: "UnionPay", src: "/images/unionpay 1.png" },
  { name: "Rocket", badgeText: "Rocket", badgeColor: "text-purple-400" },
  { name: "OK Wallet", badgeText: "OK", badgeColor: "text-yellow-400" },
  { name: "bKash", src: "/images/bkash 1.png" },
  { name: "Tap", badgeText: "tap", badgeColor: "text-emerald-400" },
  { name: "MeghnaPay", badgeText: "meghna", badgeColor: "text-sky-400" },
  { name: "Nagad", src: "/images/nagad-1 1.png" },
  { name: "MCash", badgeText: "MCash", badgeColor: "text-emerald-400" },
  { name: "Upay", src: "/images/upay.png" },
  { name: "CellFin", badgeText: "CellFin", badgeColor: "text-sky-400" },
]

function GatewayCard({ item }: { item: GatewayItem }) {
  return (
    <div className="flex h-12 items-center justify-center rounded-lg border border-zinc-200 bg-white px-3 shadow-xs dark:border-[#7c4322]/40 dark:bg-gradient-to-b dark:from-[#17120e] dark:to-[#24160e]">
      {item.src ? (
        <Image
          src={item.src}
          alt={item.name}
          width={56}
          height={28}
          className="max-h-7 w-auto object-contain"
        />
      ) : (
        <span className={`text-xs font-bold tracking-tight ${item.badgeColor}`}>
          {item.badgeText}
        </span>
      )}
    </div>
  )
}

export function PaymentGatewaysSection() {
  return (
    <section className="bg-zinc-50 py-12 sm:py-16 dark:bg-[#040404]">
      <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Verified by Pay Station */}
        <div className="relative rounded-2xl border border-orange-500/35 bg-white p-5 pt-7 sm:p-7 dark:border-[#8c4b27]/70 dark:bg-[#0c0a09]">
          <div className="absolute -top-4 left-6 flex items-center gap-2 bg-zinc-50 px-3 text-sm font-semibold text-zinc-900 dark:bg-[#040404] dark:text-white">
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
              Verified by
            </span>
            <span className="rounded bg-indigo-600 px-1.5 py-0.5 text-xs font-bold text-white">
              Pay
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {payStationItems.map((item) => (
              <GatewayCard key={item.name} item={item} />
            ))}
          </div>
        </div>

        {/* Pay With EPS */}
        <div className="relative rounded-2xl border border-orange-500/35 bg-white p-5 pt-7 sm:p-7 dark:border-[#8c4b27]/70 dark:bg-[#0c0a09]">
          <div className="absolute -top-4 left-6 flex items-center gap-2 bg-zinc-50 px-3 text-sm font-semibold text-zinc-900 dark:bg-[#040404] dark:text-white">
            <span className="text-emerald-600 dark:text-emerald-400">
              Pay With
            </span>
            <span className="font-extrabold tracking-wide text-red-500">
              EPS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {epsItems.map((item) => (
              <GatewayCard key={item.name} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
