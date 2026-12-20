# DESIGN.md — Giorgia Iania, versione "Pop"

Direzione: giovane e piena di colore, presa dai lavori digitali di Giorgia (gialli, blu cobalto, rossi su nero). Scelta senza confronto con siti reali (UXKIN non collegato).

## Colore
| Token | Valore | Ruolo |
|---|---|---|
| ink | #111111 | testo, bordi, sfondo del ticker |
| paper | #FFFFFF | sfondo pagina |
| sun | #FFD93D | blocchi di colore, evidenziazioni (mai testo su bianco) |
| cobalt | #1E3FCC | primario: pulsanti, link, fascia Ricerca (testo bianco 7.6:1) |
| red | #E5322D | accento: hover, focus, un solo dettaglio per sezione |
| muted | #555555 | didascalie (7.4:1 su bianco) |

## Tipografia
- Bricolage Grotesque (Google Fonts), una sola famiglia.
- Scala: 15 / 17 / 22 / 32 / 48 / 72 / clamp fino a 200 px. Titoli 800, corpo 400, didascalie 500.
- Interlinea corpo 1.6, titoli 0.9–1.05. Righe max 62 caratteri.

## Spazi e forma
- Scala 8 px: 8, 16, 24, 32, 48, 72, 120. Sezioni 120 px desktop, 72 px telefono. Contenuto max 1320 px.
- Raggio: 0 sulle opere (un quadro non ha angoli tondi), 999 px solo sui pulsanti a pillola.
- Ombra: una sola, piatta e netta: 8px 8px 0 #111 su opere e pulsanti al passaggio.

## Componenti
- Pulsante primario: pillola cobalt, testo bianco, 52 px di altezza; hover rosso; focus contorno rosso 3 px.
- Pulsante secondario: pillola con bordo ink 2 px.
- Link: sottolineati, hover rosso.
- Ticker: fascia nera con nome che scorre; si ferma con "riduci movimento".
- Opere: griglia 3/2/1 colonne con un blocco di colore dietro che si sposta al passaggio.

## Immagini
Solo le foto delle opere di Giorgia, senza filtri. Nessuna icona decorativa.
