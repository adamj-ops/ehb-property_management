import { FC } from 'react';
import { 
  Grid, 
  Card, 
  Text, 
  Group, 
  Badge, 
  Button, 
  Stack, 
  Progress,
  ThemeIcon,
  ActionIcon,
  Tooltip
} from '@mantine/core';
import { 
  IconClipboardList, 
  IconBuilding, 
  IconUsers, 
  IconCurrencyDollar,
  IconTrendingUp,
  IconTrendingDown,
  IconPlus,
  IconEye
} from '@tabler/icons-react';

interface DashboardMetric {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  icon: React.ComponentType<{ size?: number; stroke?: number }>;
  color: string;
}

interface WorkOrder {
  id: string;
  title: string;
  status: 'open' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  property: string;
  createdAt: string;
}

const mockMetrics: DashboardMetric[] = [
  {
    title: 'Active Work Orders',
    value: 12,
    change: { value: 2, type: 'increase' },
    icon: IconClipboardList,
    color: 'blue',
  },
  {
    title: 'Properties',
    value: 8,
    change: { value: 1, type: 'increase' },
    icon: IconBuilding,
    color: 'green',
  },
  {
    title: 'Tenants',
    value: 24,
    change: { value: 3, type: 'increase' },
    icon: IconUsers,
    color: 'purple',
  },
  {
    title: 'Monthly Revenue',
    value: '$12,450',
    change: { value: 5.2, type: 'increase' },
    icon: IconCurrencyDollar,
    color: 'orange',
  },
];

const mockWorkOrders: WorkOrder[] = [
  {
    id: 'WO-2025-001',
    title: 'Kitchen sink leak in Unit 2A',
    status: 'in-progress',
    priority: 'high',
    property: 'Sunset Apartments',
    createdAt: '2025-01-07',
  },
  {
    id: 'WO-2025-002',
    title: 'Heating system maintenance',
    status: 'open',
    priority: 'medium',
    property: 'Downtown Plaza',
    createdAt: '2025-01-06',
  },
  {
    id: 'WO-2025-003',
    title: 'Elevator inspection',
    status: 'completed',
    priority: 'low',
    property: 'High Rise Tower',
    createdAt: '2025-01-05',
  },
];

const PropertyDashboard: FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'yellow';
      case 'in-progress': return 'blue';
      case 'completed': return 'green';
      default: return 'gray';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'red';
      case 'high': return 'orange';
      case 'medium': return 'yellow';
      case 'low': return 'green';
      default: return 'gray';
    }
  };

  return (
    <Stack gap="lg">
      {/* Page Header */}
      <Group justify="space-between">
        <Stack gap={4}>
          <Text size="xl" fw={600}>
            Property Management Dashboard
          </Text>
          <Text size="sm" c="dimmed">
            Welcome back! Here's what's happening with your properties today.
          </Text>
        </Stack>
        
        <Group>
          <Button leftSection={<IconPlus size={16} />} variant="filled">
            Create Work Order
          </Button>
        </Group>
      </Group>

      {/* Metrics Grid */}
      <Grid>
        {mockMetrics.map((metric, index) => (
          <Grid.Col key={index} span={{ base: 12, sm: 6, lg: 3 }}>
            <Card withBorder radius="md" p="lg">
              <Group justify="space-between" mb="xs">
                <ThemeIcon color={metric.color} variant="light" size="lg">
                  <metric.icon size={20} />
                </ThemeIcon>
                
                {metric.change && (
                  <Group gap={4}>
                    {metric.change.type === 'increase' ? (
                      <IconTrendingUp size={16} color="green" />
                    ) : (
                      <IconTrendingDown size={16} color="red" />
                    )}
                    <Text 
                      size="xs" 
                      c={metric.change.type === 'increase' ? 'green' : 'red'}
                      fw={500}
                    >
                      {metric.change.value}%
                    </Text>
                  </Group>
                )}
              </Group>
              
              <Text size="xs" tt="uppercase" fw={700} c="dimmed">
                {metric.title}
              </Text>
              <Text size="lg" fw={700}>
                {metric.value}
              </Text>
            </Card>
          </Grid.Col>
        ))}
      </Grid>

      {/* Recent Work Orders */}
      <Card withBorder radius="md" p="lg">
        <Group justify="space-between" mb="md">
          <Text size="lg" fw={600}>
            Recent Work Orders
          </Text>
          <Button variant="subtle" size="sm">
            View All
          </Button>
        </Group>

        <Stack gap="sm">
          {mockWorkOrders.map((workOrder) => (
            <Card key={workOrder.id} withBorder radius="md" p="md">
              <Group justify="space-between">
                <Stack gap={4} style={{ flex: 1 }}>
                  <Group gap="sm">
                    <Text size="sm" fw={600}>
                      {workOrder.id}
                    </Text>
                    <Badge 
                      size="sm" 
                      color={getStatusColor(workOrder.status)}
                      variant="light"
                    >
                      {workOrder.status.replace('-', ' ')}
                    </Badge>
                    <Badge 
                      size="sm" 
                      color={getPriorityColor(workOrder.priority)}
                      variant="light"
                    >
                      {workOrder.priority}
                    </Badge>
                  </Group>
                  
                  <Text size="sm" fw={500}>
                    {workOrder.title}
                  </Text>
                  
                  <Text size="xs" c="dimmed">
                    {workOrder.property} • {workOrder.createdAt}
                  </Text>
                </Stack>

                <Group gap="xs">
                  <Tooltip label="View Details">
                    <ActionIcon variant="subtle" size="sm">
                      <IconEye size={16} />
                    </ActionIcon>
                  </Tooltip>
                </Group>
              </Group>
            </Card>
          ))}
        </Stack>
      </Card>

      {/* Quick Stats */}
      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card withBorder radius="md" p="lg">
            <Text size="lg" fw={600} mb="md">
              Occupancy Rate
            </Text>
            <Progress 
              value={85} 
              size="lg" 
              radius="md" 
              color="green"
              mb="sm"
            />
            <Text size="sm" c="dimmed">
              85% of units are currently occupied
            </Text>
          </Card>
        </Grid.Col>
        
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card withBorder radius="md" p="lg">
            <Text size="lg" fw={600} mb="md">
              Maintenance Efficiency
            </Text>
            <Progress 
              value={72} 
              size="lg" 
              radius="md" 
              color="blue"
              mb="sm"
            />
            <Text size="sm" c="dimmed">
              72% of work orders completed on time
            </Text>
          </Card>
        </Grid.Col>
      </Grid>
    </Stack>
  );
};

export default PropertyDashboard;
