import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/lib/i18n";
import { useEffect, useState } from "react";

const words = ["Logística", "Transporte", "Porto", "Economia"];

const NewsTypewriter = () => {
  const language = useLanguage();
  const [text, setText] = useState(words[0]);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const localizedWords = words.map(word => t(word));
    setText(localizedWords[0]);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let wordIndex = 0;
    let length = localizedWords[0].length;
    let deleting = true;
    const tick = () => {
      const word = localizedWords[wordIndex];
      length += deleting ? -1 : 1;
      setText(word.slice(0, length));
      let delay = deleting ? 65 : 115;
      if (!deleting && length === word.length) { deleting = true; delay = 2000; }
      else if (deleting && length === 0) { deleting = false; wordIndex = (wordIndex + 1) % localizedWords.length; delay = 250; }
      timer = setTimeout(tick, delay);
    };
    const apply = () => {
      if (timer) clearTimeout(timer);
      setReduced(preference.matches);
      if (!preference.matches) timer = setTimeout(tick, 2000);
    };
    apply();
    preference.addEventListener("change", apply);
    return () => { if (timer) clearTimeout(timer); preference.removeEventListener("change", apply); };
  }, [language]);
  return <><span className="sr-only">{t("Logística, Transporte, Porto e Economia")}</span><span aria-hidden="true" className="block min-h-[1.2em] text-accent">{t(reduced ? "Logística" : text)}<span className="ml-1 inline-block h-[0.85em] w-0.5 translate-y-0.5 bg-accent motion-safe:animate-pulse"> </span></span></>;
};
export default NewsTypewriter;