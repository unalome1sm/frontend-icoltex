export type KpiDelta = {
  value: number;
  direction: 'up' | 'down';
};

export type KpiItem = {
  id: string;
  label: string;
  value: string;
  delta: KpiDelta;
};

export type SalesDayPoint = {
  label: string;
  shortLabel: string;
  value: number;
};

export type TopFabric = {
  name: string;
  meters: number;
};

export type OrderBucket = {
  id: string;
  label: string;
  count: number;
  href: string;
};

export type StockStatus = 'agotado' | 'poco_metraje';

export type LowStockRow = {
  id: string;
  fabric: string;
  color: string;
  availableMeters: number;
  daysLeft: number | null;
  status: StockStatus;
  swatchHex: string;
};

export type RecentOrderStatus =
  | 'pago_pendiente'
  | 'por_preparar'
  | 'por_enviar'
  | 'en_camino';

export type RecentOrder = {
  id: string;
  reference: string;
  dateLabel: string;
  customer: string;
  city: string;
  meters: number;
  totalLabel: string;
  status: RecentOrderStatus;
};

export const inventoryAlert = {
  title: '3 colores agotados y 9 con poco metraje',
  detail:
    'Tesla verde limón y London agua marina se agotan en menos de 3 días. Revisa el inventario para priorizar reposición.',
};

export const kpiItems: KpiItem[] = [
  {
    id: 'sales',
    label: 'Ventas',
    value: '$48.620.000',
    delta: { value: 12, direction: 'up' },
  },
  {
    id: 'orders',
    label: 'Pedidos',
    value: '214',
    delta: { value: 8, direction: 'up' },
  },
  {
    id: 'meters',
    label: 'Metros vendidos',
    value: '3.870 m',
    delta: { value: 3, direction: 'down' },
  },
  {
    id: 'aov',
    label: 'Valor promedio por pedido',
    value: '$227.200',
    delta: { value: 4, direction: 'up' },
  },
];

/** Serie diaria (valores en pesos) alineada al mockup */
export const salesByDay: SalesDayPoint[] = [
  { label: 'Lunes 9 nov', shortLabel: 'Lun 9', value: 1_120_000 },
  { label: 'Martes 10 nov', shortLabel: 'Mar 10', value: 1_480_000 },
  { label: 'Miércoles 11 nov', shortLabel: 'Mié 11', value: 980_000 },
  { label: 'Jueves 12 nov', shortLabel: 'Jue 12', value: 1_720_000 },
  { label: 'Viernes 13 nov', shortLabel: 'Vie 13', value: 2_100_000 },
  { label: 'Sábado 14 nov', shortLabel: 'Sáb 14', value: 2_454_000 },
  { label: 'Domingo 15 nov', shortLabel: 'Dom 15', value: 1_650_000 },
  { label: 'Lunes 16 nov', shortLabel: 'Lun 16', value: 1_890_000 },
  { label: 'Martes 17 nov', shortLabel: 'Mar 17', value: 2_280_000 },
  { label: 'Miércoles 18 nov', shortLabel: 'Mié 18', value: 1_540_000 },
  { label: 'Jueves 19 nov', shortLabel: 'Jue 19', value: 2_050_000 },
  { label: 'Viernes 20 nov', shortLabel: 'Vie 20', value: 2_720_000 },
  { label: 'Sábado 21 nov', shortLabel: 'Sáb 21', value: 1_980_000 },
  { label: 'Domingo 22 nov', shortLabel: 'Dom 22', value: 1_310_000 },
];

export const topFabrics: TopFabric[] = [
  { name: 'London', meters: 620 },
  { name: 'Tesla', meters: 540 },
  { name: 'Aqua Max', meters: 410 },
  { name: 'Tesla Light', meters: 320 },
  { name: 'Mykonos', meters: 280 },
  { name: 'Tesla Dobby', meters: 210 },
];

export const orderBuckets: OrderBucket[] = [
  { id: 'preparar', label: 'Por preparar', count: 8, href: '/admin/ventas' },
  { id: 'enviar', label: 'Por enviar', count: 5, href: '/admin/ventas' },
  { id: 'pago', label: 'Pago pendiente', count: 3, href: '/admin/ventas' },
  { id: 'camino', label: 'En camino', count: 14, href: '/admin/ventas' },
];

export const lowStockRows: LowStockRow[] = [
  {
    id: '1',
    fabric: 'Tesla Light',
    color: 'Lila',
    availableMeters: 0,
    daysLeft: null,
    status: 'agotado',
    swatchHex: '#c4b5d6',
  },
  {
    id: '2',
    fabric: 'Tesla',
    color: 'Verde limón',
    availableMeters: 18,
    daysLeft: 2,
    status: 'poco_metraje',
    swatchHex: '#c8e86a',
  },
  {
    id: '3',
    fabric: 'London',
    color: 'Agua marina medio',
    availableMeters: 24,
    daysLeft: 2,
    status: 'poco_metraje',
    swatchHex: '#5b9ea6',
  },
  {
    id: '4',
    fabric: 'Mykonos',
    color: 'Azul claro',
    availableMeters: 42,
    daysLeft: 5,
    status: 'poco_metraje',
    swatchHex: '#7eb6d9',
  },
  {
    id: '5',
    fabric: 'Aqua Max',
    color: 'Blanco',
    availableMeters: 55,
    daysLeft: 6,
    status: 'poco_metraje',
    swatchHex: '#f3f4f6',
  },
];

export const recentOrders: RecentOrder[] = [
  {
    id: '1',
    reference: 'IC-10491',
    dateLabel: 'Hoy, 10:24',
    customer: 'María Gómez',
    city: 'Bogotá',
    meters: 45,
    totalLabel: '$1.284.000',
    status: 'pago_pendiente',
  },
  {
    id: '2',
    reference: 'IC-10490',
    dateLabel: 'Hoy, 09:12',
    customer: 'Textiles del Norte',
    city: 'Medellín',
    meters: 120,
    totalLabel: '$3.410.000',
    status: 'por_preparar',
  },
  {
    id: '3',
    reference: 'IC-10488',
    dateLabel: 'Ayer, 16:40',
    customer: 'Carlos Ruiz',
    city: 'Cali',
    meters: 30,
    totalLabel: '$862.000',
    status: 'por_enviar',
  },
  {
    id: '4',
    reference: 'IC-10485',
    dateLabel: 'Ayer, 11:05',
    customer: 'Confecciones Luna',
    city: 'Barranquilla',
    meters: 80,
    totalLabel: '$2.150.000',
    status: 'en_camino',
  },
  {
    id: '5',
    reference: 'IC-10482',
    dateLabel: '8 dic, 14:22',
    customer: 'Ana Pérez',
    city: 'Bucaramanga',
    meters: 15,
    totalLabel: '$428.000',
    status: 'por_preparar',
  },
];

export const recentOrderStatusLabel: Record<RecentOrderStatus, string> = {
  pago_pendiente: 'Pago pendiente',
  por_preparar: 'Por preparar',
  por_enviar: 'Por enviar',
  en_camino: 'En camino',
};

export const recentOrderStatusClass: Record<RecentOrderStatus, string> = {
  pago_pendiente: 'bg-amber-50 text-amber-700 ring-amber-200',
  por_preparar: 'bg-sky-50 text-sky-700 ring-sky-200',
  por_enviar: 'bg-blue-50 text-blue-700 ring-blue-200',
  en_camino: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
};

export const stockStatusLabel: Record<StockStatus, string> = {
  agotado: 'Agotado',
  poco_metraje: 'Poco metraje',
};

export const stockStatusClass: Record<StockStatus, string> = {
  agotado: 'bg-red-50 text-red-700 ring-red-200',
  poco_metraje: 'bg-amber-50 text-amber-700 ring-amber-200',
};
