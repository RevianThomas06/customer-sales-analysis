# Customer Sales Analysis

[Open the runnable demo guide](../README.md)

> This case study describes the original portfolio work. The accompanying code is a new implementation with fictional data. The images below are the original illustrative designs.

**Trace sales growth back to individual orders**

I used Excel and Tableau to analyze global sales, compare product performance and examine customer retention. The dashboards let a reader trace unusual changes to the products behind them.

Excel · Tableau · Cohort analysis · Data visualization

## Which product and customer trends deserve a closer look?

Exploring product performance, retention and sales anomalies.

## Project tour

Illustrative screens with sample data.

### Product mix

The fictional quarter totals $120,000 across 1,200 orders. Technology contributes $54,000, or 45% of the total.

[![Product mix](sales.jpg)](sales.jpg)

### Customer cohorts

Each monthly group receives the same 30-day window. The example follows 233 returning customers across 660 first-time customers.

[![Customer cohorts](sales-customer-cohorts.jpg)](sales-customer-cohorts.jpg)

### Order investigation

A single bulk purchase accounts for $5,400 of the selected $7,500. The unit price stays constant while the ordered quantity jumps.

[![Order investigation](sales-order-investigation.jpg)](sales-order-investigation.jpg)

## Three questions behind the dashboard

I used Excel and Tableau to analyze global customer sales. I wanted the reader to be able to identify high-performing products, compare repeat purchasing and investigate changes that looked unusual. Each question needs a different level of detail, from quarterly totals down to individual order lines.

## Separating product mix from customer behavior

I organized the analysis around products, order dates and customers. A category can grow because more customers bought it, because each customer ordered more or because the price changed. Comparing revenue with order volume gives the reader a way to choose the next question.

## Measuring a return

The gallery illustrates one possible retention definition. A customer returns if they place another order within 30 days of their first purchase. Dividing returning customers by the original cohort size makes differently sized cohorts comparable. A recent cohort needs the full window before its rate can be compared fairly.

## Investigating an outlier

In the fictional detail view, one order contains 36 units at the normal price. That points first to an order-size check. The next step would be to verify the order and look for repeat purchases before changing a promotion or price. The example figures demonstrate the analysis rather than a reported commercial outcome.
