import { Icon } from "@/app/components/brand-icon";
import { MANAGER_APP_STORE_URL, MANAGER_PLAY_STORE_URL } from "@/app/lib/site";

export function StoreButtons() {
  return (
    <>
      <a
        className="store"
        href={MANAGER_PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get YoungMenu Manager on Google Play"
      >
        <Icon name="google" size={22} />
        <span>
          <small>Get it on</small>
          Google Play
        </span>
      </a>
      <a
        className="store"
        href={MANAGER_APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download YoungMenu Manager on the App Store"
      >
        <Icon name="apple" size={24} />
        <span>
          <small>Download on the</small>
          App Store
        </span>
      </a>
    </>
  );
}
