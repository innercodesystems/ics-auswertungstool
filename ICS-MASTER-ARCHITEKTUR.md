# ICS MASTER – verbindliche Architektur

- Eine führende Katalogdatei: ics-master-catalog.json. Keine manuell gepflegten Kopien in anderen Projekten.
- Eine stabile ID pro Anwendung; eine führende Anwendungsadresse nach Prüfung. Alternative Zugänge werden als solche dokumentiert, nicht als Kopien der Anwendung.
- Gemeinsame Suchlogik: ics-master-search.mjs.
- Öffentliche Zugänge: ICS Entdecken, Schnellsuche, Wegweiser, Kompasswelt und App verwenden ausschließlich freigegebene Einträge.
- Interne Kommandozentrale: vollständige Projektübersicht nur hinter echtem Zugriffsschutz. Ein versteckter Link oder noindex genügt nicht.
- Der öffentliche Katalog muss aus der führenden Datenquelle erzeugt werden und darf keine internen Entwürfe enthalten. Kein zweiter manuell gepflegter Katalog.
- Bestehende Designs, URLs, Nutzerdaten und Synchronisierung erhalten. Keine neue Startseitenkachel.
- Vor Freigabe: Zieladresse, Mobilbedienung, Rücknavigation, eindeutige ID, Veröffentlichungsstatus und Ausfallverhalten prüfen.
- Neue Anwendungen erst nach Prüfung und Freigabe automatisch in passende Zugänge aufnehmen.

Status: Entwicklungsentwurf. Zugriffsschutz, öffentlicher Export, projektübergreifende Anbindung und Browserprüfung stehen aus. Nicht auf Produktion übernehmen, bevor diese Punkte geprüft sind.
