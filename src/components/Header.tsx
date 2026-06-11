import Link from "next/link";
import { navigation } from "@/data/navigation";

export default function Header() {
  console.log("navigation =", navigation);
  return (
    <header className="border-b">
      <div className="container-custom flex items-center justify-between py-4">

        <Link
          href="/"
          className="font-bold text-xl"
        >
          Smart Loan Calculator Hub
        </Link>

        <nav className="flex gap-6">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
            >
              {item.title}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  );
}