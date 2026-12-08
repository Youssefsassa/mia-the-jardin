#!/usr/bin/env python3
"""QR code de la carte. Usage : python3 make_qr.py https://adresse-finale-de-la-carte
Crée qr-carte.svg (impression, vectoriel) et qr-carte.png (écran), aux couleurs de Mia."""
import sys
import segno

if len(sys.argv) != 2 or not sys.argv[1].startswith("https://"):
    sys.exit("Usage : python3 make_qr.py https://adresse-finale-de-la-carte")
qr = segno.make(sys.argv[1], error="h")  # correction élevée : résiste aux taches et à l'usure
style = dict(dark="#50362B", light="#FFFFFF", border=4)
qr.save("qr-carte.svg", scale=10, **style)
qr.save("qr-carte.png", scale=24, **style)
print("QR prêt pour", sys.argv[1], "->", qr.version, "/ qr-carte.svg, qr-carte.png")
