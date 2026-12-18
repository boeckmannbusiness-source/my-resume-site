import { useLanguage } from "@/contexts/LanguageContext";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === "en" ? "de" : "en")}
      className="px-3 py-1.5 text-sm font-medium border border-border rounded-full hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label={language === "en" ? "Sprache auf Deutsch umstellen" : "Switch language to English"}
    >
      {language === "en" ? "DE" : "EN"}
    </button>
  );
};

export default LanguageToggle;