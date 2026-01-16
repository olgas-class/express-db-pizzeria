# 📘 API Documentation

## Endpoint: `GET /bookings`

### Descrizione

Restituisce la lista delle prenotazioni.
L’endpoint supporta **filtri opzionali tramite query string** per restringere i risultati.

---

## Metodo

```
GET
```

## URL

```
/bookings
```

---

## Query Parameters (opzionali)

| Nome   | Tipo   | Descrizione                                  |
| ------ | ------ | -------------------------------------------- |
| status | string | Filtra per stato (`confirmed` o `cancelled`) |
| from   | string | Data di inizio range (`YYYY-MM-DD`)          |
| to     | string | Data di fine range (`YYYY-MM-DD`)            |

📌 **Note**

- `from` e `to` devono essere usati **insieme**
- Se nessun parametro è fornito, l’endpoint restituisce **tutte le prenotazioni**

---

## Esempi di Request

### 🔹 Tutte le prenotazioni

```
GET /bookings
```

### 🔹 Prenotazioni confermate

```
GET /bookings?status=confirmed
```

### 🔹 Prenotazioni in un intervallo di date

```
GET /bookings?from=2026-01-10&to=2026-01-20
```

---

## Response – Success (200 OK)

### Esempio response

```json
[
  {
    "id": "bkg_001",
    "guestName": "Mario Rossi",
    "from": "2026-01-12",
    "to": "2026-01-15",
    "guests": 2,
    "status": "confirmed"
  },
  {
    "id": "bkg_002",
    "guestName": "Anna Verdi",
    "from": "2026-01-18",
    "to": "2026-01-20",
    "guests": 1,
    "status": "cancelled"
  }
]
```

---

## Response – Errori

### ❌ 400 Bad Request – Date non valide

Restituito quando `from` è maggiore o uguale a `to`, oppure quando solo uno dei due parametri è presente.

```json
{
  "error": {
    "code": "INVALID_DATE_RANGE",
    "message": "`from` must be before `to`"
  }
}
```

---

### ❌ 400 Bad Request – Status non valido

```json
{
  "error": {
    "code": "INVALID_STATUS",
    "message": "Status must be 'confirmed' or 'cancelled'"
  }
}
```

---

## Comportamento dell’endpoint

- Filtra i dati **in memoria**
- Non modifica lo stato delle prenotazioni
- Restituisce sempre un array (anche vuoto)

---

## Note di implementazione

- La validazione delle query deve essere fatta **prima della route logic**
- Consigliato usare un middleware dedicato (`validateBookingsQuery`)
- Le date devono essere confrontate come oggetti `Date`, non come stringhe
