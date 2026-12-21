-- Load orders.csv into a table named orders with the first row as headers.
-- SQLite 3.35+ or the supplied verify.py script.
SELECT category, COUNT(*) AS orders, SUM(net) AS net_sales,
       ROUND(AVG(net), 2) AS sales_per_order
FROM orders
GROUP BY category ORDER BY net_sales DESC;

WITH sequenced AS (
    SELECT customer, date, ROW_NUMBER() OVER (
        PARTITION BY customer ORDER BY date, "order"
    ) AS visit
    FROM orders
),
customer_history AS (
    SELECT customer,
           MIN(date) AS first_order,
           MAX(CASE WHEN visit = 2 THEN date END) AS second_order
    FROM sequenced GROUP BY customer
)
SELECT SUBSTR(first_order, 1, 7) AS cohort,
       COUNT(*) AS eligible,
       SUM(CASE WHEN second_order <= DATE(first_order, '+30 days') THEN 1 ELSE 0 END) AS repeat_customers
FROM customer_history
WHERE DATE(first_order, '+30 days') <= '2026-04-30'
GROUP BY cohort ORDER BY cohort;

SELECT "order", qty, price, net,
       ROUND(100.0 * net / SUM(net) OVER (), 1) AS pct_of_product_sales
FROM orders WHERE product = 'Display kit'
ORDER BY net DESC;
