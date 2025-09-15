import 'resources/user/user.handlers';

import { FC, Fragment, ReactElement, useEffect } from 'react';
import { useRouter } from 'next/router';

import { accountApi } from 'resources/account';

import { analyticsService } from 'services';

import { LayoutType, RoutePath, routesConfiguration, ScopeType } from 'routes';
import config from 'config';

import MainLayout from './MainLayout';
import PrivateScope from './PrivateScope';
import UnauthorizedLayout from './UnauthorizedLayout';

const layoutToComponent = {
  [LayoutType.MAIN]: MainLayout,
  [LayoutType.UNAUTHORIZED]: UnauthorizedLayout,
};

const scopeToComponent = {
  [ScopeType.PUBLIC]: Fragment,
  [ScopeType.PRIVATE]: PrivateScope,
};

interface PageConfigProps {
  children: ReactElement;
}

const PageConfig: FC<PageConfigProps> = ({ children }) => {
  const { route, push: _push } = useRouter();

  // Temporarily disable authentication checks to allow sign-in to work
  const _account = null;
  const isAccountLoading = false;

  // const { data: account, isLoading: isAccountLoading, dataUpdatedAt } = accountApi.useGet();

  // useEffect(() => {
  //   if (!dataUpdatedAt || !config.MIXPANEL_API_KEY) return;

  //   analyticsService.init();
  //   analyticsService.setUser(account);
  // }, [dataUpdatedAt]);

  if (isAccountLoading) return <div>Loading...</div>;

  const { scope, layout } = routesConfiguration[route as RoutePath] || {};
  const Scope = scope ? scopeToComponent[scope] : Fragment;
  const Layout = layout ? layoutToComponent[layout] : Fragment;

  // Temporarily disable redirects to allow sign-in flow
  // if (scope === ScopeType.PRIVATE && !account) {
  //   push(RoutePath.SignIn);
  //   return null;
  // }

  // if (scope === ScopeType.PUBLIC && account) {
  //   push(RoutePath.Home);
  //   return null;
  // }

  return (
    <Scope>
      <Layout>{children}</Layout>
    </Scope>
  );
};

export default PageConfig;
