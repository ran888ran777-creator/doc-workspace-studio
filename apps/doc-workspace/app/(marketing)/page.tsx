import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getCurrentMessages } from "@/lib/i18n-server";

export default async function MarketingPage() {
  const user = await getCurrentUser();
  const { t } = await getCurrentMessages();

  return (
    <main>
      <section className="hero">
        <div>
          <p className="eyebrow">{t.marketing.eyebrow}</p>
          <h1>{t.appName}</h1>
          <p>{t.appTagline}</p>
          <div className="cta-row">
            {user ? (
              <>
                <Link className="primary-button" href="/documents/new">
                  {t.nav.newDocument}
                </Link>
                <Link className="ghost-button" href="/dashboard">
                  {t.nav.dashboard}
                </Link>
              </>
            ) : (
              <>
                <Link className="primary-button" href="/auth/register">
                  {t.nav.register}
                </Link>
                <Link className="ghost-button" href="/auth/login">
                  {t.nav.signIn}
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="hero-side">
          <div className="panel">
            <p className="eyebrow">{t.marketing.coreLoop}</p>
            <h2>{t.marketing.coreLoopTitle}</h2>
            <p>{t.marketing.coreLoopBody}</p>
          </div>
          <div className="panel">
            <p className="eyebrow">{t.marketing.mvp}</p>
            <p>{t.marketing.mvpBody}</p>
          </div>
        </div>
      </section>

      <section className="section-grid">
        <article>
          <h2>{t.marketing.parsingTitle}</h2>
          <p>{t.marketing.parsingBody}</p>
        </article>
        <article>
          <h2>{t.marketing.aiTitle}</h2>
          <p>{t.marketing.aiBody}</p>
        </article>
        <article>
          <h2>{t.marketing.opsTitle}</h2>
          <p>{t.marketing.opsBody}</p>
        </article>
      </section>
    </main>
  );
}
