import Link from "next/link";
import FoundlyIcon from "./foundly-icon";

export default function FoundlyLink() {
  return (
    <Link href={"/"} className="flex items-center gap-1 w-max">
      <FoundlyIcon className="w-12 h-12" />
      <span className="text-lg font-medium">Foundly</span>
    </Link>
  );
}
