# HUBRAUM STATT HIRN – V1.0
STAHLGLUT GAMING · Yellowees Simmenwahnsinn

Offline: index.html im Browser öffnen. GitHub Pages: index.html im Repository veröffentlichen.
Windows: Der Build-Workflow erzeugt eine portable Electron-EXE ohne Installer. Android: Der Workflow erzeugt eine signierte Test-APK (Debug-Schlüssel). Beide Builds müssen anschließend auf echten Geräten getestet werden.
Spielstände vor Plattformwechsel über die spielinterne Exportfunktion sichern. Browser und Apps besitzen getrennte Speicherbereiche.

## Build
Repository-Inhalt hochladen, unter Actions den Workflow Release-Build manuell starten. Die erzeugten Dateien stehen als Workflow-Artefakte bereit. Für öffentliche Android-Updates einen eigenen dauerhaften Release-Schlüssel verwenden.
