/* ===========================================================================
   Konfiguration des Abfindungs-Optimierers: Rechengrößen und Steuertarif
   ---------------------------------------------------------------------------
   Diese Datei liegt im selben Ordner wie die HTML-Datei des Rechners und wird
   von ihr geladen. Zum Aktualisieren nur die Zahlen hier ändern.

   So pflegst du ein neues Jahr ein:
   1. Unten im Block "jahre" einen neuen Eintrag anlegen, z. B.  2028: { ... }
   2. Nur die Werte eintragen, die sich geändert haben. Alle fehlenden Werte
      übernimmt der Rechner automatisch vom letzten früheren Jahr.
   3. Für Jahre ohne eigenen Eintrag gelten die Werte des letzten Eintrags
      (Fortschreibung).
   Datei speichern, Rechner im Browser neu laden (F5). Fehlt diese Datei, rechnet
   der Rechner mit eingebauten Standardwerten (Rechtsstand 2026).

   Zwei Blöcke:
   - "jahre":   geltendes bzw. beschlossenes Recht je Jahr.
   - "entwurf": Werte aus Gesetzentwürfen, die noch nicht verkündet sind. Sie
                werden nur verwendet, wenn "aktiv: true" steht UND im Rechner
                unter "Grundeinstellungen" der Schalter "Gesetzentwürfe
                berücksichtigen" eingeschaltet ist. Sobald ein Entwurf Gesetz
                ist: Werte nach "jahre" verschieben (oder dort anpassen) und
                hier löschen.

   Quellen: siehe "quellen" am Ende jedes Jahres.
   =========================================================================== */
window.ABF_CONFIG = {
  stand: 'Rechtsstand 22.11.2026',

  /* Kirchensteuersatz je Bundesland (Anteil der Einkommensteuer). Standard 9 %, in Baden-Württemberg und Bayern 8 %. */
  kirchensteuer: { standard: 0.09, BW: 0.08, BY: 0.08 },

  jahre: {
    2026: {
      status: 'in Kraft',
      /* --- Einkommensteuer: Tarif § 32a EStG --- */
      gfb: 12348,            /* Grundfreibetrag */
      e1: 17799,             /* Ende erste Progressionszone */
      e2: 69878,             /* Ende zweite Progressionszone (Beginn 42 %) */
      e3: 277825,            /* Ende der 42-%-Zone (Beginn 45 %) */
      e4: null,              /* Ende der 45-%-Zone (Beginn eines weiteren Satzes); null = es gibt keine weitere Zone */
      ta1: 914.51, tb1: 1400,                  /* Zone 1: (ta1 * y + tb1) * y, y = (zvE - gfb) / 10000 */
      ta2: 173.10, tb2: 2397, tc2: 1034.87,    /* Zone 2: (ta2 * z + tb2) * z + tc2, z = (zvE - e1) / 10000 */
      ts3: 0.42, tc3: 11135.63,                /* Zone 3: ts3 * zvE - tc3 */
      ts4: 0.45, tc4: 19470.38,                /* Zone 4: ts4 * zvE - tc4 */
      ts5: null, tc5: null,                    /* Zone 5 (ab e4): ts5 * zvE - tc5 */
      /* --- Solidaritätszuschlag --- */
      soliFG: 20350,         /* Freigrenze (Einzelveranlagung; bei Zusammenveranlagung doppelt) */
      soliRate: 0.055, soliMil: 0.119,
      /* --- Pauschbeträge --- */
      wk: 1230,              /* Arbeitnehmer-Pauschbetrag */
      saPausch: 36,          /* Sonderausgaben-Pauschbetrag */
      sparerPausch: 1000,    /* Sparer-Pauschbetrag */
      /* --- Kinder --- */
      kinderfreibetrag: 9756,   /* je Kind für beide Eltern zusammen (Existenzminimum + Betreuung/Erziehung/Ausbildung) */
      kindergeld: 259,          /* je Kind und Monat */
      /* --- Sozialversicherung --- */
      bbgKV: 5812.5,         /* Beitragsbemessungsgrenze Kranken-/Pflegeversicherung, monatlich */
      bbgRV: 8450,           /* Beitragsbemessungsgrenze Renten-/Arbeitslosenversicherung, monatlich */
      jaeg: 77400,           /* Versicherungspflichtgrenze (Jahresarbeitsentgeltgrenze) Krankenversicherung, jährlich */
      bezug: 3955,           /* Bezugsgröße, monatlich */
      kv: 0.146,             /* allgemeiner Beitragssatz Krankenversicherung (mit Krankengeldanspruch) */
      kvErm: 0.14,           /* ermäßigter Beitragssatz (ohne Krankengeldanspruch, § 243 SGB V): freiwillig Versicherte ohne Beschäftigung */
      zusatzDurchschnitt: 0.029, /* durchschnittlicher Zusatzbeitragssatz (§ 242a SGB V); gilt für die ALG-Berechnung und den Faktor F */
      pv: 0.036,             /* Beitragssatz Pflegeversicherung */
      pvKinderlos: 0.006,    /* Zuschlag Kinderlose (nur Arbeitnehmer) */
      rvRate: 0.186,         /* Beitragssatz Rentenversicherung */
      alv: 0.026,            /* Beitragssatz Arbeitslosenversicherung */
      algSvPausch: 0.20,     /* Sozialversicherungspauschale bei der ALG-Berechnung (§ 153 Abs. 1 Satz 2 Nr. 1 SGB III) */
      vorsorgeSonstMax: 1900,/* Grenze, bis zu der der ALV-Teilbetrag der Vorsorgepauschale zählt (§ 39b Abs. 2 Satz 5 Nr. 3 Buchst. e EStG) */
      familienGrenze: 565,   /* Einkommensgrenze Familienversicherung, monatlich (1/7 der Bezugsgröße) */
      famWK: 51,             /* Werbungskostenpauschale für Kapitalerträge bei der Krankenkasse, jährlich */
      famZuschlag: 0,        /* Beitragszuschlag für familienversicherte Ehepartner (§ 242b SGB V): erst ab 2028 */
      minijobGrenze: 603,    /* Geringfügigkeitsgrenze, monatlich */
      mindestlohn: 13.90,    /* gesetzlicher Mindestlohn je Stunde (nur für den Hinweis auf die Wochenstunden im Midijob) */
      midiOben: 2000,        /* obere Grenze des Übergangsbereichs (Midijob), monatlich */
      midiF: 0.6619,         /* Faktor F für den Übergangsbereich (28 % ÷ Gesamtsozialversicherungsbeitragssatz) */
      algFreibetrag: 165,    /* Freibetrag Nebeneinkommen beim ALG, monatlich */
      /* --- Vorsorge --- */
      avHoechst: 30826,      /* Höchstbetrag Altersvorsorgeaufwendungen (Ledige; Verheiratete doppelt) */
      sonstigMit: 1900,      /* Höchstbetrag sonstige Vorsorge mit Arbeitgeberzuschuss */
      sonstigOhne: 2800,     /* Höchstbetrag sonstige Vorsorge ohne Arbeitgeberzuschuss */
      bavSteuerfrei: 8112,   /* 8 % der Beitragsbemessungsgrenze RV (Jahr) */
      /* --- Rente --- */
      durchschnittsentgelt: 51944,   /* vorläufiges Durchschnittsentgelt des Jahres (Preis eines Entgeltpunkts = Durchschnittsentgelt x Beitragssatz) */
      rentenwert: 42.52,             /* aktueller Rentenwert in Euro ab 1.7. */
      rvMin: 112.16, rvMax: 1571.70, /* Mindest- und Höchstbeitrag freiwillige Beiträge, monatlich */
      nachAlter: 45,                 /* Altersgrenze Antrag Nachzahlung nach § 207 SGB VI */
      basiszins: 0.032,              /* Basiszins für die Vorabpauschale */
      quellen: 'Sozialversicherungsrechengrößen-Verordnung 2026; § 32a EStG; § 153 SGB III; § 243 SGB V'
    },

    2027: {
      status: 'Sozialversicherung: Sozialversicherungsrechengrößen-Verordnung 2027, Bundesrat hat am 20.11.2026 zugestimmt (Verkündung im Bundesgesetzblatt stand am 22.11.2026 noch aus), gilt ab 01.01.2027. Steuertarif und Pauschbeträge wie 2026. Kinderlosenzuschlag Pflegeversicherung 0,6 % (0,9 % nur im Entwurf PNOG, noch nicht beschlossen).',
      /* --- Sozialversicherung (Sozialversicherungsrechengrößen-Verordnung 2027; Kranken-BBG einschließlich + 300 € aus dem GKV-Beitragssatzstabilisierungsgesetz) --- */
      bbgKV: 6375,
      bbgRV: 8850,
      jaeg: 84150,
      bezug: 4130,
      familienGrenze: 590,           /* 1/7 von 4.130 */
      minijobGrenze: 633,            /* Mindestlohn 14,60 € x 130 ÷ 3 */
      mindestlohn: 14.60,
      zusatzDurchschnitt: 0.029,     /* Bekanntmachung des BMG vom 30.10.2026 */
      midiF: 0.6619,                 /* Bekanntmachung des BMAS für 2027 lag am 13.11.2026 noch nicht vor; bei unveränderten Beitragssätzen wie 2026 */
      pvKinderlos: 0.006,            /* Zuschlag Kinderlose 0,6 % (geltendes Recht; Gesamtsatz 4,2 %). Der auf 0,9 % erhöhte Wert aus dem Regierungsentwurf PNOG steht im Entwurfsblock. */
      /* Beitragssätze KV 14,6 %, PV 3,6 %, RV 18,6 %, ALV 2,6 %: für 2027 nach Stand 13.11.2026 unverändert (kein eigener Eintrag nötig) */
      /* --- abgeleitete Werte --- */
      avHoechst: 32308,              /* 24,7 % von 130.800 € (BBG knappschaftliche RV), aufgerundet */
      bavSteuerfrei: 8496,           /* 8 % von 106.200 € */
      durchschnittsentgelt: 53452,   /* vorläufiges Durchschnittsentgelt 2027 */
      rvMin: 117.74, rvMax: 1646.10, /* 18,6 % von 633 € bzw. 8.850 € */
      /* Rentenwert ab 1.7.2027 und Basiszins 2027 sind noch nicht bekannt: Fortschreibung der Werte 2026 */
      quellen: 'Sozialversicherungsrechengrößen-Verordnung 2027 (Kabinett 10/2026, Zustimmung Bundesrat 20.11.2026); GKV-Beitragssatzstabilisierungsgesetz vom 24.07.2026 (BGBl. 2026 I Nr. 228)'
    },

    2028: {
      status: 'übrige Werte wie 2027; neu: Beitragszuschlag für familienversicherte Ehepartner (§ 242b SGB V, ab 01.01.2028).',
      famZuschlag: 0.025,            /* Zuschlag auf den Beitragssatz des Mitglieds in Prozentpunkten (§ 242b Abs. 1 SGB V) */
      quellen: '§ 242b SGB V in der Fassung des GKV-Beitragssatzstabilisierungsgesetzes (BGBl. 2026 I Nr. 228)'
    }
  },

  /* Gesetzentwürfe: werden über die Jahreswerte gelegt, wenn aktiv und im Rechner eingeschaltet. */
  entwurf: {
    aktiv: true,
    name: 'Einkommensteuerreformgesetz 2027 (Regierungsentwurf, Bundestags-Drucksache 21/8235; erste Lesung 08.10.2026, Anhörung 04.11.2026) und Pflegeneuordnungsgesetz (PNOG; Kinderlosenzuschlag 0,9 %), beide am 22.11.2026 noch nicht beschlossen',
    jahre: {
      2027: {
        gfb: 12564, e1: 17799, e2: 70600, e3: 249999, e4: 279999,
        ta1: 952.24, tb1: 1400,
        ta2: 170.74, tb2: 2397, tc2: 993.86,
        ts3: 0.42, tc3: 11241.73,
        ts4: 0.45, tc4: 18741.70,
        ts5: 0.47, tc5: 24341.68,
        wk: 1430,                    /* Arbeitnehmer-Pauschbetrag */
        kinderfreibetrag: 10056,     /* 2 x (3.564 + 1.464) */
        kindergeld: 267,
        pvKinderlos: 0.009           /* PNOG-Entwurf: Zuschlag Kinderlose 0,9 % (Gesamtsatz 4,5 %); noch nicht beschlossen */
      },
      2028: {
        gfb: 12900,
        ta1: 1017.55,
        tc2: 930.08,
        tc3: 11305.52,
        tc4: 18805.49,
        tc5: 24405.47,
        kinderfreibetrag: 10236,     /* 2 x (3.654 + 1.464) */
        kindergeld: 272,
        pvKinderlos: 0.009           /* PNOG-Entwurf: 0,9 % auch 2028; noch nicht beschlossen */
      }
    }
  }
};
