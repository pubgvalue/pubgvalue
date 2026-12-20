import json
import csv
import math

p = "marketdata.json"
data = json.load(open(p))
added = 0

with open("marketimport.csv", encoding="utf-8-sig") as f:
    for row in csv.DictReader(f):
        url = row["url"].strip()

        try:
            price = float(row["price"])
        except ValueError:
            continue

        if not math.isfinite(price) or price <= 0:
            continue

        if not url.startswith("https://"):
            continue

        if any(x.get("url") == url for x in data["listings"]):
            continue

        data["listings"].append({
            "source": row["source"],
            "url": url,
            "research_date": row["date"],
            "asking_price": price,
            "sold_price": None,
            "currency": "USD",
            "source_verified": False,
            "notes": row["notes"]
        })
        added += 1

json.dump(data, open(p,"w"), indent=2)

print("Imported:", added)
print("Total:", len(data["listings"]))
