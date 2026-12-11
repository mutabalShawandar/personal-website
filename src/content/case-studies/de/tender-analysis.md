---
title: KI-Analyse von Ausschreibungen für Reinigungsfirmen
key: tender-analysis
lang: de
order: 2
kicker: KI-Anwendung · in Entwicklung
summary: Reinigungsfirmen verlieren Stunden mit dem Lesen öffentlicher Ausschreibungen. Die Anwendung extrahiert die entscheidenden Angaben – und jede Angabe zeigt, aus welcher Stelle im Dokument sie stammt.
role: Architektur & Full-Stack-Entwicklung
period: '2026'
status: In Entwicklung
stack: [FastAPI, PostgreSQL, pgvector, Next.js, Zitadel OIDC, Row-Level Security, IONOS AI Model Hub]
facts:
  - { value: '100 %', label: 'der Angaben mit Quellenstelle' }
  - { value: 'RLS', label: 'Mandantentrennung in der Datenbank' }
  - { value: 'EU', label: 'Modelle und Daten' }
---

## Ausgangslage

Öffentliche Ausschreibungen für Gebäudereinigung umfassen oft Dutzende Seiten: Leistungsverzeichnis, Flächen, Intervalle, Fristen, Eignungskriterien. Wer bietet, muss all das schnell und **fehlerfrei** erfassen – eine falsch gelesene Frist oder Fläche kostet den Auftrag.

## Ansatz

- **Strukturierte Extraktion mit Belegen:** Das Modell liefert keine Freitext-Zusammenfassung, sondern feste Felder. Jede Angabe verweist auf die Textstelle, aus der sie stammt, damit ein Mensch sie in Sekunden prüfen kann.
- **Gemessene Genauigkeit:** Ein annotierter Fragensatz dient als Maßstab; jede Änderung an Prompts oder Modellen wird daran gemessen, bevor sie live geht.
- **Mandantenfähig von Anfang an:** Login über Zitadel (OIDC), Trennung der Kundendaten direkt in PostgreSQL per Row-Level Security – nicht nur im Anwendungscode.
- **Daten bleiben in der EU:** Modelle über den IONOS AI Model Hub, Vektorsuche mit pgvector in der eigenen Datenbank.

## Stand

Die Anwendung befindet sich in aktiver Entwicklung. Die Architektur trennt Extraktion, Bewertung und Oberfläche, sodass neue Branchen oder Dokumenttypen ergänzt werden können.

## Was das Projekt zeigt

Eine LLM-Anwendung wird erst brauchbar, wenn man ihm nicht blind vertrauen muss: Quellenangaben, Messung und saubere Datentrennung sind hier keine Extras, sondern der Kern.
