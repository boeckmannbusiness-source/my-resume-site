import { useEffect, type ComponentProps } from 'react';
import { Keystatic } from '@keystatic/core/ui';
import config from '../../keystatic.config';

// Keystatic's UI types use a widened Config type; our concrete config is compatible at runtime.
const keystaticConfig = config as unknown as ComponentProps<typeof Keystatic>['config'];

const KeystaticAdmin = () => {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);

    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return <Keystatic config={keystaticConfig} />;
};

export default KeystaticAdmin;
