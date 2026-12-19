import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const normalizedPath = pathname.replace(/\/+$/, "");
  const isRefomaEn = normalizedPath === "/games/refoma-pro";
  const isRefomaDe = normalizedPath === "/de/games/refoma-pro";

  const handleClick = () => {
    if (isRefomaDe) {
      setLanguage("en");
      navigate("/games/refoma-pro");
      return;
    }
    if (isRefomaEn && language === "en") {
      setLanguage("de");
      navigate("/de/games/refoma-pro/");
      return;
    }
    setLanguage(language === "en" ? "de" : "en");
  };

  return (
    <button
      onClick={handleClick}
      className="px-3 py-1.5 text-sm font-medium border border-border rounded-full hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label={language === "en" ? "Sprache auf Deutsch umstellen" : "Switch language to English"}
    >
      {language === "en" ? "DE" : "EN"}
    </button>
  );
};

export default LanguageToggle;