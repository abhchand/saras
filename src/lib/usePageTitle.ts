import { useEffect } from 'react';

const SITE_NAME = 'Saras';

/**
 * Names the browser tab "Saras | (page name)", or just "Saras" without a name.
 * Every page calls this, or its tab would keep the name of the page before it.
 */
export function usePageTitle(pageName?: string) {
  useEffect(() => {
    document.title = pageName ? `${SITE_NAME} | ${pageName}` : SITE_NAME;
  }, [pageName]);
}
