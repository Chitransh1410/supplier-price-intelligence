# Supplier Price Intelligence — what we pay, who to buy from next, and where the ship is

> A procurement desk for raw material: a 12-month price history per supplier, a ranking of suppliers for every item, new suppliers to approach, and live tracking of inbound vessels on a world map.

**Live demo (synthetic data):** https://chitransh1410.github.io/supplier-price-intelligence/

![Summary — this month's order requirement and value, by supplier](docs/images/01-summary.png)

## The business problem

Raw material is the biggest cost line for a manufacturer. Buyers had no easy way to compare what each supplier charged for the same grade over time. They re-ordered from habit, didn't know when a cheaper or faster supplier existed, and found out a ship was late only when production ran short.

## Who uses it

- **Procurement / purchasing**: who to order from, how much, at what price
- **Planning**: what's arriving and when
- **Finance / management**: spend, price trend, exposure

## Use case: how it works day to day

1. The buyer opens **Summary**: order quantity per supplier (pending demand minus stock), value at this month's price, and the price trend since January.
2. In **By item** they pick a grade. Suppliers are ranked on price (40%), ETA (20%), credit days (20%) and grade (20%). Missing factors are re-weighted, not guessed.
3. Below the ranking: **new suppliers to approach**, found on public sources, with a one-click *Draft quote request* email.
4. **Live shipments** shows every inbound BL on a world map, with promised vs current ETA. Replay animates the voyages over time.

## What I built

- Weighted average cost history per item/supplier, offer sheets, open POs and last-purchase prices merged into one model
- Transparent ranking (the score shows how many factors it's based on)
- Shared edits for credit days, grade and ETA, saved to a shared DB so the whole team sees the same values
- RFQ email drafting with the item, quantity and spec pre-filled
- Shipment tracker: a carrier-event parser, sea-route interpolation, a D3 world map and a replay timeline; tracking runs every 4 hours

## Architecture

![Architecture](docs/images/architecture.png)

## How I delivered it (FDE approach)

- Started from the buyer's real question ("who should I order from for December?") rather than a price report
- Was explicit about sources and gaps on the page itself (e.g. "monthly prices = weighted average cost, not supplier offers")
- Added shipment tracking after procurement asked "and where is it now?" in the first review

## Outcome

- One view of price per grade across suppliers and months, used to negotiate the next order
- A shortlist of alternative suppliers for single-source items
- Late vessels visible days before the stock runs out

## Screenshots

**By supplier**

![By supplier](docs/images/tab-sup.png)

**By item — supplier ranking and new suppliers to approach**

![By item — supplier ranking and new suppliers to approach](docs/images/tab-item.png)

**Live shipments map**

![Live shipments map](docs/images/tab-ship.png)

## Tech stack

Vanilla JS · D3 + TopoJSON world map · shared DB · Python data prep

## Run it

```bash
python -m http.server 8000
# open http://localhost:8000
```

## About the data

This tool was built for and used inside a mid-size manufacturer in the GCC. **Everything in this repository is demo data.** Companies, people, products, item codes and every figure are generated from scratch; none of it comes from the real business. The code is the real code that ran in production. It has a small shim (`demo-runtime.js`) that stands in for the hosted runtime it used (shared database, signed-in user, LLM and MCP calls), so it runs as a static page.

## Author

**Chitransh Meena** — Data Analyst working as a forward-deployed builder inside a manufacturing business: sitting with the people who run sales, the plant, procurement and finance, then shipping the tool that fixes their problem.

[GitHub](https://github.com/Chitransh1410) · [LinkedIn](https://www.linkedin.com/in/chitransh141) · [Portfolio](https://chitransh1410.github.io)
