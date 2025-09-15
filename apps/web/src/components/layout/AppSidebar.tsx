import { FC } from 'react';
import { NavLink, Stack, Text, Group, Badge, ActionIcon, Tooltip } from '@mantine/core';
import { useRouter } from 'next/router';
import { 
  IconHome, 
  IconClipboardList, 
  IconBuilding, 
  IconUsers, 
  IconChartBar,
  IconSettings,
  IconPlus,
  IconFilter
} from '@tabler/icons-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; stroke?: number }>;
  badge?: string;
  children?: NavItem[];
}

const navigationItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/',
    icon: IconHome,
  },
  {
    label: 'Work Orders',
    href: '/work-orders',
    icon: IconClipboardList,
    badge: '12',
    children: [
      { label: 'All Work Orders', href: '/work-orders', icon: IconClipboardList },
      { label: 'My Work Orders', href: '/work-orders/my', icon: IconClipboardList },
      { label: 'Create Work Order', href: '/work-orders/create', icon: IconPlus },
    ],
  },
  {
    label: 'Properties',
    href: '/properties',
    icon: IconBuilding,
    children: [
      { label: 'All Properties', href: '/properties', icon: IconBuilding },
      { label: 'Units', href: '/properties/units', icon: IconBuilding },
      { label: 'Add Property', href: '/properties/create', icon: IconPlus },
    ],
  },
  {
    label: 'Tenants',
    href: '/tenants',
    icon: IconUsers,
    children: [
      { label: 'All Tenants', href: '/tenants', icon: IconUsers },
      { label: 'Leases', href: '/tenants/leases', icon: IconUsers },
      { label: 'Add Tenant', href: '/tenants/create', icon: IconPlus },
    ],
  },
  {
    label: 'Analytics',
    href: '/analytics',
    icon: IconChartBar,
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: IconSettings,
  },
];

interface AppSidebarProps {
  opened: boolean;
}

const AppSidebar: FC<AppSidebarProps> = ({ opened }) => {
  const router = useRouter();

  const renderNavItem = (item: NavItem, level: number = 0) => {
    const isActive = router.pathname === item.href || 
      (item.children && item.children.some(child => router.pathname === child.href));

    return (
      <Stack key={item.href} gap={4}>
        <NavLink
          label={item.label}
          href={item.href}
          leftSection={<item.icon size={16} />}
          rightSection={
            item.badge ? (
              <Badge size="sm" variant="filled" color="blue">
                {item.badge}
              </Badge>
            ) : null
          }
          active={isActive}
          variant="subtle"
          style={{
            paddingLeft: level * 20 + 8,
            borderRadius: '6px',
            fontSize: '14px',
          }}
          onClick={(e) => {
            e.preventDefault();
            router.push(item.href);
          }}
        />
        
        {item.children && opened && (
          <Stack gap={2} ml={20}>
            {item.children.map(child => renderNavItem(child, level + 1))}
          </Stack>
        )}
      </Stack>
    );
  };

  return (
    <Stack gap="xs" p="md">
      {/* Quick Actions */}
      <Group justify="space-between" mb="md">
        <Text size="xs" tt="uppercase" fw={700} c="dimmed">
          Quick Actions
        </Text>
        <Tooltip label="Create Work Order">
          <ActionIcon variant="subtle" size="sm" color="blue">
            <IconPlus size={14} />
          </ActionIcon>
        </Tooltip>
      </Group>

      {/* Navigation Items */}
      <Stack gap="xs">
        {navigationItems.map(item => renderNavItem(item))}
      </Stack>

      {/* Filters Section */}
      <Stack gap="xs" mt="lg">
        <Group justify="space-between">
          <Text size="xs" tt="uppercase" fw={700} c="dimmed">
            Filters
          </Text>
          <Tooltip label="Manage Filters">
            <ActionIcon variant="subtle" size="sm" color="gray">
              <IconFilter size={14} />
            </ActionIcon>
          </Tooltip>
        </Group>
        
        <Text size="sm" c="dimmed">
          Filter options coming soon...
        </Text>
      </Stack>
    </Stack>
  );
};

export default AppSidebar;
