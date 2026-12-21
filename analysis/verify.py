"""Run the workbook checks in a disposable SQLite database."""
import csv
import sqlite3
from pathlib import Path

root = Path(__file__).parent
db = sqlite3.connect(":memory:")
db.execute('CREATE TABLE orders (customer, date, month, category, "order" TEXT PRIMARY KEY, product, qty INTEGER, price INTEGER, net INTEGER)')
with (root / 'orders.csv').open(newline='') as fh:
    rows = csv.reader(fh)
    next(rows)
    db.executemany("INSERT INTO orders VALUES (?,?,?,?,?,?,?,?,?)", rows)
results = [db.execute(s).fetchall() for s in (root / 'queries.sql').read_text().split(';') if s.strip()]
for result in results:
    print(*result, sep='\n')
assert sum(r[2] for r in results[0]) == 120000
assert sum(r[2] for r in results[1]) == 233
assert results[2][0][-1] == 72.0
db.close()
