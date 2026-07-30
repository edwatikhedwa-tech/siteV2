import { useReveal } from '@/hooks/useReveal';

const entityWidth = 190;
const entities = [
  { id: 'customer', x: 20, y: 30, fields: ['customer_id PK', 'email UQ', 'phone UQ'] },
  { id: 'category', x: 270, y: 30, fields: ['category_id PK', 'name UQ'] },
  { id: 'product', x: 520, y: 30, fields: ['product_id PK', 'category_id FK', 'price', 'stock_quantity'] },
  { id: 'payment_method', x: 790, y: 30, fields: ['payment_method_id PK', 'code UQ'] },
  { id: 'cart', x: 20, y: 230, fields: ['cart_id PK', 'customer_id FK', 'status'] },
  { id: 'cart_item', x: 270, y: 230, fields: ['cart_id PK/FK', 'product_id PK/FK', 'quantity'] },
  { id: 'order_header', x: 520, y: 230, fields: ['order_id PK', 'customer_id FK', 'status'] },
  { id: 'order_item', x: 790, y: 230, fields: ['order_id PK/FK', 'product_id PK/FK', 'unit_price', 'quantity'] },
  { id: 'notification', x: 20, y: 430, fields: ['notification_id PK', 'order_id FK', 'channel', 'status'] },
  { id: 'delivery', x: 390, y: 430, fields: ['delivery_id PK', 'order_id UQ/FK', 'address snapshot'] },
  { id: 'payment', x: 660, y: 430, fields: ['payment_id PK', 'order_id UQ/FK', 'method_id FK', 'status'] },
];

const relations: [string, string, string][] = [
  ['customer', 'cart', '1—*'],
  ['customer', 'order_header', '1—*'],
  ['category', 'product', '1—*'],
  ['product', 'cart_item', '1—*'],
  ['cart', 'cart_item', '1—*'],
  ['product', 'order_item', '1—*'],
  ['order_header', 'order_item', '1—*'],
  ['order_header', 'delivery', '1—1'],
  ['order_header', 'payment', '1—1'],
  ['payment_method', 'payment', '1—*'],
  ['order_header', 'notification', '1—*'],
];

function position(id: string) {
  return entities.find(entity => entity.id === id)!;
}

export function NacarabineModelDiagram() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="overflow-x-auto">
      <svg
        viewBox="0 0 1000 610"
        className="w-full min-w-[860px]"
        role="img"
        aria-label="Восстановленная логическая модель данных интернет-магазина Накарабине в третьей нормальной форме"
      >
        {relations.map(([from, to, cardinality], index) => {
          const first = position(from);
          const second = position(to);
          const x1 = first.x + entityWidth / 2;
          const y1 = first.y + 28;
          const x2 = second.x + entityWidth / 2;
          const y2 = second.y + 28;
          return (
            <g key={`${from}-${to}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgb(var(--primary) / 0.45)"
                strokeWidth="1.5"
                className={`draw-line ${visible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${index * 90}ms` }}
              />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 5} textAnchor="middle" className="mono fill-muted text-[9px]">
                {cardinality}
              </text>
            </g>
          );
        })}
        {entities.map((entity, index) => (
          <g key={entity.id} style={{ opacity: visible ? 1 : 0, transition: `opacity 0.5s ${index * 70}ms` }}>
            <rect
              x={entity.x}
              y={entity.y}
              width={entityWidth}
              height={28 + entity.fields.length * 16}
              rx="6"
              fill="rgb(var(--card))"
              stroke="rgb(var(--primary) / 0.5)"
              strokeWidth="1.5"
            />
            <rect x={entity.x} y={entity.y} width={entityWidth} height="24" rx="6" fill="rgb(var(--primary) / 0.15)" />
            <text x={entity.x + entityWidth / 2} y={entity.y + 16} textAnchor="middle" className="mono fill-primary text-[10px] font-bold">
              {entity.id}
            </text>
            {entity.fields.map((field, fieldIndex) => (
              <text key={field} x={entity.x + 10} y={entity.y + 40 + fieldIndex * 16} className="mono fill-muted text-[8px]">
                {field}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
