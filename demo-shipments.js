window.DEMO_SEED = {
 "docs": {
  "meta/tracker": {
   "lastRun": "2026-12-21T08:00:00Z",
   "note": "demo data"
  }
 },
 "collections": {
  "shipments": [
   {
    "id": "shp1",
    "supplier": "Quartz Coatings Co.",
    "po": "4501201",
    "material": "Base material M-12 Grade B",
    "qty": 250,
    "uom": "t",
    "origin": "CNSHA",
    "dest": "AEJEA",
    "carrier": "Demo Line",
    "bl": "DEMO1234567",
    "coo": "China",
    "etd": "2026-11-20",
    "promisedEta": "2026-12-14",
    "currentEta": "2026-12-23",
    "status": "in_transit",
    "events": [
     {
      "date": "2026-11-18",
      "loc": "CNSHA",
      "desc": "Gate in full",
      "vessel": ""
     },
     {
      "date": "2026-11-20",
      "loc": "CNSHA",
      "desc": "Vessel departure",
      "vessel": "DEMO SPIRIT"
     },
     {
      "date": "2026-11-29",
      "loc": "SGSIN",
      "desc": "Transhipment",
      "vessel": "DEMO SPIRIT"
     },
     {
      "date": "2026-12-02",
      "loc": "SGSIN",
      "desc": "Vessel departure",
      "vessel": "DEMO HARMONY"
     }
    ],
    "vessel": {
     "name": "DEMO HARMONY",
     "lat": 12.2,
     "lon": 66.5,
     "cog": 300
    },
    "trackNote": "Carrier pushed ETA by 9 days at Singapore"
   },
   {
    "id": "shp2",
    "supplier": "Tidal Coatings Group",
    "po": "4501188",
    "material": "Base material M-31 Grade A",
    "qty": 120,
    "uom": "t",
    "origin": "INMUN",
    "dest": "AEJEA",
    "carrier": "Demo Line",
    "bl": "DEMO7654321",
    "coo": "India",
    "etd": "2026-12-08",
    "promisedEta": "2026-12-15",
    "currentEta": "2026-12-16",
    "status": "in_transit",
    "events": [
     {
      "date": "2026-12-06",
      "loc": "INMUN",
      "desc": "Gate in full",
      "vessel": ""
     },
     {
      "date": "2026-12-08",
      "loc": "INMUN",
      "desc": "Vessel departure",
      "vessel": "DEMO VOYAGER"
     }
    ],
    "vessel": {
     "name": "DEMO VOYAGER",
     "lat": 23.6,
     "lon": 62.4,
     "cog": 280
    },
    "trackNote": ""
   },
   {
    "id": "shp3",
    "supplier": "Granite Electronics Ltd",
    "po": "4501102",
    "material": "Filler M-44 Grade C",
    "qty": 80,
    "uom": "t",
    "origin": "TRMER",
    "dest": "AEJEA",
    "carrier": "Demo Line",
    "bl": "DEMO1112223",
    "coo": "Turkey",
    "etd": "2026-10-28",
    "promisedEta": "2026-11-25",
    "currentEta": "2026-11-27",
    "status": "delivered",
    "events": [
     {
      "date": "2026-10-28",
      "loc": "TRMER",
      "desc": "Vessel departure",
      "vessel": "DEMO STAR"
     },
     {
      "date": "2026-11-06",
      "loc": "EGPSD",
      "desc": "Canal transit",
      "vessel": "DEMO STAR"
     },
     {
      "date": "2026-11-19",
      "loc": "SAJED",
      "desc": "Transhipment",
      "vessel": "DEMO STAR"
     },
     {
      "date": "2026-11-27",
      "loc": "AEJEA",
      "desc": "Discharged",
      "vessel": "DEMO STAR"
     }
    ],
    "trackNote": ""
   },
   {
    "id": "shp4",
    "supplier": "Eastline Coatings L.L.C",
    "po": "4501230",
    "material": "Additive M-27 Grade A",
    "qty": 40,
    "uom": "t",
    "origin": "INNSA",
    "dest": "AEJEA",
    "carrier": "Demo Line",
    "bl": "DEMO5556667",
    "coo": "India",
    "etd": "2026-12-10",
    "promisedEta": "2026-12-17",
    "currentEta": "2026-12-17",
    "status": "in_transit",
    "events": [
     {
      "date": "2026-12-10",
      "loc": "INNSA",
      "desc": "Vessel departure",
      "vessel": "DEMO PEARL"
     }
    ],
    "vessel": {
     "name": "DEMO PEARL",
     "lat": 21.0,
     "lon": 65.0,
     "cog": 290
    },
    "trackNote": ""
   },
   {
    "id": "shp5",
    "supplier": "Apex Textiles Ltd",
    "po": "4501240",
    "material": "Base material M-58 Grade D",
    "qty": 60,
    "uom": "t",
    "origin": "KRPUS",
    "dest": "AEJEA",
    "carrier": "Demo Line",
    "bl": "DEMO9998887",
    "coo": "Korea",
    "etd": "2026-12-01",
    "promisedEta": "2027-01-02",
    "currentEta": "2027-01-02",
    "status": "in_transit",
    "events": [
     {
      "date": "2026-12-01",
      "loc": "KRPUS",
      "desc": "Vessel departure",
      "vessel": "DEMO OCEAN"
     },
     {
      "date": "2026-12-09",
      "loc": "CNSZX",
      "desc": "Transhipment",
      "vessel": "DEMO OCEAN"
     }
    ],
    "vessel": {
     "name": "DEMO OCEAN",
     "lat": 6.5,
     "lon": 95.0,
     "cog": 270
    },
    "trackNote": ""
   }
  ]
 }
};
