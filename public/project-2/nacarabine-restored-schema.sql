-- Накарабине: восстановленная учебная версия схемы данных.
-- Это реконструкция по исходной спецификации, а не найденный оригинальный файл.
-- PostgreSQL. Сырые данные банковской карты не хранятся.

CREATE TABLE category (
    category_id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT NOT NULL
);

CREATE TABLE customer (
    customer_id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(254) NOT NULL UNIQUE,
    phone VARCHAR(32) NOT NULL UNIQUE,
    personal_data_consent_at TIMESTAMPTZ NOT NULL,
    notification_channel VARCHAR(5) NOT NULL
        CHECK (notification_channel IN ('EMAIL', 'SMS')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE product (
    product_id BIGSERIAL PRIMARY KEY,
    category_id BIGINT NOT NULL REFERENCES category(category_id),
    name VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
    stock_quantity INTEGER NOT NULL CHECK (stock_quantity >= 0),
    image_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE cart (
    cart_id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT NOT NULL REFERENCES customer(customer_id),
    status VARCHAR(10) NOT NULL CHECK (status IN ('ACTIVE', 'CONVERTED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX ux_cart_one_active_per_customer
    ON cart(customer_id)
    WHERE status = 'ACTIVE';

CREATE TABLE cart_item (
    cart_id BIGINT NOT NULL REFERENCES cart(cart_id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL REFERENCES product(product_id),
    quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 50),
    PRIMARY KEY (cart_id, product_id)
);

CREATE TABLE order_header (
    order_id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT NOT NULL REFERENCES customer(customer_id),
    status VARCHAR(16) NOT NULL
        CHECK (status IN ('CREATED', 'PAID', 'IN_DELIVERY', 'DELIVERED', 'CANCELLED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    delivered_at TIMESTAMPTZ,
    CHECK (delivered_at IS NULL OR delivered_at >= created_at)
);

CREATE TABLE order_item (
    order_id BIGINT NOT NULL REFERENCES order_header(order_id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL REFERENCES product(product_id),
    quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 50),
    unit_price NUMERIC(12, 2) NOT NULL CHECK (unit_price >= 0),
    PRIMARY KEY (order_id, product_id)
);

CREATE TABLE delivery (
    delivery_id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL UNIQUE REFERENCES order_header(order_id) ON DELETE CASCADE,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    street VARCHAR(150) NOT NULL,
    house VARCHAR(20) NOT NULL,
    apartment VARCHAR(20),
    delivery_date DATE
);

CREATE TABLE payment_method (
    payment_method_id SMALLSERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE CHECK (code IN ('CARD', 'CASH')),
    name VARCHAR(50) NOT NULL
);

CREATE TABLE payment (
    payment_id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL UNIQUE REFERENCES order_header(order_id) ON DELETE CASCADE,
    payment_method_id SMALLINT NOT NULL REFERENCES payment_method(payment_method_id),
    status VARCHAR(10) NOT NULL CHECK (status IN ('INITIATED', 'PAID', 'FAILED')),
    external_payment_id VARCHAR(150),
    paid_at TIMESTAMPTZ
);

CREATE TABLE notification (
    notification_id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL REFERENCES order_header(order_id) ON DELETE CASCADE,
    channel VARCHAR(5) NOT NULL CHECK (channel IN ('EMAIL', 'SMS')),
    type VARCHAR(12) NOT NULL CHECK (type IN ('CONFIRMATION', 'PROBLEM')),
    status VARCHAR(10) NOT NULL CHECK (status IN ('PENDING', 'SENT', 'FAILED')),
    sent_at TIMESTAMPTZ
);

CREATE INDEX ix_product_category_active ON product(category_id, is_active);
CREATE INDEX ix_product_name ON product(name);
CREATE INDEX ix_order_customer_created ON order_header(customer_id, created_at DESC);
CREATE INDEX ix_notification_order ON notification(order_id);

INSERT INTO payment_method (code, name)
VALUES ('CARD', 'Оплата картой'), ('CASH', 'Оплата курьеру');

-- Примечание по бизнес-правилам:
-- BP-3 (1–50 позиций), BP-4 (доставка 09:00–18:00) и BP-7 (сумма заказа)
-- дополнительно проверяются сервисом оформления заказа.
