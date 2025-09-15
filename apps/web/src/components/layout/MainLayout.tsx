import { FC, ReactNode } from 'react';
import { AppShell, Group, Text, Button, Avatar, Menu, ActionIcon, Burger } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconUser, IconSettings, IconLogout, IconBell, IconSearch } from '@tabler/icons-react';
import { useRouter } from 'next/router';

import { accountApi } from 'resources/account';
import { RoutePath } from 'routes';
import AppSidebar from './AppSidebar';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  const [opened, { toggle }] = useDisclosure();
  const router = useRouter();
  const { data: user } = accountApi.useGet();
  const { mutate: signOut } = accountApi.useSignOut();

  const handleSignOut = () => {
    signOut(undefined, {
      onSuccess: () => {
        router.push(RoutePath.SignIn);
      },
    });
  };

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 280, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      {/* Header */}
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Text fw={600} size="lg">
              PropertyFlow
            </Text>
          </Group>

          <Group>
            {/* Search */}
            <ActionIcon variant="subtle" color="gray">
              <IconSearch size={16} />
            </ActionIcon>

            {/* Notifications */}
            <ActionIcon variant="subtle" color="gray">
              <IconBell size={16} />
            </ActionIcon>

            {/* User Menu */}
            <Menu shadow="md" width={200}>
              <Menu.Target>
                <Button variant="subtle" p={0} h="auto">
                  <Group gap="sm">
                    <Avatar size="sm" radius="sm" color="blue">
                      {user?.firstName?.[0]?.toUpperCase()}
                    </Avatar>
                    <Text size="sm" fw={500}>
                      {user?.firstName} {user?.lastName}
                    </Text>
                  </Group>
                </Button>
              </Menu.Target>

              <Menu.Dropdown>
                <Menu.Item leftSection={<IconUser size={14} />}>
                  Profile
                </Menu.Item>
                <Menu.Item leftSection={<IconSettings size={14} />}>
                  Settings
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item 
                  leftSection={<IconLogout size={14} />}
                  onClick={handleSignOut}
                  color="red"
                >
                  Sign out
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>

      {/* Sidebar */}
      <AppShell.Navbar>
        <AppSidebar opened={opened} />
      </AppShell.Navbar>

      {/* Main Content */}
      <AppShell.Main>
        {children}
      </AppShell.Main>
    </AppShell>
  );
};

export default MainLayout;
