import { useTranslation } from "react-i18next";
import { localeHref } from "../../utils/localeHref";

// چون ممکنه دامنه فرق کنه، <a> استفاده می‌کنیم (SPA navigate لازم نیست)
export default function LocaleLink({ to, children, ...rest }) {
  const { i18n } = useTranslation();
  const href = localeHref(i18n, to);
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
