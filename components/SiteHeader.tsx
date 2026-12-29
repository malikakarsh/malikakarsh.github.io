import HeaderNavigation from "./HeaderNavigation";
import SiteLink from "./SiteLink";
import { siteChrome, homeContent, homeSections } from "@/data/homepage";
const enabledIds = new Set(
  homeSections
    .filter((section) => section.enabled)
    .map((section) => `#${homeContent[section.type].id}`),
);
const navigation = siteChrome.navigation.filter((item) =>
  enabledIds.has(item.href),
);

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <SiteLink
          className="wordmark"
          href="#home"
        >
          <span className="wordmark-monogram" aria-hidden="true">
            am<span>.</span>
          </span>
          Akarsh Malik
        </SiteLink>
        <HeaderNavigation
          navigation={navigation}
          socialLinks={siteChrome.socialLinks}
        />
      </div>
    </header>
  );
}
