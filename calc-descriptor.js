'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "br-clt-vs-pj",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "BR",
    "jurisdiction": "BR-Federal",
    "taxYear": "2026",
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Receita Federal do Brasil / MPS/MF / Planalto",
    "officialUrl": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
    "checkedAt": "2026-12-31",
    "timeZone": "America/Sao_Paulo",
    "sources": [
      "Portaria Interministerial MPS/MF nº 13/2026 (INSS progressive table, ceiling R$ 8,475.55, min wage R$ 1,621.00)",
      "Lei nº 15.270/2025 (IRPF monthly reducer: exempt <= R$ 5,000, phase-out to R$ 7,350)",
      "Lei Complementar nº 123/2006 (Simples Nacional Anexos III/V, Fator R >= 28%, 11% INSS on pró-labore)",
      "DAS MEI Serviços 2026 (R$ 86.05/mo, annual cap R$ 81,000)"
    ],
    "exclusions": [
      "State/municipal ISS overrides, union dues, and dependents IRRF deduction are excluded",
      "2025 baseline retained for cross-year comparison only"
    ],
    "assumptions": [
      "All BRL amounts rounded HALF_UP to 2 decimal places (cents) per LAW-SPEC.md; INSS progressive sum rounded at total",
      "CLT annual net counts 11 regular months + 1 vacation month (+1/3) + 13º salário + 12 months VR/VA/Health + optional 8% FGTS"
    ]
  },
  "ruleSets": [
    {
      "id": "br-clt-pj-2025",
      "from": "2025-01-01",
      "toExclusive": "2026-01-01",
      "paramsRef": "br2025"
    },
    {
      "id": "br-clt-pj-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "br2026"
    }
  ],
  "format": {
    "currency": "BRL",
    "moneyDigits": 2,
    "decimal": ",",
    "group": ".",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "cltMonthly",
      "type": "money",
      "min": "0",
      "max": "20000000",
      "default": "8000,00",
      "privacy": "private",
      "required": true
    },
    {
      "id": "benefitsMonthly",
      "type": "money",
      "min": "0",
      "max": "5000000",
      "default": "1200,00",
      "privacy": "private",
      "required": true
    },
    {
      "id": "pjMonthly",
      "type": "money",
      "min": "0",
      "max": "40000000",
      "default": "12000,00",
      "privacy": "private",
      "required": true
    },
    {
      "id": "pjCostsMonthly",
      "type": "money",
      "min": "0",
      "max": "5000000",
      "default": "200,00",
      "privacy": "private",
      "required": true
    },
    {
      "id": "pjRegime",
      "type": "enum",
      "options": [
        "anexo3",
        "anexo5",
        "mei"
      ],
      "default": "anexo3",
      "privacy": "public",
      "required": true
    },
    {
      "id": "includeFgts",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "proLaboreOverride",
      "type": "money",
      "min": "0",
      "max": "40000000",
      "emptyValue": "-1",
      "privacy": "private",
      "required": false
    }
  ],
  "presets": [
    {
      "id": "default-8k-clt-12k-pj",
      "kind": "synthetic",
      "values": {
        "cltMonthly": "8000,00",
        "benefitsMonthly": "1200,00",
        "pjMonthly": "12000,00",
        "pjCostsMonthly": "200,00",
        "pjRegime": "anexo3",
        "includeFgts": true
      }
    },
    {
      "id": "mei-under-cap-6500",
      "kind": "synthetic",
      "values": {
        "cltMonthly": "4500,00",
        "benefitsMonthly": "800,00",
        "pjMonthly": "6500,00",
        "pjCostsMonthly": "0,00",
        "pjRegime": "mei",
        "includeFgts": true
      }
    }
  ],
  "params": {
    "br2025": {
      "minWageMinor": "151800",
      "inssCeilingMinor": "815741",
      "inssBands": [
        {
          "upTo": "151800",
          "rateNum": "750"
        },
        {
          "upTo": "279388",
          "rateNum": "900"
        },
        {
          "upTo": "419083",
          "rateNum": "1200"
        },
        {
          "upTo": "815741",
          "rateNum": "1400"
        }
      ],
      "irpfSimplifiedMinor": "56480",
      "irpfBands": [
        {
          "min": "-999999999",
          "max": "225920",
          "rateNum": "0",
          "dedMinor": "0",
          "rateScaled": "0",
          "dedScaled": "0"
        },
        {
          "min": "225921",
          "max": "282665",
          "rateNum": "750",
          "dedMinor": "16944",
          "rateScaled": "75000",
          "dedScaled": "16944000000"
        },
        {
          "min": "282666",
          "max": "375105",
          "rateNum": "1500",
          "dedMinor": "38144",
          "rateScaled": "150000",
          "dedScaled": "38144000000"
        },
        {
          "min": "375106",
          "max": "466468",
          "rateNum": "2250",
          "dedMinor": "66277",
          "rateScaled": "225000",
          "dedScaled": "66277000000"
        },
        {
          "min": "466469",
          "max": null,
          "rateNum": "2750",
          "dedMinor": "89600",
          "rateScaled": "275000",
          "dedScaled": "89600000000"
        }
      ],
      "hasLei15270": false,
      "dasMeiMinor": "8090",
      "meiMonthlyCapMinor": "675000",
      "meiAnnualCapMinor": "8100000",
      "simplesAnnualCapMinor": "480000000",
      "maxPjMonthlyBrl": "400000",
      "simplesAnexo3": [
        {
          "min": "0",
          "max": "18000000",
          "rateNum": "600",
          "dedMinor": "0"
        },
        {
          "min": "18000001",
          "max": "36000000",
          "rateNum": "1120",
          "dedMinor": "936000"
        },
        {
          "min": "36000001",
          "max": "72000000",
          "rateNum": "1350",
          "dedMinor": "1764000"
        },
        {
          "min": "72000001",
          "max": "180000000",
          "rateNum": "1600",
          "dedMinor": "3564000"
        },
        {
          "min": "180000001",
          "max": "360000000",
          "rateNum": "2100",
          "dedMinor": "12564000"
        },
        {
          "min": "360000001",
          "max": "480000000",
          "rateNum": "3300",
          "dedMinor": "64800000"
        },
        {
          "min": "480000001",
          "max": null,
          "rateNum": "1950",
          "dedMinor": "0"
        }
      ],
      "simplesAnexo5": [
        {
          "min": "0",
          "max": "18000000",
          "rateNum": "1550",
          "dedMinor": "0"
        },
        {
          "min": "18000001",
          "max": "36000000",
          "rateNum": "1800",
          "dedMinor": "450000"
        },
        {
          "min": "36000001",
          "max": "72000000",
          "rateNum": "1950",
          "dedMinor": "990000"
        },
        {
          "min": "72000001",
          "max": "180000000",
          "rateNum": "2050",
          "dedMinor": "1710000"
        },
        {
          "min": "180000001",
          "max": "360000000",
          "rateNum": "2300",
          "dedMinor": "6210000"
        },
        {
          "min": "360000001",
          "max": "480000000",
          "rateNum": "3050",
          "dedMinor": "54000000"
        },
        {
          "min": "480000001",
          "max": null,
          "rateNum": "1925",
          "dedMinor": "0"
        }
      ],
      "cltNetSegs": [
        {
          "min": "0",
          "max": "151800",
          "inssRate": "750",
          "inssConst": "0",
          "gMul": "0",
          "inssMul": "0",
          "addC": "0"
        },
        {
          "min": "151801",
          "max": "279388",
          "inssRate": "900",
          "inssConst": "-22770000",
          "gMul": "0",
          "inssMul": "0",
          "addC": "0"
        },
        {
          "min": "279389",
          "max": "282400",
          "inssRate": "1200",
          "inssConst": "-106586400",
          "gMul": "0",
          "inssMul": "0",
          "addC": "0"
        },
        {
          "min": "282401",
          "max": "339145",
          "inssRate": "1200",
          "inssConst": "-106586400",
          "gMul": "75000",
          "inssMul": "0",
          "addC": "-21180000000"
        },
        {
          "min": "339146",
          "max": "419083",
          "inssRate": "1200",
          "inssConst": "-106586400",
          "gMul": "150000",
          "inssMul": "0",
          "addC": "-46616000000"
        },
        {
          "min": "419084",
          "max": "431585",
          "inssRate": "1400",
          "inssConst": "-190403000",
          "gMul": "150000",
          "inssMul": "0",
          "addC": "-46616000000"
        },
        {
          "min": "431586",
          "max": "522948",
          "inssRate": "1400",
          "inssConst": "-190403000",
          "gMul": "225000",
          "inssMul": "0",
          "addC": "-78985000000"
        },
        {
          "min": "522949",
          "max": "539434",
          "inssRate": "1400",
          "inssConst": "-190403000",
          "gMul": "275000",
          "inssMul": "0",
          "addC": "-105132000000"
        },
        {
          "min": "539435",
          "max": "815741",
          "inssRate": "1400",
          "inssConst": "-190403000",
          "gMul": "275000",
          "inssMul": "-275000",
          "addC": "-89600000000"
        },
        {
          "min": "815742",
          "max": null,
          "inssRate": "0",
          "inssConst": "951634400",
          "gMul": "275000",
          "inssMul": "-275000",
          "addC": "-89600000000"
        }
      ],
      "anexo3InverseRows": [
        {
          "min": "0",
          "max": "0",
          "slopeNum": "1000000000000000000",
          "interceptNum": "999999999999999999",
          "minG": "0",
          "maxG": "0",
          "dasMul": "0",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "1",
          "max": "82",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-1",
          "minG": "1",
          "maxG": "1",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "110000",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "83",
          "max": "125911",
          "slopeNum": "83000000",
          "interceptNum": "0",
          "minG": "1",
          "maxG": "1517",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "110000",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "125912",
          "max": "125993",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-1517000000000000000001",
          "minG": "1518",
          "maxG": "1518",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "125994",
          "max": "492876",
          "slopeNum": "94000000",
          "interceptNum": "-16698000000",
          "minG": "1518",
          "maxG": "5421",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "492877",
          "max": "492967",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-5421000000000000000001",
          "minG": "5422",
          "maxG": "5422",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "492968",
          "max": "916928",
          "slopeNum": "90920009",
          "interceptNum": "-288798",
          "minG": "5422",
          "maxG": "10085",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "916929",
          "max": "917017",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-10085000000000000000001",
          "minG": "10086",
          "maxG": "10086",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "2100000",
          "irrfInssMul": "0",
          "irrfAdd": "-21180000000"
        },
        {
          "min": "917018",
          "max": "1096968",
          "slopeNum": "88820336",
          "interceptNum": "21176091104",
          "minG": "10086",
          "maxG": "12112",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "2100000",
          "irrfInssMul": "0",
          "irrfAdd": "-21180000000"
        },
        {
          "min": "1096969",
          "max": "1097054",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-12112000000000000000001",
          "minG": "12113",
          "maxG": "12113",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "4200000",
          "irrfInssMul": "0",
          "irrfAdd": "-46616000000"
        },
        {
          "min": "1097055",
          "max": "1347416",
          "slopeNum": "86720125",
          "interceptNum": "46614125875",
          "minG": "12113",
          "maxG": "15000",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "4200000",
          "irrfInssMul": "0",
          "irrfAdd": "-46616000000"
        },
        {
          "min": "1347417",
          "max": "1347497",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-15000000000000000000001",
          "minG": "15001",
          "maxG": "15001",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "4200000",
          "irrfInssMul": "0",
          "irrfAdd": "-46616000000"
        },
        {
          "min": "1347498",
          "max": "1381083",
          "slopeNum": "81516990",
          "interceptNum": "124661633010",
          "minG": "15001",
          "maxG": "15413",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "4200000",
          "irrfInssMul": "0",
          "irrfAdd": "-46616000000"
        },
        {
          "min": "1381084",
          "max": "1381164",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-15413000000000000000001",
          "minG": "15414",
          "maxG": "15414",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "6300000",
          "irrfInssMul": "0",
          "irrfAdd": "-78985000000"
        },
        {
          "min": "1381165",
          "max": "1613310",
          "slopeNum": "79420116",
          "interceptNum": "156983331976",
          "minG": "15414",
          "maxG": "18337",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "6300000",
          "irrfInssMul": "0",
          "irrfAdd": "-78985000000"
        },
        {
          "min": "1613311",
          "max": "1613388",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-18337000000000000000001",
          "minG": "18338",
          "maxG": "18338",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "6300000",
          "irrfInssMul": "-225000",
          "irrfAdd": "-66277000000"
        },
        {
          "min": "1613389",
          "max": "1643832",
          "slopeNum": "80113158",
          "interceptNum": "144273908596",
          "minG": "18338",
          "maxG": "18718",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "6300000",
          "irrfInssMul": "-225000",
          "irrfAdd": "-66277000000"
        },
        {
          "min": "1643833",
          "max": "1643910",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-18718000000000000000001",
          "minG": "18719",
          "maxG": "18719",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "1643911",
          "max": "2465232",
          "slopeNum": "78867006",
          "interceptNum": "167599514686",
          "minG": "18719",
          "maxG": "29133",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "2465233",
          "max": "2465310",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-29133000000000000000001",
          "minG": "29134",
          "maxG": "29134",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "2465311",
          "max": "2535544",
          "slopeNum": "81100462",
          "interceptNum": "102530140092",
          "minG": "29134",
          "maxG": "30000",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "2535545",
          "max": "2535622",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-30000000000000000000001",
          "minG": "30001",
          "maxG": "30001",
          "dasMul": "16200",
          "dasSub": "176400000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "2535623",
          "max": "4899544",
          "slopeNum": "78799993",
          "interceptNum": "171544410007",
          "minG": "30001",
          "maxG": "60000",
          "dasMul": "16200",
          "dasSub": "176400000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "4899545",
          "max": "4899620",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-60000000000000000000001",
          "minG": "60001",
          "maxG": "60001",
          "dasMul": "19200",
          "dasSub": "356400000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "4899621",
          "max": "11766544",
          "slopeNum": "76299992",
          "interceptNum": "321545180008",
          "minG": "60001",
          "maxG": "150000",
          "dasMul": "19200",
          "dasSub": "356400000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "11766545",
          "max": "11766615",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-150000000000000000000001",
          "minG": "150001",
          "maxG": "150001",
          "dasMul": "25200",
          "dasSub": "1256400000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "11766616",
          "max": "22461544",
          "slopeNum": "71299995",
          "interceptNum": "1071545450005",
          "minG": "150001",
          "maxG": "300000",
          "dasMul": "25200",
          "dasSub": "1256400000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "22461545",
          "max": "23214603",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-300000000000000000000001",
          "minG": "300001",
          "maxG": "300001",
          "dasMul": "39600",
          "dasSub": "6480000000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "23214604",
          "max": "29144544",
          "slopeNum": "59299993",
          "interceptNum": "5424546800007",
          "minG": "300001",
          "maxG": "400000",
          "dasMul": "39600",
          "dasSub": "6480000000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        },
        {
          "min": "29144545",
          "max": null,
          "slopeNum": "1000000000000000000",
          "interceptNum": "-399999000000000000000001",
          "minG": "400000",
          "maxG": "400000",
          "dasMul": "39600",
          "dasSub": "6480000000",
          "inssMul": "0",
          "inssAdd": "897315100",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-89600000000"
        }
      ],
      "anexo5InverseRows": [
        {
          "min": "0",
          "max": "0",
          "slopeNum": "1000000000000000000",
          "interceptNum": "999999999999999999",
          "minG": "0",
          "maxG": "0",
          "dasMul": "0",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "1",
          "max": "72",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-1",
          "minG": "1",
          "maxG": "1",
          "dasMul": "18600",
          "dasSub": "0",
          "inssMul": "110000",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "73",
          "max": "111499",
          "slopeNum": "73500000",
          "interceptNum": "-500000",
          "minG": "1",
          "maxG": "1517",
          "dasMul": "18600",
          "dasSub": "0",
          "inssMul": "110000",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "111500",
          "max": "111572",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-1517000000000000000001",
          "minG": "1518",
          "maxG": "1518",
          "dasMul": "18600",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "111573",
          "max": "1250802",
          "slopeNum": "84500000",
          "interceptNum": "-16698000000",
          "minG": "1518",
          "maxG": "15000",
          "dasMul": "18600",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "1250803",
          "max": "1250883",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-15000000000000000000001",
          "minG": "15001",
          "maxG": "15001",
          "dasMul": "21600",
          "dasSub": "45000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "1250884",
          "max": "2480802",
          "slopeNum": "82000000",
          "interceptNum": "20802000000",
          "minG": "15001",
          "maxG": "30000",
          "dasMul": "21600",
          "dasSub": "45000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "2480803",
          "max": "2480881",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-30000000000000000000001",
          "minG": "30001",
          "maxG": "30001",
          "dasMul": "23400",
          "dasSub": "99000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "2480882",
          "max": "4895802",
          "slopeNum": "80500017",
          "interceptNum": "65800989983",
          "minG": "30001",
          "maxG": "60000",
          "dasMul": "23400",
          "dasSub": "99000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "4895803",
          "max": "4895880",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-60000000000000000000001",
          "minG": "60001",
          "maxG": "60001",
          "dasMul": "24600",
          "dasSub": "171000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "4895881",
          "max": "12050802",
          "slopeNum": "79500006",
          "interceptNum": "125801139994",
          "minG": "60001",
          "maxG": "150000",
          "dasMul": "24600",
          "dasSub": "171000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "12050803",
          "max": "12050878",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-150000000000000000000001",
          "minG": "150001",
          "maxG": "150001",
          "dasMul": "27600",
          "dasSub": "621000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "12050879",
          "max": "23600802",
          "slopeNum": "77000000",
          "interceptNum": "500802000000",
          "minG": "150001",
          "maxG": "300000",
          "dasMul": "27600",
          "dasSub": "621000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "23600803",
          "max": "25333370",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-300000000000000000000001",
          "minG": "300001",
          "maxG": "300001",
          "dasMul": "36600",
          "dasSub": "5400000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "25333371",
          "max": "32283302",
          "slopeNum": "69500005",
          "interceptNum": "4483299999995",
          "minG": "300001",
          "maxG": "400000",
          "dasMul": "36600",
          "dasSub": "5400000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "32283303",
          "max": null,
          "slopeNum": "1000000000000000000",
          "interceptNum": "-399999000000000000000001",
          "minG": "400000",
          "maxG": "400000",
          "dasMul": "36600",
          "dasSub": "5400000000",
          "inssMul": "0",
          "inssAdd": "166980000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        }
      ]
    },
    "br2026": {
      "minWageMinor": "162100",
      "inssCeilingMinor": "847555",
      "inssBands": [
        {
          "upTo": "162100",
          "rateNum": "750"
        },
        {
          "upTo": "290284",
          "rateNum": "900"
        },
        {
          "upTo": "435427",
          "rateNum": "1200"
        },
        {
          "upTo": "847555",
          "rateNum": "1400"
        }
      ],
      "irpfSimplifiedMinor": "60720",
      "irpfBands": [
        {
          "min": "-999999999",
          "max": "242880",
          "rateNum": "0",
          "dedMinor": "0",
          "rateScaled": "0",
          "dedScaled": "0"
        },
        {
          "min": "242881",
          "max": "282665",
          "rateNum": "750",
          "dedMinor": "18216",
          "rateScaled": "75000",
          "dedScaled": "18216000000"
        },
        {
          "min": "282666",
          "max": "375105",
          "rateNum": "1500",
          "dedMinor": "39416",
          "rateScaled": "150000",
          "dedScaled": "39416000000"
        },
        {
          "min": "375106",
          "max": "466468",
          "rateNum": "2250",
          "dedMinor": "67549",
          "rateScaled": "225000",
          "dedScaled": "67549000000"
        },
        {
          "min": "466469",
          "max": null,
          "rateNum": "2750",
          "dedMinor": "90873",
          "rateScaled": "275000",
          "dedScaled": "90873000000"
        }
      ],
      "hasLei15270": true,
      "dasMeiMinor": "8605",
      "meiMonthlyCapMinor": "675000",
      "meiAnnualCapMinor": "8100000",
      "simplesAnnualCapMinor": "480000000",
      "maxPjMonthlyBrl": "400000",
      "simplesAnexo3": [
        {
          "min": "0",
          "max": "18000000",
          "rateNum": "600",
          "dedMinor": "0"
        },
        {
          "min": "18000001",
          "max": "36000000",
          "rateNum": "1120",
          "dedMinor": "936000"
        },
        {
          "min": "36000001",
          "max": "72000000",
          "rateNum": "1350",
          "dedMinor": "1764000"
        },
        {
          "min": "72000001",
          "max": "180000000",
          "rateNum": "1600",
          "dedMinor": "3564000"
        },
        {
          "min": "180000001",
          "max": "360000000",
          "rateNum": "2100",
          "dedMinor": "12564000"
        },
        {
          "min": "360000001",
          "max": "480000000",
          "rateNum": "3300",
          "dedMinor": "64800000"
        },
        {
          "min": "480000001",
          "max": null,
          "rateNum": "1950",
          "dedMinor": "0"
        }
      ],
      "simplesAnexo5": [
        {
          "min": "0",
          "max": "18000000",
          "rateNum": "1550",
          "dedMinor": "0"
        },
        {
          "min": "18000001",
          "max": "36000000",
          "rateNum": "1800",
          "dedMinor": "450000"
        },
        {
          "min": "36000001",
          "max": "72000000",
          "rateNum": "1950",
          "dedMinor": "990000"
        },
        {
          "min": "72000001",
          "max": "180000000",
          "rateNum": "2050",
          "dedMinor": "1710000"
        },
        {
          "min": "180000001",
          "max": "360000000",
          "rateNum": "2300",
          "dedMinor": "6210000"
        },
        {
          "min": "360000001",
          "max": "480000000",
          "rateNum": "3050",
          "dedMinor": "54000000"
        },
        {
          "min": "480000001",
          "max": null,
          "rateNum": "1925",
          "dedMinor": "0"
        }
      ],
      "cltNetSegs": [
        {
          "min": "0",
          "max": "162100",
          "inssRate": "750",
          "inssConst": "0",
          "gMul": "0",
          "inssMul": "0",
          "addC": "-31289000000"
        },
        {
          "min": "162101",
          "max": "290284",
          "inssRate": "900",
          "inssConst": "-24315000",
          "gMul": "0",
          "inssMul": "0",
          "addC": "-31289000000"
        },
        {
          "min": "290285",
          "max": "303600",
          "inssRate": "1200",
          "inssConst": "-111400200",
          "gMul": "0",
          "inssMul": "0",
          "addC": "-31289000000"
        },
        {
          "min": "303601",
          "max": "343385",
          "inssRate": "1200",
          "inssConst": "-111400200",
          "gMul": "75000",
          "inssMul": "0",
          "addC": "-54059000000"
        },
        {
          "min": "343386",
          "max": "435427",
          "inssRate": "1200",
          "inssConst": "-111400200",
          "gMul": "150000",
          "inssMul": "0",
          "addC": "-79813000000"
        },
        {
          "min": "435428",
          "max": "435825",
          "inssRate": "1400",
          "inssConst": "-198485600",
          "gMul": "150000",
          "inssMul": "0",
          "addC": "-79813000000"
        },
        {
          "min": "435826",
          "max": "500000",
          "inssRate": "1400",
          "inssConst": "-198485600",
          "gMul": "225000",
          "inssMul": "0",
          "addC": "-112500000000"
        },
        {
          "min": "500001",
          "max": "527188",
          "inssRate": "1400",
          "inssConst": "-198485600",
          "gMul": "358145",
          "inssMul": "0",
          "addC": "-179073000000"
        },
        {
          "min": "527189",
          "max": "575493",
          "inssRate": "1400",
          "inssConst": "-198485600",
          "gMul": "408145",
          "inssMul": "0",
          "addC": "-205433000000"
        },
        {
          "min": "575494",
          "max": "735000",
          "inssRate": "1400",
          "inssConst": "-198485600",
          "gMul": "408145",
          "inssMul": "-275000",
          "addC": "-188735000000"
        },
        {
          "min": "735001",
          "max": "847555",
          "inssRate": "1400",
          "inssConst": "-198485600",
          "gMul": "275000",
          "inssMul": "-275000",
          "addC": "-90873000000"
        },
        {
          "min": "847556",
          "max": null,
          "inssRate": "0",
          "inssConst": "988091400",
          "gMul": "275000",
          "inssMul": "-275000",
          "addC": "-90873000000"
        }
      ],
      "anexo3InverseRows": [
        {
          "min": "0",
          "max": "0",
          "slopeNum": "1000000000000000000",
          "interceptNum": "999999999999999999",
          "minG": "0",
          "maxG": "0",
          "dasMul": "0",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "1",
          "max": "82",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-1",
          "minG": "1",
          "maxG": "1",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "110000",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "83",
          "max": "134460",
          "slopeNum": "83000000",
          "interceptNum": "0",
          "minG": "1",
          "maxG": "1620",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "110000",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "134461",
          "max": "134542",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-1620000000000000000001",
          "minG": "1621",
          "maxG": "1621",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "134543",
          "max": "526335",
          "slopeNum": "94000000",
          "interceptNum": "-17831000000",
          "minG": "1621",
          "maxG": "5789",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "526336",
          "max": "526426",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-5789000000000000000001",
          "minG": "5790",
          "maxG": "5790",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "526427",
          "max": "985755",
          "slopeNum": "90920032",
          "interceptNum": "14720",
          "minG": "5790",
          "maxG": "10842",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "985756",
          "max": "985845",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-10842000000000000000001",
          "minG": "10843",
          "maxG": "10843",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "2100000",
          "irrfInssMul": "0",
          "irrfAdd": "-54059000000"
        },
        {
          "min": "985846",
          "max": "1114952",
          "slopeNum": "90919718",
          "interceptNum": "3497726",
          "minG": "10843",
          "maxG": "12263",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "2100000",
          "irrfInssMul": "0",
          "irrfAdd": "-54059000000"
        },
        {
          "min": "1114953",
          "max": "1115042",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-12263000000000000000001",
          "minG": "12264",
          "maxG": "12264",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "4200000",
          "irrfInssMul": "0",
          "irrfAdd": "-79813000000"
        },
        {
          "min": "1115043",
          "max": "1363800",
          "slopeNum": "90919956",
          "interceptNum": "659616",
          "minG": "12264",
          "maxG": "15000",
          "dasMul": "7200",
          "dasSub": "0",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "4200000",
          "irrfInssMul": "0",
          "irrfAdd": "-79813000000"
        },
        {
          "min": "1363801",
          "max": "1363885",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-15000000000000000000001",
          "minG": "15001",
          "maxG": "15001",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "4200000",
          "irrfInssMul": "0",
          "irrfAdd": "-79813000000"
        },
        {
          "min": "1363886",
          "max": "1412232",
          "slopeNum": "85719858",
          "interceptNum": "78002410142",
          "minG": "15001",
          "maxG": "15565",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "4200000",
          "irrfInssMul": "0",
          "irrfAdd": "-79813000000"
        },
        {
          "min": "1412233",
          "max": "1412317",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-15565000000000000000001",
          "minG": "15566",
          "maxG": "15566",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "6300000",
          "irrfInssMul": "0",
          "irrfAdd": "-112500000000"
        },
        {
          "min": "1412318",
          "max": "1608702",
          "slopeNum": "85719773",
          "interceptNum": "78004013482",
          "minG": "15566",
          "maxG": "17857",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "6300000",
          "irrfInssMul": "0",
          "irrfAdd": "-112500000000"
        },
        {
          "min": "1608703",
          "max": "1608778",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-17857000000000000000001",
          "minG": "17858",
          "maxG": "17858",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "10028060",
          "irrfInssMul": "0",
          "irrfAdd": "-179073000000"
        },
        {
          "min": "1608779",
          "max": "1682201",
          "slopeNum": "75692784",
          "interceptNum": "257057263328",
          "minG": "17858",
          "maxG": "18828",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "10028060",
          "irrfInssMul": "0",
          "irrfAdd": "-179073000000"
        },
        {
          "min": "1682202",
          "max": "1682275",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-18828000000000000000001",
          "minG": "18829",
          "maxG": "18829",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "11428060",
          "irrfInssMul": "0",
          "irrfAdd": "-205433000000"
        },
        {
          "min": "1682276",
          "max": "1748024",
          "slopeNum": "74291525",
          "interceptNum": "283440875775",
          "minG": "18829",
          "maxG": "19714",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "11428060",
          "irrfInssMul": "0",
          "irrfAdd": "-205433000000"
        },
        {
          "min": "1748025",
          "max": "1748098",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-19714000000000000000001",
          "minG": "19715",
          "maxG": "19715",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "11428060",
          "irrfInssMul": "-275000",
          "irrfAdd": "-188735000000"
        },
        {
          "min": "1748099",
          "max": "2239132",
          "slopeNum": "75138944",
          "interceptNum": "266734719040",
          "minG": "19715",
          "maxG": "26250",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "11428060",
          "irrfInssMul": "-275000",
          "irrfAdd": "-188735000000"
        },
        {
          "min": "2239133",
          "max": "2239210",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-26250000000000000000001",
          "minG": "26251",
          "maxG": "26251",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "2239211",
          "max": "2534883",
          "slopeNum": "78866898",
          "interceptNum": "168876060602",
          "minG": "26251",
          "maxG": "30000",
          "dasMul": "13440",
          "dasSub": "93600000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "2534884",
          "max": "2534958",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-30000000000000000000001",
          "minG": "30001",
          "maxG": "30001",
          "dasMul": "16200",
          "dasSub": "176400000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "2534959",
          "max": "2555479",
          "slopeNum": "76567164",
          "interceptNum": "237867512836",
          "minG": "30001",
          "maxG": "30269",
          "dasMul": "16200",
          "dasSub": "176400000",
          "inssMul": "30800",
          "inssAdd": "0",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "2555480",
          "max": "2555556",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-30269000000000000000001",
          "minG": "30270",
          "maxG": "30270",
          "dasMul": "16200",
          "dasSub": "176400000",
          "inssMul": "0",
          "inssAdd": "932310500",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "2555557",
          "max": "4898281",
          "slopeNum": "78800000",
          "interceptNum": "170281000000",
          "minG": "30270",
          "maxG": "60000",
          "dasMul": "16200",
          "dasSub": "176400000",
          "inssMul": "0",
          "inssAdd": "932310500",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "4898282",
          "max": "4898356",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-60000000000000000000001",
          "minG": "60001",
          "maxG": "60001",
          "dasMul": "19200",
          "dasSub": "356400000",
          "inssMul": "0",
          "inssAdd": "932310500",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "4898357",
          "max": "11765281",
          "slopeNum": "76300003",
          "interceptNum": "320280519997",
          "minG": "60001",
          "maxG": "150000",
          "dasMul": "19200",
          "dasSub": "356400000",
          "inssMul": "0",
          "inssAdd": "932310500",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "11765282",
          "max": "11765351",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-150000000000000000000001",
          "minG": "150001",
          "maxG": "150001",
          "dasMul": "25200",
          "dasSub": "1256400000",
          "inssMul": "0",
          "inssAdd": "932310500",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "11765352",
          "max": "22460281",
          "slopeNum": "71300002",
          "interceptNum": "1070280399998",
          "minG": "150001",
          "maxG": "300000",
          "dasMul": "25200",
          "dasSub": "1256400000",
          "inssMul": "0",
          "inssAdd": "932310500",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "22460282",
          "max": "23213339",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-300000000000000000000001",
          "minG": "300001",
          "maxG": "300001",
          "dasMul": "39600",
          "dasSub": "6480000000",
          "inssMul": "0",
          "inssAdd": "932310500",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "23213340",
          "max": "29143281",
          "slopeNum": "59300003",
          "interceptNum": "5423279799997",
          "minG": "300001",
          "maxG": "400000",
          "dasMul": "39600",
          "dasSub": "6480000000",
          "inssMul": "0",
          "inssAdd": "932310500",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        },
        {
          "min": "29143282",
          "max": null,
          "slopeNum": "1000000000000000000",
          "interceptNum": "-399999000000000000000001",
          "minG": "400000",
          "maxG": "400000",
          "dasMul": "39600",
          "dasSub": "6480000000",
          "inssMul": "0",
          "inssAdd": "932310500",
          "irrfGMul": "7700000",
          "irrfInssMul": "-275000",
          "irrfAdd": "-90873000000"
        }
      ],
      "anexo5InverseRows": [
        {
          "min": "0",
          "max": "0",
          "slopeNum": "1000000000000000000",
          "interceptNum": "999999999999999999",
          "minG": "0",
          "maxG": "0",
          "dasMul": "0",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "0"
        },
        {
          "min": "1",
          "max": "72",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-1",
          "minG": "1",
          "maxG": "1",
          "dasMul": "18600",
          "dasSub": "0",
          "inssMul": "110000",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "73",
          "max": "119070",
          "slopeNum": "73500309",
          "interceptNum": "-500309",
          "minG": "1",
          "maxG": "1620",
          "dasMul": "18600",
          "dasSub": "0",
          "inssMul": "110000",
          "inssAdd": "0",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "119071",
          "max": "119142",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-1620000000000000000001",
          "minG": "1621",
          "maxG": "1621",
          "dasMul": "18600",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "119143",
          "max": "1249669",
          "slopeNum": "84500037",
          "interceptNum": "-17831559977",
          "minG": "1621",
          "maxG": "15000",
          "dasMul": "18600",
          "dasSub": "0",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "1249670",
          "max": "1249750",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-15000000000000000000001",
          "minG": "15001",
          "maxG": "15001",
          "dasMul": "21600",
          "dasSub": "45000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "1249751",
          "max": "2479669",
          "slopeNum": "82000000",
          "interceptNum": "19669000000",
          "minG": "15001",
          "maxG": "30000",
          "dasMul": "21600",
          "dasSub": "45000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "2479670",
          "max": "2479748",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-30000000000000000000001",
          "minG": "30001",
          "maxG": "30001",
          "dasMul": "23400",
          "dasSub": "99000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "2479749",
          "max": "4894669",
          "slopeNum": "80500017",
          "interceptNum": "64667989983",
          "minG": "30001",
          "maxG": "60000",
          "dasMul": "23400",
          "dasSub": "99000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "4894670",
          "max": "4894747",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-60000000000000000000001",
          "minG": "60001",
          "maxG": "60001",
          "dasMul": "24600",
          "dasSub": "171000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "4894748",
          "max": "12049669",
          "slopeNum": "79500006",
          "interceptNum": "124668139994",
          "minG": "60001",
          "maxG": "150000",
          "dasMul": "24600",
          "dasSub": "171000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "12049670",
          "max": "12049745",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-150000000000000000000001",
          "minG": "150001",
          "maxG": "150001",
          "dasMul": "27600",
          "dasSub": "621000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "12049746",
          "max": "23599669",
          "slopeNum": "77000000",
          "interceptNum": "499669000000",
          "minG": "150001",
          "maxG": "300000",
          "dasMul": "27600",
          "dasSub": "621000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "23599670",
          "max": "25332237",
          "slopeNum": "1000000000000000000",
          "interceptNum": "-300000000000000000000001",
          "minG": "300001",
          "maxG": "300001",
          "dasMul": "36600",
          "dasSub": "5400000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "25332238",
          "max": "32282169",
          "slopeNum": "69500005",
          "interceptNum": "4482166999995",
          "minG": "300001",
          "maxG": "400000",
          "dasMul": "36600",
          "dasSub": "5400000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        },
        {
          "min": "32282170",
          "max": null,
          "slopeNum": "1000000000000000000",
          "interceptNum": "-399999000000000000000001",
          "minG": "400000",
          "maxG": "400000",
          "dasMul": "36600",
          "dasSub": "5400000000",
          "inssMul": "0",
          "inssAdd": "178310000",
          "irrfGMul": "0",
          "irrfInssMul": "0",
          "irrfAdd": "-31289000000"
        }
      ]
    }
  },
  "nodes": [
    {
      "id": "hasProLaboreOverride",
      "op": "logic.gte",
      "args": [
        "$in.proLaboreOverride",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "cltRegInssBase",
      "op": "math.min",
      "args": [
        "$in.cltMonthly",
        "$p.inssCeilingMinor"
      ]
    },
    {
      "id": "cltRegInssTier",
      "op": "tier.progressive",
      "args": [
        "$n.cltRegInssBase",
        "$p.inssBands"
      ],
      "rateDenominator": 10000,
      "roundAt": "total",
      "rounding": "HALF_UP"
    },
    {
      "id": "cltReg_inssR",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$in.cltMonthly"
      ],
      "field": "inssRate"
    },
    {
      "id": "cltReg_inssC",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$in.cltMonthly"
      ],
      "field": "inssConst"
    },
    {
      "id": "cltReg_gMul",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$in.cltMonthly"
      ],
      "field": "gMul"
    },
    {
      "id": "cltReg_iMul",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$in.cltMonthly"
      ],
      "field": "inssMul"
    },
    {
      "id": "cltReg_addC",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$in.cltMonthly"
      ],
      "field": "addC"
    },
    {
      "id": "cltReg_inssA",
      "op": "math.mul",
      "args": [
        "$in.cltMonthly",
        "$n.cltReg_inssR"
      ]
    },
    {
      "id": "cltReg_inssB",
      "op": "math.add",
      "args": [
        "$n.cltReg_inssA",
        "$n.cltReg_inssC"
      ]
    },
    {
      "id": "cltReg_inss",
      "op": "math.divRound",
      "args": [
        "$n.cltReg_inssB",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cltReg_gT",
      "op": "math.mul",
      "args": [
        "$in.cltMonthly",
        "$n.cltReg_gMul"
      ]
    },
    {
      "id": "cltReg_gAdd",
      "op": "math.add",
      "args": [
        "$n.cltReg_gT",
        "$n.cltReg_addC"
      ]
    },
    {
      "id": "cltReg_iT",
      "op": "math.mul",
      "args": [
        "$n.cltReg_inss",
        "$n.cltReg_iMul"
      ]
    },
    {
      "id": "cltReg_irrfRaw",
      "op": "math.add",
      "args": [
        "$n.cltReg_gAdd",
        "$n.cltReg_iT"
      ]
    },
    {
      "id": "cltReg_irrfPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.cltReg_irrfRaw"
      ]
    },
    {
      "id": "cltReg_irrf",
      "op": "math.divRound",
      "args": [
        "$n.cltReg_irrfPos",
        {
          "int": "1000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cltReg_netA",
      "op": "math.sub",
      "args": [
        "$in.cltMonthly",
        "$n.cltReg_inss"
      ]
    },
    {
      "id": "cltReg_net",
      "op": "math.sub",
      "args": [
        "$n.cltReg_netA",
        "$n.cltReg_irrf"
      ]
    },
    {
      "id": "cltVacGross",
      "op": "math.mulDivRound",
      "args": [
        "$in.cltMonthly",
        {
          "int": "4"
        },
        {
          "int": "3"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cltVac_inssR",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$n.cltVacGross"
      ],
      "field": "inssRate"
    },
    {
      "id": "cltVac_inssC",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$n.cltVacGross"
      ],
      "field": "inssConst"
    },
    {
      "id": "cltVac_gMul",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$n.cltVacGross"
      ],
      "field": "gMul"
    },
    {
      "id": "cltVac_iMul",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$n.cltVacGross"
      ],
      "field": "inssMul"
    },
    {
      "id": "cltVac_addC",
      "op": "lookup.range",
      "args": [
        "$p.cltNetSegs",
        "$n.cltVacGross"
      ],
      "field": "addC"
    },
    {
      "id": "cltVac_inssA",
      "op": "math.mul",
      "args": [
        "$n.cltVacGross",
        "$n.cltVac_inssR"
      ]
    },
    {
      "id": "cltVac_inssB",
      "op": "math.add",
      "args": [
        "$n.cltVac_inssA",
        "$n.cltVac_inssC"
      ]
    },
    {
      "id": "cltVac_inss",
      "op": "math.divRound",
      "args": [
        "$n.cltVac_inssB",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cltVac_gT",
      "op": "math.mul",
      "args": [
        "$n.cltVacGross",
        "$n.cltVac_gMul"
      ]
    },
    {
      "id": "cltVac_gAdd",
      "op": "math.add",
      "args": [
        "$n.cltVac_gT",
        "$n.cltVac_addC"
      ]
    },
    {
      "id": "cltVac_iT",
      "op": "math.mul",
      "args": [
        "$n.cltVac_inss",
        "$n.cltVac_iMul"
      ]
    },
    {
      "id": "cltVac_irrfRaw",
      "op": "math.add",
      "args": [
        "$n.cltVac_gAdd",
        "$n.cltVac_iT"
      ]
    },
    {
      "id": "cltVac_irrfPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.cltVac_irrfRaw"
      ]
    },
    {
      "id": "cltVac_irrf",
      "op": "math.divRound",
      "args": [
        "$n.cltVac_irrfPos",
        {
          "int": "1000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cltVac_netA",
      "op": "math.sub",
      "args": [
        "$n.cltVacGross",
        "$n.cltVac_inss"
      ]
    },
    {
      "id": "cltVac_net",
      "op": "math.sub",
      "args": [
        "$n.cltVac_netA",
        "$n.cltVac_irrf"
      ]
    },
    {
      "id": "cltAnnualSalaryGross",
      "op": "math.mulDivRound",
      "args": [
        "$in.cltMonthly",
        {
          "int": "40"
        },
        {
          "int": "3"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cltAnnualBenefits",
      "op": "math.mul",
      "args": [
        "$in.benefitsMonthly",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "cltRegInss12",
      "op": "math.mul",
      "args": [
        "$n.cltReg_inss",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "cltAnnualInss",
      "op": "math.add",
      "args": [
        "$n.cltRegInss12",
        "$n.cltVac_inss"
      ]
    },
    {
      "id": "cltRegIrrf12",
      "op": "math.mul",
      "args": [
        "$n.cltReg_irrf",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "cltAnnualIrrf",
      "op": "math.add",
      "args": [
        "$n.cltRegIrrf12",
        "$n.cltVac_irrf"
      ]
    },
    {
      "id": "cltAnnualTaxes",
      "op": "math.add",
      "args": [
        "$n.cltAnnualInss",
        "$n.cltAnnualIrrf"
      ]
    },
    {
      "id": "cltRegNet12",
      "op": "math.mul",
      "args": [
        "$n.cltReg_net",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "cltWageNetAnnual",
      "op": "math.add",
      "args": [
        "$n.cltRegNet12",
        "$n.cltVac_net"
      ]
    },
    {
      "id": "cltAnnualFgts",
      "op": "math.mulDivRound",
      "args": [
        "$in.cltMonthly",
        {
          "int": "320"
        },
        {
          "int": "300"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cltFgtsAdded",
      "op": "logic.if",
      "args": [
        "$in.includeFgts",
        "$n.cltAnnualFgts",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "cltBenPlusFgts",
      "op": "math.add",
      "args": [
        "$n.cltAnnualBenefits",
        "$n.cltFgtsAdded"
      ]
    },
    {
      "id": "cltAnnualCashNet",
      "op": "math.add",
      "args": [
        "$n.cltWageNetAnnual",
        "$n.cltAnnualBenefits"
      ]
    },
    {
      "id": "cltAnnualEffective",
      "op": "math.add",
      "args": [
        "$n.cltWageNetAnnual",
        "$n.cltBenPlusFgts"
      ]
    },
    {
      "id": "cltMonthlyAvgCash",
      "op": "math.divRound",
      "args": [
        "$n.cltAnnualCashNet",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cltMonthlyAvgEffective",
      "op": "math.divRound",
      "args": [
        "$n.cltAnnualEffective",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pjIsZero",
      "op": "logic.eq",
      "args": [
        "$in.pjMonthly",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "pjIsMei",
      "op": "logic.eq",
      "args": [
        "$in.pjRegime",
        {
          "literal": "mei"
        }
      ]
    },
    {
      "id": "pjIsAnexo5Opt",
      "op": "logic.eq",
      "args": [
        "$in.pjRegime",
        {
          "literal": "anexo5"
        }
      ]
    },
    {
      "id": "pjRbt12",
      "op": "math.mul",
      "args": [
        "$in.pjMonthly",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "pjOverMeiCapRaw",
      "op": "logic.gt",
      "args": [
        "$n.pjRbt12",
        "$p.meiAnnualCapMinor"
      ]
    },
    {
      "id": "pjOverMeiCap",
      "op": "logic.and",
      "args": [
        "$n.pjIsMei",
        "$n.pjOverMeiCapRaw"
      ]
    },
    {
      "id": "pjOverSimplesRaw",
      "op": "logic.gt",
      "args": [
        "$n.pjRbt12",
        "$p.simplesAnnualCapMinor"
      ]
    },
    {
      "id": "pjNotMei",
      "op": "logic.not",
      "args": [
        "$n.pjIsMei"
      ]
    },
    {
      "id": "pjOverSimplesCap",
      "op": "logic.and",
      "args": [
        "$n.pjNotMei",
        "$n.pjOverSimplesRaw"
      ]
    },
    {
      "id": "pjMinPl",
      "op": "math.min",
      "args": [
        "$in.pjMonthly",
        "$p.minWageMinor"
      ]
    },
    {
      "id": "pjP28",
      "op": "math.mulDivRound",
      "args": [
        "$in.pjMonthly",
        {
          "int": "28"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pjAutoPlA3Max",
      "op": "math.max",
      "args": [
        "$n.pjMinPl",
        "$n.pjP28"
      ]
    },
    {
      "id": "pjAutoPlA3",
      "op": "math.min",
      "args": [
        "$in.pjMonthly",
        "$n.pjAutoPlA3Max"
      ]
    },
    {
      "id": "pjAutoPlSimples",
      "op": "logic.if",
      "args": [
        "$n.pjIsAnexo5Opt",
        "$n.pjMinPl",
        "$n.pjAutoPlA3"
      ]
    },
    {
      "id": "pjPlSimples",
      "op": "logic.if",
      "args": [
        "$n.hasProLaboreOverride",
        "$in.proLaboreOverride",
        "$n.pjAutoPlSimples"
      ]
    },
    {
      "id": "pjProLaboreMonthly",
      "op": "logic.if",
      "args": [
        "$n.pjIsMei",
        {
          "int": "0"
        },
        "$n.pjPlSimples"
      ]
    },
    {
      "id": "pjFatorRLhs",
      "op": "math.mul",
      "args": [
        "$n.pjPlSimples",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "pjFatorRRhs",
      "op": "math.mul",
      "args": [
        "$in.pjMonthly",
        {
          "int": "28"
        }
      ]
    },
    {
      "id": "pjFatorRQualifies",
      "op": "logic.gte",
      "args": [
        "$n.pjFatorRLhs",
        "$n.pjFatorRRhs"
      ]
    },
    {
      "id": "pjFatorRNotMet",
      "op": "logic.not",
      "args": [
        "$n.pjFatorRQualifies"
      ]
    },
    {
      "id": "pjUseAnexo5",
      "op": "logic.if",
      "args": [
        "$n.hasProLaboreOverride",
        "$n.pjFatorRNotMet",
        "$n.pjIsAnexo5Opt"
      ]
    },
    {
      "id": "pjFatorRBpsRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.pjProLaboreMonthly",
        {
          "int": "10000"
        },
        "$in.pjMonthly"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pjFatorRBps",
      "op": "logic.if",
      "args": [
        "$n.pjIsZero",
        {
          "int": "0"
        },
        "$n.pjFatorRBpsRaw"
      ]
    },
    {
      "id": "pjRateA3",
      "op": "lookup.range",
      "args": [
        "$p.simplesAnexo3",
        "$n.pjRbt12"
      ],
      "field": "rateNum"
    },
    {
      "id": "pjDedA3",
      "op": "lookup.range",
      "args": [
        "$p.simplesAnexo3",
        "$n.pjRbt12"
      ],
      "field": "dedMinor"
    },
    {
      "id": "pjRateA5",
      "op": "lookup.range",
      "args": [
        "$p.simplesAnexo5",
        "$n.pjRbt12"
      ],
      "field": "rateNum"
    },
    {
      "id": "pjDedA5",
      "op": "lookup.range",
      "args": [
        "$p.simplesAnexo5",
        "$n.pjRbt12"
      ],
      "field": "dedMinor"
    },
    {
      "id": "pjNomRate",
      "op": "logic.if",
      "args": [
        "$n.pjUseAnexo5",
        "$n.pjRateA5",
        "$n.pjRateA3"
      ]
    },
    {
      "id": "pjDedRbt",
      "op": "logic.if",
      "args": [
        "$n.pjUseAnexo5",
        "$n.pjDedA5",
        "$n.pjDedA3"
      ]
    },
    {
      "id": "pjDasCap",
      "op": "math.mulDivRound",
      "args": [
        "$in.pjMonthly",
        "$n.pjNomRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pjDasNumA",
      "op": "math.mul",
      "args": [
        "$in.pjMonthly",
        "$n.pjNomRate"
      ]
    },
    {
      "id": "pjDasNumB",
      "op": "math.mul",
      "args": [
        "$n.pjDasNumA",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "pjDasDedS",
      "op": "math.mul",
      "args": [
        "$n.pjDedRbt",
        {
          "int": "10000"
        }
      ]
    },
    {
      "id": "pjDasNum",
      "op": "math.sub",
      "args": [
        "$n.pjDasNumB",
        "$n.pjDasDedS"
      ]
    },
    {
      "id": "pjDasStd",
      "op": "math.divRound",
      "args": [
        "$n.pjDasNum",
        {
          "int": "120000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pjDasSimples",
      "op": "logic.if",
      "args": [
        "$n.pjOverSimplesRaw",
        "$n.pjDasCap",
        "$n.pjDasStd"
      ]
    },
    {
      "id": "pjDasRaw",
      "op": "logic.if",
      "args": [
        "$n.pjIsMei",
        "$p.dasMeiMinor",
        "$n.pjDasSimples"
      ]
    },
    {
      "id": "pjDasMonthly",
      "op": "logic.if",
      "args": [
        "$n.pjIsZero",
        {
          "int": "0"
        },
        "$n.pjDasRaw"
      ]
    },
    {
      "id": "pjDasRateBpsRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.pjDasMonthly",
        {
          "int": "10000"
        },
        "$in.pjMonthly"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pjDasRateBps",
      "op": "logic.if",
      "args": [
        "$n.pjIsZero",
        {
          "int": "0"
        },
        "$n.pjDasRateBpsRaw"
      ]
    },
    {
      "id": "pjPlInssBase",
      "op": "math.min",
      "args": [
        "$n.pjProLaboreMonthly",
        "$p.inssCeilingMinor"
      ]
    },
    {
      "id": "pjPlInssSimples",
      "op": "math.mulDivRound",
      "args": [
        "$n.pjPlInssBase",
        {
          "int": "11"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pjInssRaw",
      "op": "logic.if",
      "args": [
        "$n.pjIsMei",
        {
          "int": "0"
        },
        "$n.pjPlInssSimples"
      ]
    },
    {
      "id": "pjProLaboreInssMonthly",
      "op": "logic.if",
      "args": [
        "$n.pjIsZero",
        {
          "int": "0"
        },
        "$n.pjInssRaw"
      ]
    },
    {
      "id": "pjPl_ded",
      "op": "math.max",
      "args": [
        "$n.pjProLaboreInssMonthly",
        "$p.irpfSimplifiedMinor"
      ]
    },
    {
      "id": "pjPl_base",
      "op": "math.sub",
      "args": [
        "$n.pjProLaboreMonthly",
        "$n.pjPl_ded"
      ]
    },
    {
      "id": "pjPl_rate",
      "op": "lookup.range",
      "args": [
        "$p.irpfBands",
        "$n.pjPl_base"
      ],
      "field": "rateScaled"
    },
    {
      "id": "pjPl_bandDed",
      "op": "lookup.range",
      "args": [
        "$p.irpfBands",
        "$n.pjPl_base"
      ],
      "field": "dedScaled"
    },
    {
      "id": "pjPl_t1",
      "op": "math.mul",
      "args": [
        "$n.pjPl_base",
        "$n.pjPl_rate"
      ]
    },
    {
      "id": "pjPl_le5k",
      "op": "logic.lte",
      "args": [
        "$n.pjProLaboreMonthly",
        {
          "int": "500000"
        }
      ]
    },
    {
      "id": "pjPl_le7350",
      "op": "logic.lte",
      "args": [
        "$n.pjProLaboreMonthly",
        {
          "int": "735000"
        }
      ]
    },
    {
      "id": "pjPl_redLinMul",
      "op": "math.mul",
      "args": [
        "$n.pjProLaboreMonthly",
        {
          "int": "133145"
        }
      ]
    },
    {
      "id": "pjPl_redLinDiff",
      "op": "math.sub",
      "args": [
        {
          "int": "97862000000"
        },
        "$n.pjPl_redLinMul"
      ]
    },
    {
      "id": "pjPl_redMid",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.pjPl_redLinDiff"
      ]
    },
    {
      "id": "pjPl_redMidOrZero",
      "op": "logic.if",
      "args": [
        "$n.pjPl_le7350",
        "$n.pjPl_redMid",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "pjPl_redCand",
      "op": "logic.if",
      "args": [
        "$n.pjPl_le5k",
        {
          "int": "31289000000"
        },
        "$n.pjPl_redMidOrZero"
      ]
    },
    {
      "id": "pjPl_red",
      "op": "logic.if",
      "args": [
        "$p.hasLei15270",
        "$n.pjPl_redCand",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "pjPl_totDed",
      "op": "math.add",
      "args": [
        "$n.pjPl_bandDed",
        "$n.pjPl_red"
      ]
    },
    {
      "id": "pjPl_netRaw",
      "op": "math.sub",
      "args": [
        "$n.pjPl_t1",
        "$n.pjPl_totDed"
      ]
    },
    {
      "id": "pjPl_netClamped",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.pjPl_netRaw"
      ]
    },
    {
      "id": "pjPl_irrf",
      "op": "math.divRound",
      "args": [
        "$n.pjPl_netClamped",
        {
          "int": "1000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "pjIrrfRaw",
      "op": "logic.if",
      "args": [
        "$n.pjIsMei",
        {
          "int": "0"
        },
        "$n.pjPl_irrf"
      ]
    },
    {
      "id": "pjProLaboreIrrfMonthly",
      "op": "logic.if",
      "args": [
        "$n.pjIsZero",
        {
          "int": "0"
        },
        "$n.pjIrrfRaw"
      ]
    },
    {
      "id": "pjCostsEff",
      "op": "logic.if",
      "args": [
        "$n.pjIsZero",
        {
          "int": "0"
        },
        "$in.pjCostsMonthly"
      ]
    },
    {
      "id": "pjAfterDas",
      "op": "math.sub",
      "args": [
        "$in.pjMonthly",
        "$n.pjDasMonthly"
      ]
    },
    {
      "id": "pjAfterInss",
      "op": "math.sub",
      "args": [
        "$n.pjAfterDas",
        "$n.pjProLaboreInssMonthly"
      ]
    },
    {
      "id": "pjAfterIrrf",
      "op": "math.sub",
      "args": [
        "$n.pjAfterInss",
        "$n.pjProLaboreIrrfMonthly"
      ]
    },
    {
      "id": "pjNetRaw",
      "op": "math.sub",
      "args": [
        "$n.pjAfterIrrf",
        "$n.pjCostsEff"
      ]
    },
    {
      "id": "pjMonthlyNet",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.pjNetRaw"
      ]
    },
    {
      "id": "pjAnnualDas",
      "op": "math.mul",
      "args": [
        "$n.pjDasMonthly",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "pjMonthlyPayrollTax",
      "op": "math.add",
      "args": [
        "$n.pjProLaboreInssMonthly",
        "$n.pjProLaboreIrrfMonthly"
      ]
    },
    {
      "id": "pjAnnualPayrollTax",
      "op": "math.mul",
      "args": [
        "$n.pjMonthlyPayrollTax",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "pjAnnualCosts",
      "op": "math.mul",
      "args": [
        "$n.pjCostsEff",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "pjAnnualTotalDeductionsA",
      "op": "math.add",
      "args": [
        "$n.pjAnnualDas",
        "$n.pjAnnualPayrollTax"
      ]
    },
    {
      "id": "pjAnnualTotalDeductions",
      "op": "math.add",
      "args": [
        "$n.pjAnnualTotalDeductionsA",
        "$n.pjAnnualCosts"
      ]
    },
    {
      "id": "pjAnnualNet",
      "op": "math.mul",
      "args": [
        "$n.pjMonthlyNet",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "takeHomeCompare",
      "op": "compare.benefit",
      "args": [
        "$n.cltAnnualEffective",
        "$n.pjAnnualNet"
      ],
      "planIds": [
        "clt",
        "pj"
      ]
    },
    {
      "id": "taxBurdenCompare",
      "op": "compare.cost",
      "args": [
        "$n.cltAnnualTaxes",
        "$n.pjAnnualTotalDeductions"
      ],
      "planIds": [
        "clt",
        "pj"
      ]
    },
    {
      "id": "annualDiffMinor",
      "op": "math.sub",
      "args": [
        "$n.pjAnnualNet",
        "$n.cltAnnualEffective"
      ]
    },
    {
      "id": "monthlyDiffMinor",
      "op": "math.divRound",
      "args": [
        "$n.annualDiffMinor",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "beTargetPos",
      "op": "logic.gt",
      "args": [
        "$n.cltAnnualEffective",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "beNeedMonthlyNet",
      "op": "math.divRound",
      "args": [
        "$n.cltAnnualEffective",
        {
          "int": "12"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "beNeedM",
      "op": "math.add",
      "args": [
        "$n.beNeedMonthlyNet",
        "$in.pjCostsMonthly"
      ]
    },
    {
      "id": "beMScaled",
      "op": "math.mul",
      "args": [
        "$n.beNeedM",
        {
          "int": "1000000"
        }
      ]
    },
    {
      "id": "beMaxMeiM",
      "op": "math.sub",
      "args": [
        "$p.meiMonthlyCapMinor",
        "$p.dasMeiMinor"
      ]
    },
    {
      "id": "beMeiFeasible",
      "op": "logic.lte",
      "args": [
        "$n.beNeedM",
        "$n.beMaxMeiM"
      ]
    },
    {
      "id": "beUseMei",
      "op": "logic.and",
      "args": [
        "$n.pjIsMei",
        "$n.beMeiFeasible"
      ]
    },
    {
      "id": "beMeiGrossMinor",
      "op": "math.add",
      "args": [
        "$n.beNeedM",
        "$p.dasMeiMinor"
      ]
    },
    {
      "id": "beMeiBrlRaw",
      "op": "math.divRound",
      "args": [
        "$n.beMeiGrossMinor",
        {
          "int": "100"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "beMeiBrl",
      "op": "logic.if",
      "args": [
        "$n.beTargetPos",
        "$n.beMeiBrlRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "beSimplesIsA5",
      "op": "logic.if",
      "args": [
        "$n.pjIsMei",
        false,
        "$n.pjIsAnexo5Opt"
      ]
    },
    {
      "id": "beSimplesRegimeName",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        {
          "literal": "anexo5"
        },
        {
          "literal": "anexo3"
        }
      ]
    },
    {
      "id": "beRegimeName",
      "op": "logic.if",
      "args": [
        "$n.beUseMei",
        {
          "literal": "mei"
        },
        "$n.beSimplesRegimeName"
      ]
    },
    {
      "id": "beA3_slopeNum",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "slopeNum"
    },
    {
      "id": "beA5_slopeNum",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "slopeNum"
    },
    {
      "id": "beSlopeNum",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_slopeNum",
        "$n.beA3_slopeNum"
      ]
    },
    {
      "id": "beA3_interceptNum",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "interceptNum"
    },
    {
      "id": "beA5_interceptNum",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "interceptNum"
    },
    {
      "id": "beInterceptNum",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_interceptNum",
        "$n.beA3_interceptNum"
      ]
    },
    {
      "id": "beA3_minG",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "minG"
    },
    {
      "id": "beA5_minG",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "minG"
    },
    {
      "id": "beMinG",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_minG",
        "$n.beA3_minG"
      ]
    },
    {
      "id": "beA3_maxG",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "maxG"
    },
    {
      "id": "beA5_maxG",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "maxG"
    },
    {
      "id": "beMaxG",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_maxG",
        "$n.beA3_maxG"
      ]
    },
    {
      "id": "beA3_dasMul",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "dasMul"
    },
    {
      "id": "beA5_dasMul",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "dasMul"
    },
    {
      "id": "beDasMul",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_dasMul",
        "$n.beA3_dasMul"
      ]
    },
    {
      "id": "beA3_dasSub",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "dasSub"
    },
    {
      "id": "beA5_dasSub",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "dasSub"
    },
    {
      "id": "beDasSub",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_dasSub",
        "$n.beA3_dasSub"
      ]
    },
    {
      "id": "beA3_inssMul",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "inssMul"
    },
    {
      "id": "beA5_inssMul",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "inssMul"
    },
    {
      "id": "beInssMul",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_inssMul",
        "$n.beA3_inssMul"
      ]
    },
    {
      "id": "beA3_inssAdd",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "inssAdd"
    },
    {
      "id": "beA5_inssAdd",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "inssAdd"
    },
    {
      "id": "beInssAdd",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_inssAdd",
        "$n.beA3_inssAdd"
      ]
    },
    {
      "id": "beA3_irrfGMul",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "irrfGMul"
    },
    {
      "id": "beA5_irrfGMul",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "irrfGMul"
    },
    {
      "id": "beIrrfGMul",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_irrfGMul",
        "$n.beA3_irrfGMul"
      ]
    },
    {
      "id": "beA3_irrfInssMul",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "irrfInssMul"
    },
    {
      "id": "beA5_irrfInssMul",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "irrfInssMul"
    },
    {
      "id": "beIrrfInssMul",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_irrfInssMul",
        "$n.beA3_irrfInssMul"
      ]
    },
    {
      "id": "beA3_irrfAdd",
      "op": "lookup.range",
      "args": [
        "$p.anexo3InverseRows",
        "$n.beNeedM"
      ],
      "field": "irrfAdd"
    },
    {
      "id": "beA5_irrfAdd",
      "op": "lookup.range",
      "args": [
        "$p.anexo5InverseRows",
        "$n.beNeedM"
      ],
      "field": "irrfAdd"
    },
    {
      "id": "beIrrfAdd",
      "op": "logic.if",
      "args": [
        "$n.beSimplesIsA5",
        "$n.beA5_irrfAdd",
        "$n.beA3_irrfAdd"
      ]
    },
    {
      "id": "beNum",
      "op": "math.sub",
      "args": [
        "$n.beMScaled",
        "$n.beInterceptNum"
      ]
    },
    {
      "id": "beEstRaw",
      "op": "math.divRound",
      "args": [
        "$n.beNum",
        "$n.beSlopeNum"
      ],
      "rounding": "CEIL"
    },
    {
      "id": "beEstLo",
      "op": "math.max",
      "args": [
        "$n.beMinG",
        "$n.beEstRaw"
      ]
    },
    {
      "id": "beEst",
      "op": "math.min",
      "args": [
        "$n.beMaxG",
        "$n.beEstLo"
      ]
    },
    {
      "id": "beEstM1Raw",
      "op": "math.sub",
      "args": [
        "$n.beEst",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "beEstM1",
      "op": "math.max",
      "args": [
        "$n.beMinG",
        "$n.beEstM1Raw"
      ]
    },
    {
      "id": "beEstP1Raw",
      "op": "math.add",
      "args": [
        "$n.beEst",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "beEstP1",
      "op": "math.min",
      "args": [
        "$n.beMaxG",
        "$n.beEstP1Raw"
      ]
    },
    {
      "id": "beCheckM1_g100",
      "op": "math.mul",
      "args": [
        "$n.beEstM1",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "beCheckM1_gMinusM",
      "op": "math.sub",
      "args": [
        "$n.beCheckM1_g100",
        "$n.beNeedM"
      ]
    },
    {
      "id": "beCheckM1_dasN",
      "op": "math.mul",
      "args": [
        "$n.beEstM1",
        "$n.beDasMul"
      ]
    },
    {
      "id": "beCheckM1_dasD",
      "op": "math.sub",
      "args": [
        "$n.beCheckM1_dasN",
        "$n.beDasSub"
      ]
    },
    {
      "id": "beCheckM1_das",
      "op": "math.divRound",
      "args": [
        "$n.beCheckM1_dasD",
        {
          "int": "1200"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "beCheckM1_inssN",
      "op": "math.mul",
      "args": [
        "$n.beEstM1",
        "$n.beInssMul"
      ]
    },
    {
      "id": "beCheckM1_inssD",
      "op": "math.add",
      "args": [
        "$n.beCheckM1_inssN",
        "$n.beInssAdd"
      ]
    },
    {
      "id": "beCheckM1_inss",
      "op": "math.divRound",
      "args": [
        "$n.beCheckM1_inssD",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "beCheckM1_gT",
      "op": "math.mul",
      "args": [
        "$n.beEstM1",
        "$n.beIrrfGMul"
      ]
    },
    {
      "id": "beCheckM1_gAdd",
      "op": "math.add",
      "args": [
        "$n.beCheckM1_gT",
        "$n.beIrrfAdd"
      ]
    },
    {
      "id": "beCheckM1_iT",
      "op": "math.mul",
      "args": [
        "$n.beCheckM1_inss",
        "$n.beIrrfInssMul"
      ]
    },
    {
      "id": "beCheckM1_irrfRaw",
      "op": "math.add",
      "args": [
        "$n.beCheckM1_gAdd",
        "$n.beCheckM1_iT"
      ]
    },
    {
      "id": "beCheckM1_irrfPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.beCheckM1_irrfRaw"
      ]
    },
    {
      "id": "beCheckM1_irrf",
      "op": "math.divRound",
      "args": [
        "$n.beCheckM1_irrfPos",
        {
          "int": "1000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "beCheckM1_subA",
      "op": "math.sub",
      "args": [
        "$n.beCheckM1_gMinusM",
        "$n.beCheckM1_das"
      ]
    },
    {
      "id": "beCheckM1_subB",
      "op": "math.sub",
      "args": [
        "$n.beCheckM1_subA",
        "$n.beCheckM1_inss"
      ]
    },
    {
      "id": "beCheckM1_ok",
      "op": "logic.gte",
      "args": [
        "$n.beCheckM1_subB",
        "$n.beCheckM1_irrf"
      ]
    },
    {
      "id": "beCheckE0_g100",
      "op": "math.mul",
      "args": [
        "$n.beEst",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "beCheckE0_gMinusM",
      "op": "math.sub",
      "args": [
        "$n.beCheckE0_g100",
        "$n.beNeedM"
      ]
    },
    {
      "id": "beCheckE0_dasN",
      "op": "math.mul",
      "args": [
        "$n.beEst",
        "$n.beDasMul"
      ]
    },
    {
      "id": "beCheckE0_dasD",
      "op": "math.sub",
      "args": [
        "$n.beCheckE0_dasN",
        "$n.beDasSub"
      ]
    },
    {
      "id": "beCheckE0_das",
      "op": "math.divRound",
      "args": [
        "$n.beCheckE0_dasD",
        {
          "int": "1200"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "beCheckE0_inssN",
      "op": "math.mul",
      "args": [
        "$n.beEst",
        "$n.beInssMul"
      ]
    },
    {
      "id": "beCheckE0_inssD",
      "op": "math.add",
      "args": [
        "$n.beCheckE0_inssN",
        "$n.beInssAdd"
      ]
    },
    {
      "id": "beCheckE0_inss",
      "op": "math.divRound",
      "args": [
        "$n.beCheckE0_inssD",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "beCheckE0_gT",
      "op": "math.mul",
      "args": [
        "$n.beEst",
        "$n.beIrrfGMul"
      ]
    },
    {
      "id": "beCheckE0_gAdd",
      "op": "math.add",
      "args": [
        "$n.beCheckE0_gT",
        "$n.beIrrfAdd"
      ]
    },
    {
      "id": "beCheckE0_iT",
      "op": "math.mul",
      "args": [
        "$n.beCheckE0_inss",
        "$n.beIrrfInssMul"
      ]
    },
    {
      "id": "beCheckE0_irrfRaw",
      "op": "math.add",
      "args": [
        "$n.beCheckE0_gAdd",
        "$n.beCheckE0_iT"
      ]
    },
    {
      "id": "beCheckE0_irrfPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.beCheckE0_irrfRaw"
      ]
    },
    {
      "id": "beCheckE0_irrf",
      "op": "math.divRound",
      "args": [
        "$n.beCheckE0_irrfPos",
        {
          "int": "1000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "beCheckE0_subA",
      "op": "math.sub",
      "args": [
        "$n.beCheckE0_gMinusM",
        "$n.beCheckE0_das"
      ]
    },
    {
      "id": "beCheckE0_subB",
      "op": "math.sub",
      "args": [
        "$n.beCheckE0_subA",
        "$n.beCheckE0_inss"
      ]
    },
    {
      "id": "beCheckE0_ok",
      "op": "logic.gte",
      "args": [
        "$n.beCheckE0_subB",
        "$n.beCheckE0_irrf"
      ]
    },
    {
      "id": "beE0OrP1",
      "op": "logic.if",
      "args": [
        "$n.beCheckE0_ok",
        "$n.beEst",
        "$n.beEstP1"
      ]
    },
    {
      "id": "beSimplesBrlRaw",
      "op": "logic.if",
      "args": [
        "$n.beCheckM1_ok",
        "$n.beEstM1",
        "$n.beE0OrP1"
      ]
    },
    {
      "id": "beTargetZero",
      "op": "logic.not",
      "args": [
        "$n.beTargetPos"
      ]
    },
    {
      "id": "beUseMeiOrZero",
      "op": "logic.or",
      "args": [
        "$n.beUseMei",
        "$n.beTargetZero"
      ]
    },
    {
      "id": "breakEvenPjBrl",
      "op": "logic.if",
      "args": [
        "$n.beUseMeiOrZero",
        "$n.beMeiBrl",
        "$n.beSimplesBrlRaw"
      ]
    },
    {
      "id": "cltGrossPos",
      "op": "logic.gt",
      "args": [
        "$in.cltMonthly",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "cltGrossZero",
      "op": "logic.not",
      "args": [
        "$n.cltGrossPos"
      ]
    },
    {
      "id": "beSafeClt",
      "op": "logic.if",
      "args": [
        "$n.cltGrossPos",
        "$in.cltMonthly",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "eqRatioMeiRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.beMeiBrl",
        {
          "int": "10000"
        },
        "$n.beSafeClt"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "eqRatioMeiOrZero",
      "op": "logic.if",
      "args": [
        "$n.cltGrossPos",
        "$n.eqRatioMeiRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "eqUseMeiOrZero",
      "op": "logic.or",
      "args": [
        "$n.beUseMeiOrZero",
        "$n.cltGrossZero"
      ]
    },
    {
      "id": "eqRatioM1",
      "op": "math.mulDivRound",
      "args": [
        "$n.beEstM1",
        {
          "int": "10000"
        },
        "$n.beSafeClt"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "eqRatioE0",
      "op": "math.mulDivRound",
      "args": [
        "$n.beEst",
        {
          "int": "10000"
        },
        "$n.beSafeClt"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "eqRatioP1",
      "op": "math.mulDivRound",
      "args": [
        "$n.beEstP1",
        {
          "int": "10000"
        },
        "$n.beSafeClt"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "eqRatioE0P1",
      "op": "logic.if",
      "args": [
        "$n.beCheckE0_ok",
        "$n.eqRatioE0",
        "$n.eqRatioP1"
      ]
    },
    {
      "id": "eqRatioSimples",
      "op": "logic.if",
      "args": [
        "$n.beCheckM1_ok",
        "$n.eqRatioM1",
        "$n.eqRatioE0P1"
      ]
    },
    {
      "id": "equivalentRatioCent",
      "op": "logic.if",
      "args": [
        "$n.eqUseMeiOrZero",
        "$n.eqRatioMeiOrZero",
        "$n.eqRatioSimples"
      ]
    }
  ],
  "outputs": [
    {
      "id": "cltRegInss",
      "ref": "$n.cltRegInssTier",
      "type": "money"
    },
    {
      "id": "cltRegIrrf",
      "ref": "$n.cltReg_irrf",
      "type": "money"
    },
    {
      "id": "cltRegNet",
      "ref": "$n.cltReg_net",
      "type": "money"
    },
    {
      "id": "cltVacGross",
      "ref": "$n.cltVacGross",
      "type": "money"
    },
    {
      "id": "cltVacInss",
      "ref": "$n.cltVac_inss",
      "type": "money"
    },
    {
      "id": "cltVacIrrf",
      "ref": "$n.cltVac_irrf",
      "type": "money"
    },
    {
      "id": "cltVacNet",
      "ref": "$n.cltVac_net",
      "type": "money"
    },
    {
      "id": "cltAnnualSalaryGross",
      "ref": "$n.cltAnnualSalaryGross",
      "type": "money"
    },
    {
      "id": "cltAnnualBenefits",
      "ref": "$n.cltAnnualBenefits",
      "type": "money"
    },
    {
      "id": "cltAnnualInss",
      "ref": "$n.cltAnnualInss",
      "type": "money"
    },
    {
      "id": "cltAnnualIrrf",
      "ref": "$n.cltAnnualIrrf",
      "type": "money"
    },
    {
      "id": "cltAnnualTaxes",
      "ref": "$n.cltAnnualTaxes",
      "type": "money"
    },
    {
      "id": "cltAnnualCashNet",
      "ref": "$n.cltAnnualCashNet",
      "type": "money"
    },
    {
      "id": "cltAnnualFgts",
      "ref": "$n.cltAnnualFgts",
      "type": "money"
    },
    {
      "id": "cltAnnualEffective",
      "ref": "$n.cltAnnualEffective",
      "type": "money"
    },
    {
      "id": "cltMonthlyAvgCash",
      "ref": "$n.cltMonthlyAvgCash",
      "type": "money"
    },
    {
      "id": "cltMonthlyAvgEffective",
      "ref": "$n.cltMonthlyAvgEffective",
      "type": "money"
    },
    {
      "id": "pjProLaboreMonthly",
      "ref": "$n.pjProLaboreMonthly",
      "type": "money"
    },
    {
      "id": "pjFatorRBps",
      "ref": "$n.pjFatorRBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "pjDasMonthly",
      "ref": "$n.pjDasMonthly",
      "type": "money"
    },
    {
      "id": "pjDasRateBps",
      "ref": "$n.pjDasRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "pjProLaboreInssMonthly",
      "ref": "$n.pjProLaboreInssMonthly",
      "type": "money"
    },
    {
      "id": "pjProLaboreIrrfMonthly",
      "ref": "$n.pjProLaboreIrrfMonthly",
      "type": "money"
    },
    {
      "id": "pjMonthlyNet",
      "ref": "$n.pjMonthlyNet",
      "type": "money"
    },
    {
      "id": "pjAnnualGross",
      "ref": "$n.pjRbt12",
      "type": "money"
    },
    {
      "id": "pjAnnualDas",
      "ref": "$n.pjAnnualDas",
      "type": "money"
    },
    {
      "id": "pjAnnualPayrollTax",
      "ref": "$n.pjAnnualPayrollTax",
      "type": "money"
    },
    {
      "id": "pjAnnualCosts",
      "ref": "$n.pjAnnualCosts",
      "type": "money"
    },
    {
      "id": "pjAnnualTotalDeductions",
      "ref": "$n.pjAnnualTotalDeductions",
      "type": "money"
    },
    {
      "id": "pjAnnualNet",
      "ref": "$n.pjAnnualNet",
      "type": "money"
    },
    {
      "id": "pjOverMeiCap",
      "ref": "$n.pjOverMeiCap",
      "type": "boolean"
    },
    {
      "id": "pjOverSimplesCap",
      "ref": "$n.pjOverSimplesCap",
      "type": "boolean"
    },
    {
      "id": "pjEffectiveRegimeIsA5",
      "ref": "$n.pjUseAnexo5",
      "type": "boolean"
    },
    {
      "id": "takeHomeCompare",
      "ref": "$n.takeHomeCompare",
      "type": "comparison"
    },
    {
      "id": "taxBurdenCompare",
      "ref": "$n.taxBurdenCompare",
      "type": "comparison"
    },
    {
      "id": "annualDiffMinor",
      "ref": "$n.annualDiffMinor",
      "type": "money"
    },
    {
      "id": "monthlyDiffMinor",
      "ref": "$n.monthlyDiffMinor",
      "type": "money"
    },
    {
      "id": "breakEvenPjBrl",
      "ref": "$n.breakEvenPjBrl",
      "type": "integer",
      "unit": "BRL"
    },
    {
      "id": "breakEvenRegime",
      "ref": "$n.beRegimeName",
      "type": "text"
    },
    {
      "id": "equivalentRatioCent",
      "ref": "$n.equivalentRatioCent",
      "type": "decimal",
      "scale": 2,
      "unit": "x"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "cltAnnualEffective",
          "pjAnnualNet",
          "breakEvenPjBrl"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "chart"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "BR-LAW-SPEC-CASE1-FATOR-R-28-A3",
      "BR-LAW-SPEC-CASE2-FATOR-R-BELOW-28-A5",
      "BR-LAW-SPEC-CASE3-15K-4200-A3",
      "BR-LAW-SPEC-CASE4-NET-PJ-8842",
      "BR-LAW-SPEC-CASE5-INSS-PROLABORE-TETO",
      "BR-CLT-INSS-2026-CEILING-98809",
      "BR-CLT-INSS-2026-MINWAGE-HALFUP-FIX",
      "BR-CLT-IRPF-2026-LEI15270-EXEMPT-5000",
      "BR-CLT-IRPF-2025-CLASSIC-5000",
      "BR-MEI-2026-UNDER-CAP-6500",
      "BR-MEI-2026-OVER-CAP-FALLBACK-A3",
      "BR-DEFAULT-8K-CLT-12K-PJ-2026",
      "BR-ZERO-CLT-NO-RATIO-P2-001",
      "BR-SIMPLES-A3-BRACKET6-JUMP-300001"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "comparison",
      "field"
    ],
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
