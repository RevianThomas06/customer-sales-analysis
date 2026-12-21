# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/sales.svg"><img width="40" height="40" alt="" align="absmiddle" src="docs/sales-on-light.svg"></picture> Customer Sales Analysis

Investigate a $120,000 quarter using 1,200 fictional order records. Compare product revenue, follow returning customers and drill into one unusually large order.

[![Retail review running in a browser](docs/preview.jpg)](docs/preview.jpg)

## Run the demo

Download and extract the project. Open [index.html](index.html) in a modern browser. The default demo works offline without a build or sign-in. **Reset demo** restores the fictional data and clears edits in this tab.

1. Filter to March and export 440 orders worth $52,000. Reopen Quarter for the full dataset.
2. In **Customers**, compare the March and April observation cutoffs. A customer must have a full 30-day window to enter the denominator.
3. Open **Anomalies**, then choose A-203. Its 36 display kits account for $5,400 of $7,500 at the standard unit price.

## How it works

The order generator allocates integer values against monthly category totals. One order belongs to one category. Orders are sorted within each customer before determining the second purchase. With a complete window, 233 of 660 customers return within 30 days. The example includes later purchases by the same customers, which must count only once.

Open the [order export](analysis/orders.csv) in a spreadsheet or BI tool. For an independent calculation run `python analysis/verify.py` with Python 3.10 or later. The script imports the file into temporary SQLite tables and executes [three SQL queries](analysis/queries.sql) for category sales, cohort retention and kit sales share. The sample has no additional April orders.

## Source and tests

[engine.js](engine.js) contains the domain logic and fixtures. [app.js](app.js) handles the workflow. [view.js](view.js) contains the interface helpers, and [styles.css](styles.css) controls the responsive layout.

Run `node --test` from this directory using Node.js 18 or newer. The [tests](test/workflow.test.cjs) use the built-in runner and need no package install.

## Portfolio gallery

The preview above is captured from this implementation. The three original design examples below are described in the [full portfolio case study](docs/case-study.md).

| Product mix | Customer cohorts | Order investigation |
| --- | --- | --- |
| [![Product mix](docs/sales.jpg)](docs/sales.jpg) | [![Customer cohorts](docs/sales-customer-cohorts.jpg)](docs/sales-customer-cohorts.jpg) | [![Order investigation](docs/sales-order-investigation.jpg)](docs/sales-order-investigation.jpg) |
