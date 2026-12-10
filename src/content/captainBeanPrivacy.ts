import type { PrivacyDocument, PrivacyLanguageCode } from "@/content/refomaPrivacy";

const de: PrivacyDocument = {
  title: "Datenschutzerklärung – Captain Bean",
  updatedLabel: "Stand",
  updated: "10. Dezember 2026",
  sections: [
    {
      number: "1",
      slug: "verantwortlicher",
      title: "Verantwortlicher",
      blocks: [
        { type: "p", text: "Verantwortlich für die App Captain Bean ist:" },
        {
          type: "address",
          lines: ["Julian Böckmann", "Zum Ausspann 2a", "22419 Hamburg", "Deutschland"],
        },
        { type: "email", label: "E-Mail", text: "moin@julianboeckmann.de" },
      ],
    },
    {
      number: "2",
      slug: "allgemeine-informationen",
      title: "Allgemeine Informationen",
      blocks: [
        { type: "p", text: "Captain Bean ist ein Spiel für Android-Geräte, das offline spielbar ist." },
        {
          type: "p",
          emphasis: true,
          text: "Der Schutz deiner Privatsphäre ist uns wichtig. Die App wurde so entwickelt, dass möglichst wenige personenbezogene Daten verarbeitet werden.",
        },
        {
          type: "p",
          text: "Für die Spielfunktionen ist keine Internetverbindung erforderlich. Die App verfügt über keine Benutzerkonten, keine Cloud-Synchronisierung, keine Analyse- oder Trackingfunktionen und keine integrierte Werbung.",
        },
        {
          type: "p",
          text: "Die App überträgt keine Spiel- oder Nutzerdaten an uns oder externe Dienstleister.",
        },
      ],
    },
    {
      number: "3",
      slug: "welche-daten",
      title: "Welche Daten verarbeitet die App?",
      blocks: [
        { type: "h3", text: "3.1 Spielername" },
        {
          type: "p",
          text: "Beim Start eines neuen Spiels kannst du freiwillig einen Namen für deinen Spielstand eingeben.",
        },
        {
          type: "ul",
          items: [
            "Die Eingabe ist freiwillig.",
            "Das Feld kann leer bleiben.",
            "Der Name wird als Bestandteil deines lokalen Spielstands gespeichert.",
          ],
        },
        {
          type: "p",
          text: "Wir empfehlen, keinen vollständigen echten Namen oder andere persönliche Informationen einzugeben.",
        },
        { type: "h3", text: "3.2 Spielstände" },
        {
          type: "p",
          text: "Die App speichert deinen Spielverlauf lokal auf deinem Gerät. Dazu gehören beispielsweise:",
        },
        {
          type: "ul",
          items: [
            "Spielername",
            "Spielfortschritt und Ergebnisse",
            "Punkte und virtuelles Guthaben, sofern im Spiel vorhanden",
            "Weitere Spielinformationen",
          ],
        },
        {
          type: "p",
          text: "Diese Daten werden ausschließlich gespeichert, damit du dein Spiel später fortsetzen kannst.",
        },
        { type: "h3", text: "3.3 Einstellungen" },
        {
          type: "p",
          text: "Ebenfalls lokal gespeichert werden deine Spieleinstellungen, beispielsweise:",
        },
        {
          type: "ul",
          items: [
            "Sprache",
            "Darstellung und Schriftart",
            "Bildschirmformat",
            "Toneinstellungen",
            "Anzeigeoptionen",
          ],
        },
        { type: "h3", text: "3.4 Technische Anzeigeinformationen" },
        {
          type: "p",
          text: "Zur Anpassung der Benutzeroberfläche verwendet die App bestimmte technische Informationen, beispielsweise Bildschirmgröße, Bildschirmorientierung, den verfügbaren Anzeigebereich und die Höhe der virtuellen Tastatur.",
        },
        {
          type: "p",
          text: "Diese Informationen werden ausschließlich lokal für die Darstellung verwendet und nicht an uns übertragen.",
        },
        { type: "h3", text: "3.5 Lokale Nutzungsdiagnose" },
        {
          type: "p",
          text: "Die Erfassung ist standardmäßig aktiviert und lässt sich in den Einstellungen der App deaktivieren; die gespeicherten Daten können dort jederzeit zurückgesetzt werden. Die App zählt lokal auf deinem Gerät App-Starts, Spielstarts und geladene Spielstände, jeweils mit Zeitstempel. Diese Daten werden ausschließlich auf dem Gerät gespeichert und nicht übertragen.",
        },
      ],
    },
    {
      number: "4",
      slug: "speicherung-und-sicherheit",
      title: "Speicherung und Sicherheit",
      blocks: [
        {
          type: "p",
          text: "Spielstände und Einstellungen werden im privaten Speicherbereich der App auf deinem Gerät gespeichert.",
        },
        {
          type: "p",
          text: "Andere reguläre Apps können auf diesen Speicherbereich grundsätzlich nicht zugreifen.",
        },
        {
          type: "p",
          text: "Die Spieldaten werden lokal in Dateien gespeichert. Eine zusätzliche Verschlüsselung der Spielstände durch die App findet nach aktuellem technischem Stand nicht statt. Der Schutz erfolgt insbesondere über die Speicherisolierung des Android-Betriebssystems.",
        },
        {
          type: "p",
          text: "Eine Speicherung auf unseren Servern oder eine Synchronisierung mit einem Cloud-Dienst findet nicht statt.",
        },
        {
          type: "p",
          text: "Die automatische Android-Cloud-Sicherung ist in der aktuellen Exportkonfiguration deaktiviert.",
        },
      ],
    },
    {
      number: "5",
      slug: "datenuebermittlung",
      title: "Datenübermittlung und Drittanbieter",
      blocks: [
        { type: "p", text: "Die aktuelle Version der App enthält keine integrierten Dienste für:" },
        {
          type: "ul",
          items: [
            "Google Firebase Analytics",
            "Firebase Crashlytics",
            "Firebase Cloud Messaging",
            "Google AdMob",
            "Werbe- oder Trackingnetzwerke",
            "Externe Analyse- oder Statistikdienste",
          ],
        },
        {
          type: "p",
          text: "Es werden keine Nutzungsprofile erstellt und keine Spiel- oder Nutzerdaten ohne deine Veranlassung an Dritte weitergegeben. Die freiwillige Nutzung des Feedback-Formulars ist in Abschnitt 5.1 beschrieben.",
        },
        { type: "h3", text: "5.1 Feedback-Formular (Notion)" },
        {
          type: "p",
          text: "Die Übermittlung erfolgt auf Grundlage deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Du kannst sie jederzeit durch Nichtnutzung des Formulars widerrufen; die Rechtmäßigkeit der bis dahin erfolgten Übermittlung bleibt unberührt.",
        },
        {
          type: "p",
          text: "Eingesendete Nachrichten werden bei Notion gespeichert, bis die Anfrage bearbeitet ist, längstens 3 Monate, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen, und danach gelöscht.",
        },
      ],
    },
    {
      number: "6",
      slug: "speicherdauer",
      title: "Speicherdauer und Löschung",
      blocks: [
        {
          type: "p",
          text: "Deine Spielstände und Einstellungen bleiben auf deinem Gerät gespeichert, solange die App installiert ist und du die Daten nicht selbst löschst.",
        },
        {
          type: "p",
          text: "Du kannst einzelne Spielstände über die entsprechenden Funktionen innerhalb des Spiels löschen.",
        },
        {
          type: "p",
          text: "Bei einer Deinstallation der App werden die zugehörigen lokalen App-Daten durch das Betriebssystem entfernt.",
        },
        {
          type: "p",
          text: "Diagnosedaten lassen sich in den Einstellungen zurücksetzen; die Ein/Aus-Entscheidung bleibt dabei als Einstellung erhalten.",
        },
        {
          type: "p",
          text: "Da wir keine Spielstände oder Nutzerdaten auf eigenen Servern speichern, existiert bei uns keine zusätzliche Kopie, die separat gelöscht werden müsste.",
        },
      ],
    },
    {
      number: "7",
      slug: "rechtsgrundlage",
      title: "Rechtsgrundlage",
      blocks: [
        {
          type: "p",
          text: "Die App verarbeitet die von dir eingegebenen Spielinformationen lokal auf deinem Gerät, um die von dir gewünschten Spielfunktionen bereitzustellen.",
        },
        {
          type: "p",
          text: "Eine Übermittlung dieser Informationen an uns findet nicht statt. Wir erhalten dadurch keine Kenntnis von deinem Spielernamen, deinen Spielständen oder deinem Spielverhalten.",
        },
        {
          type: "p",
          text: "Soweit im Zusammenhang mit der Bereitstellung der App eine Verarbeitung personenbezogener Daten durch uns stattfindet, erfolgt diese ausschließlich im Rahmen der jeweils anwendbaren datenschutzrechtlichen Vorschriften.",
        },
      ],
    },
    {
      number: "8",
      slug: "google-play",
      title: "Google Play und Android",
      blocks: [
        { type: "p", text: "Captain Bean wird über Google Play bereitgestellt." },
        {
          type: "p",
          text: "Beim Herunterladen, Installieren und Aktualisieren der App können Google und das Android-Betriebssystem eigenständig technische und personenbezogene Daten verarbeiten. Diese Verarbeitung erfolgt außerhalb der eigentlichen Spielfunktionen und unterliegt den jeweiligen Datenschutzbestimmungen von Google.",
        },
        { type: "p", text: "Weitere Informationen findest du unter:" },
        {
          type: "link",
          label: "https://policies.google.com/privacy",
          href: "https://policies.google.com/privacy",
        },
      ],
    },
    {
      number: "9",
      slug: "datenschutzrechte",
      title: "Deine Datenschutzrechte",
      blocks: [
        {
          type: "p",
          text: "Soweit die Datenschutz-Grundverordnung (DSGVO) Anwendung findet, stehen dir insbesondere die folgenden Rechte zu:",
        },
        {
          type: "ul",
          items: [
            "Recht auf Auskunft",
            "Recht auf Berichtigung",
            "Recht auf Löschung",
            "Recht auf Einschränkung der Verarbeitung",
            "Recht auf Datenübertragbarkeit",
            "Recht auf Widerspruch, soweit die gesetzlichen Voraussetzungen erfüllt sind",
          ],
        },
        {
          type: "p",
          text: "Da wir über die App keine Spielstände oder Nutzerdaten auf eigenen Servern erhalten oder speichern, können wir in der Regel keine bei uns gespeicherten Spieldaten bereitstellen, ändern oder löschen.",
        },
        {
          type: "p",
          text: "Die auf deinem Gerät gespeicherten Daten kannst du direkt innerhalb des Spiels oder durch Deinstallation der App entfernen.",
        },
        {
          type: "p",
          text: "Du hast außerdem das Recht, dich bei einer zuständigen Datenschutzaufsichtsbehörde zu beschweren.",
        },
      ],
    },
    {
      number: "10",
      slug: "aenderungen",
      title: "Änderungen dieser Datenschutzerklärung",
      blocks: [
        {
          type: "p",
          text: "Wir können diese Datenschutzerklärung anpassen, wenn sich die technischen Funktionen oder die Datenverarbeitung der App ändern.",
        },
        {
          type: "p",
          text: "Insbesondere wird diese Erklärung aktualisiert, falls künftig Online-Dienste, Cloud-Speicherung, Werbung, Analysefunktionen oder andere externe Dienste integriert werden.",
        },
        { type: "p", text: "Es gilt die jeweils auf dieser Seite veröffentlichte Fassung." },
      ],
    },
    {
      number: "11",
      slug: "kontakt",
      title: "Kontakt",
      blocks: [
        {
          type: "p",
          text: "Bei Fragen zum Datenschutz oder zur Verarbeitung personenbezogener Daten kannst du uns kontaktieren:",
        },
        { type: "address", lines: ["Julian Böckmann"] },
        { type: "email", label: "E-Mail", text: "moin@julianboeckmann.de" },
      ],
    },
  ],
  closingNote:
    "Diese Datenschutzerklärung bezieht sich ausschließlich auf die Android-App Captain Bean. Die Datenverarbeitung beim Besuch der Website julianboeckmann.de ist davon getrennt zu betrachten und wird gegebenenfalls in einer eigenen Datenschutzerklärung beschrieben.",
};

const en: PrivacyDocument = {
  title: "Privacy Policy – Captain Bean",
  updatedLabel: "Last updated",
  updated: "December 10, 2026",
  sections: [
    {
      number: "1",
      slug: "controller",
      title: "Data Controller",
      blocks: [
        { type: "p", text: "The controller responsible for Captain Bean is:" },
        {
          type: "address",
          lines: ["Julian Böckmann", "Zum Ausspann 2a", "22419 Hamburg", "Germany"],
        },
        { type: "email", label: "Email", text: "moin@julianboeckmann.de" },
      ],
    },
    {
      number: "2",
      slug: "general-information",
      title: "General Information",
      blocks: [
        { type: "p", text: "Captain Bean is a game for Android devices that can be played offline." },
        {
          type: "p",
          emphasis: true,
          text: "We value your privacy. The app has been designed to minimise the processing of personal data.",
        },
        {
          type: "p",
          text: "An internet connection is not required for gameplay. The app does not provide user accounts, cloud synchronisation, analytics or tracking features, or integrated advertising.",
        },
        {
          type: "p",
          text: "The app does not transmit game or user data to us or to external service providers.",
        },
      ],
    },
    {
      number: "3",
      slug: "data-processed",
      title: "Data Processed by the App",
      blocks: [
        { type: "h3", text: "3.1 Player Name" },
        {
          type: "p",
          text: "When starting a new game, you may optionally enter a name for your save.",
        },
        {
          type: "ul",
          items: [
            "Providing a name is voluntary.",
            "The field may be left empty.",
            "The name is stored as part of your local game save.",
          ],
        },
        {
          type: "p",
          text: "We recommend not entering your full real name or other personal information.",
        },
        { type: "h3", text: "3.2 Game Saves" },
        {
          type: "p",
          text: "The app stores your game progress locally on your device, including:",
        },
        {
          type: "ul",
          items: [
            "Player name",
            "Game progress and results",
            "Scores and virtual currency, if the game uses them",
            "Other game-related information",
          ],
        },
        {
          type: "p",
          text: "This data is stored solely to allow you to continue your game later.",
        },
        { type: "h3", text: "3.3 Settings" },
        {
          type: "p",
          text: "Your game settings are also stored locally, for example:",
        },
        {
          type: "ul",
          items: [
            "Language",
            "Appearance and font",
            "Screen format",
            "Sound settings",
            "Display options",
          ],
        },
        { type: "h3", text: "3.4 Technical Display Information" },
        {
          type: "p",
          text: "To adapt the user interface, the app uses certain technical information, such as screen size, screen orientation, the available display area and the height of the virtual keyboard.",
        },
        {
          type: "p",
          text: "This information is used only locally for display purposes and is not transmitted to us.",
        },
        { type: "h3", text: "3.5 Local Usage Diagnostics" },
        {
          type: "p",
          text: "Collection is enabled by default and can be disabled in the app settings; the stored data can be reset there at any time. The app locally counts app launches, game starts and loaded saves on your device, each with a timestamp. This data is stored exclusively on the device and is not transmitted.",
        },
      ],
    },
    {
      number: "4",
      slug: "storage-and-security",
      title: "Storage and Security",
      blocks: [
        {
          type: "p",
          text: "Game saves and settings are stored in the app's private storage area on your device.",
        },
        {
          type: "p",
          text: "Other regular apps cannot normally access this storage area.",
        },
        {
          type: "p",
          text: "Game data is stored locally in files. The app does not currently apply additional encryption to the saves. Protection is provided in particular by the storage isolation of the Android operating system.",
        },
        {
          type: "p",
          text: "No game data is stored on our servers or synchronised with a cloud service.",
        },
        {
          type: "p",
          text: "Automatic Android cloud backup is disabled in the current export configuration.",
        },
      ],
    },
    {
      number: "5",
      slug: "data-transmission",
      title: "Data Transmission and Third Parties",
      blocks: [
        { type: "p", text: "The current version of the app does not integrate:" },
        {
          type: "ul",
          items: [
            "Google Firebase Analytics",
            "Firebase Crashlytics",
            "Firebase Cloud Messaging",
            "Google AdMob",
            "Advertising or tracking networks",
            "External analytics or statistics services",
          ],
        },
        {
          type: "p",
          text: "No user profiles are created, and no game or user data is shared with third parties without your action. Voluntary use of the feedback form is described in section 5.1.",
        },
        { type: "h3", text: "5.1 Feedback Form (Notion)" },
        {
          type: "p",
          text: "The transfer is based on your consent (Art. 6(1)(a) GDPR). You can withdraw it at any time by not using the form; the lawfulness of the transfer up to that point remains unaffected.",
        },
        {
          type: "p",
          text: "Submitted messages are stored in Notion until the request has been processed, for no longer than 3 months, unless statutory retention obligations require otherwise, and are deleted afterwards.",
        },
      ],
    },
    {
      number: "6",
      slug: "retention",
      title: "Storage Period and Deletion",
      blocks: [
        {
          type: "p",
          text: "Your game saves and settings remain on your device as long as the app is installed and you do not delete them yourself.",
        },
        {
          type: "p",
          text: "You can delete individual saves using the corresponding functions inside the game.",
        },
        {
          type: "p",
          text: "When you uninstall the app, the associated local app data is removed by the operating system.",
        },
        {
          type: "p",
          text: "Diagnostic data can be reset in the settings; the on/off choice is retained as a setting.",
        },
        {
          type: "p",
          text: "Because we do not store saves or user data on our own servers, we hold no additional copy that would need to be deleted separately.",
        },
      ],
    },
    {
      number: "7",
      slug: "legal-basis",
      title: "Legal Basis",
      blocks: [
        {
          type: "p",
          text: "The app processes the game information you enter locally on your device in order to provide the gameplay you request.",
        },
        {
          type: "p",
          text: "This information is not transmitted to us. We therefore do not learn your player name, your saves or your in-game behaviour.",
        },
        {
          type: "p",
          text: "Where we process personal data in connection with providing the app, this is done exclusively in accordance with the applicable data protection regulations.",
        },
      ],
    },
    {
      number: "8",
      slug: "google-play",
      title: "Google Play and Android",
      blocks: [
        { type: "p", text: "Captain Bean is distributed via Google Play." },
        {
          type: "p",
          text: "When you download, install or update the app, Google and the Android operating system may process technical and personal data independently. This processing takes place outside the actual game features and is subject to Google's respective privacy policies.",
        },
        { type: "p", text: "Further information:" },
        {
          type: "link",
          label: "https://policies.google.com/privacy",
          href: "https://policies.google.com/privacy",
        },
      ],
    },
    {
      number: "9",
      slug: "data-protection-rights",
      title: "Your Data Protection Rights",
      blocks: [
        {
          type: "p",
          text: "Where the General Data Protection Regulation (GDPR) applies, you have in particular the following rights:",
        },
        {
          type: "ul",
          items: [
            "Right of access",
            "Right to rectification",
            "Right to erasure",
            "Right to restriction of processing",
            "Right to data portability",
            "Right to object, where the legal requirements are met",
          ],
        },
        {
          type: "p",
          text: "Because we do not receive or store saves or user data on our own servers, we generally cannot provide, change or delete game data held by us.",
        },
        {
          type: "p",
          text: "You can remove the data stored on your device directly inside the game or by uninstalling the app.",
        },
        {
          type: "p",
          text: "You also have the right to lodge a complaint with a competent data protection supervisory authority.",
        },
      ],
    },
    {
      number: "10",
      slug: "changes",
      title: "Changes to This Privacy Policy",
      blocks: [
        {
          type: "p",
          text: "We may update this privacy policy if the app's technical features or data processing change.",
        },
        {
          type: "p",
          text: "The policy will in particular be updated if online services, cloud storage, advertising, analytics or other external services are added in the future.",
        },
        { type: "p", text: "The version published on this page applies." },
      ],
    },
    {
      number: "11",
      slug: "contact",
      title: "Contact",
      blocks: [
        {
          type: "p",
          text: "If you have questions about privacy or the processing of personal data, you can contact us:",
        },
        { type: "address", lines: ["Julian Böckmann"] },
        { type: "email", label: "Email", text: "moin@julianboeckmann.de" },
      ],
    },
  ],
  closingNote:
    "This privacy policy applies exclusively to the Android app Captain Bean. Data processing when visiting julianboeckmann.de is separate and may be described in a dedicated website privacy policy.",
};

const fr: PrivacyDocument = {
  title: "Politique de confidentialité – Captain Bean",
  updatedLabel: "Dernière mise à jour",
  updated: "10 décembre 2026",
  sections: [
    {
      number: "1",
      slug: "responsable-du-traitement",
      title: "Responsable du traitement",
      blocks: [
        { type: "p", text: "Le responsable du traitement pour l'application Captain Bean est :" },
        {
          type: "address",
          lines: ["Julian Böckmann", "Zum Ausspann 2a", "22419 Hambourg", "Allemagne"],
        },
        { type: "email", label: "E-mail", text: "moin@julianboeckmann.de" },
      ],
    },
    {
      number: "2",
      slug: "informations-generales",
      title: "Informations générales",
      blocks: [
        {
          type: "p",
          text: "Captain Bean est un jeu pour appareils Android qui peut être joué hors ligne.",
        },
        {
          type: "p",
          emphasis: true,
          text: "La protection de votre vie privée nous tient à cœur. L'application a été conçue pour traiter le moins de données personnelles possible.",
        },
        {
          type: "p",
          text: "Aucune connexion Internet n'est nécessaire pour jouer. L'application ne propose pas de comptes utilisateur, de synchronisation cloud, de fonctions d'analyse ou de suivi, ni de publicité intégrée.",
        },
        {
          type: "p",
          text: "L'application ne transmet aucune donnée de jeu ou donnée utilisateur à nous ou à des prestataires externes.",
        },
      ],
    },
    {
      number: "3",
      slug: "quelles-donnees",
      title: "Quelles données l'application traite-t-elle ?",
      blocks: [
        { type: "h3", text: "3.1 Nom du joueur" },
        {
          type: "p",
          text: "Lorsque vous démarrez une nouvelle partie, vous pouvez facultativement saisir un nom pour votre sauvegarde.",
        },
        {
          type: "ul",
          items: [
            "La saisie est facultative.",
            "Le champ peut rester vide.",
            "Le nom est enregistré dans votre sauvegarde locale.",
          ],
        },
        {
          type: "p",
          text: "Nous vous recommandons de ne pas saisir votre nom réel complet ni d'autres informations personnelles.",
        },
        { type: "h3", text: "3.2 Sauvegardes" },
        {
          type: "p",
          text: "L'application enregistre localement votre progression sur votre appareil, notamment :",
        },
        {
          type: "ul",
          items: [
            "Nom du joueur",
            "Progression et résultats du jeu",
            "Points et crédits virtuels, si le jeu en utilise",
            "Autres informations de jeu",
          ],
        },
        {
          type: "p",
          text: "Ces données sont enregistrées uniquement pour vous permettre de reprendre votre partie plus tard.",
        },
        { type: "h3", text: "3.3 Paramètres" },
        {
          type: "p",
          text: "Vos paramètres de jeu sont également enregistrés localement, par exemple :",
        },
        {
          type: "ul",
          items: [
            "Langue",
            "Apparence et police",
            "Format d'écran",
            "Réglages du son",
            "Options d'affichage",
          ],
        },
        { type: "h3", text: "3.4 Informations techniques d'affichage" },
        {
          type: "p",
          text: "Pour adapter l'interface, l'application utilise certaines informations techniques, par exemple la taille de l'écran, l'orientation de l'écran, la zone d'affichage disponible et la hauteur du clavier virtuel.",
        },
        {
          type: "p",
          text: "Ces informations sont utilisées uniquement localement pour l'affichage et ne nous sont pas transmises.",
        },
        { type: "h3", text: "3.5 Diagnostic d'utilisation local" },
        {
          type: "p",
          text: "La collecte est activée par défaut et peut être désactivée dans les paramètres de l'application ; les données enregistrées peuvent y être réinitialisées à tout moment. L'application compte localement sur votre appareil les lancements de l'application, les débuts de partie et les sauvegardes chargées, chacun avec un horodatage. Ces données sont stockées exclusivement sur l'appareil et ne sont pas transmises.",
        },
      ],
    },
    {
      number: "4",
      slug: "stockage-et-securite",
      title: "Stockage et sécurité",
      blocks: [
        {
          type: "p",
          text: "Les sauvegardes et les paramètres sont stockés dans l'espace privé de l'application sur votre appareil.",
        },
        {
          type: "p",
          text: "Les autres applications ordinaires ne peuvent généralement pas accéder à cet espace.",
        },
        {
          type: "p",
          text: "Les données du jeu sont enregistrées localement dans des fichiers. L'application ne prévoit actuellement pas de chiffrement supplémentaire des sauvegardes. Leur protection repose principalement sur les mécanismes d'isolation du stockage du système d'exploitation Android.",
        },
        {
          type: "p",
          text: "Aucune donnée de jeu n'est stockée sur nos serveurs ni synchronisée avec un service cloud.",
        },
        {
          type: "p",
          text: "La sauvegarde automatique Android dans le cloud est désactivée dans la configuration d'exportation actuelle.",
        },
      ],
    },
    {
      number: "5",
      slug: "transmission-des-donnees",
      title: "Transmission des données et services tiers",
      blocks: [
        { type: "p", text: "La version actuelle de l'application n'intègre pas :" },
        {
          type: "ul",
          items: [
            "Google Firebase Analytics",
            "Firebase Crashlytics",
            "Firebase Cloud Messaging",
            "Google AdMob",
            "De réseaux publicitaires ou de suivi",
            "De services externes d'analyse ou de statistiques",
          ],
        },
        {
          type: "p",
          text: "Aucun profil utilisateur n'est créé et aucune donnée de jeu ou donnée utilisateur n'est communiquée à des tiers sans votre intervention. L'utilisation facultative du formulaire de feedback est décrite à la section 5.1.",
        },
        { type: "h3", text: "5.1 Formulaire de feedback (Notion)" },
        {
          type: "p",
          text: "La transmission repose sur votre consentement (art. 6, par. 1, point a, du RGPD). Vous pouvez le retirer à tout moment en n'utilisant pas le formulaire ; la licéité de la transmission effectuée jusqu'à ce moment reste inchangée.",
        },
        {
          type: "p",
          text: "Les messages envoyés sont conservés chez Notion jusqu'au traitement de la demande, pour une durée maximale de 3 mois, sauf obligation légale de conservation contraire, puis supprimés.",
        },
      ],
    },
    {
      number: "6",
      slug: "conservation",
      title: "Conservation et suppression des données",
      blocks: [
        {
          type: "p",
          text: "Vos sauvegardes et paramètres restent sur votre appareil tant que l'application est installée et que vous ne les supprimez pas vous-même.",
        },
        {
          type: "p",
          text: "Vous pouvez supprimer des sauvegardes individuelles à l'aide des fonctions correspondantes du jeu.",
        },
        {
          type: "p",
          text: "Lorsque vous désinstallez l'application, les données locales associées sont supprimées par le système d'exploitation.",
        },
        {
          type: "p",
          text: "Les données de diagnostic peuvent être réinitialisées dans les paramètres ; le choix activé/désactivé est conservé en tant que paramètre.",
        },
        {
          type: "p",
          text: "Comme nous ne stockons aucune sauvegarde ni donnée utilisateur sur nos propres serveurs, nous ne détenons aucune copie supplémentaire nécessitant une suppression distincte.",
        },
      ],
    },
    {
      number: "7",
      slug: "base-juridique",
      title: "Base juridique",
      blocks: [
        {
          type: "p",
          text: "L'application traite localement sur votre appareil les informations de jeu que vous saisissez afin de fournir les fonctionnalités de jeu que vous demandez.",
        },
        {
          type: "p",
          text: "Ces informations ne nous sont pas transmises. Nous ne recevons donc aucune information concernant votre nom de joueur, vos sauvegardes ou votre comportement dans le jeu.",
        },
        {
          type: "p",
          text: "Dans la mesure où nous traitons des données personnelles dans le cadre de la fourniture de l'application, ce traitement est effectué exclusivement conformément aux dispositions applicables en matière de protection des données.",
        },
      ],
    },
    {
      number: "8",
      slug: "google-play",
      title: "Google Play et Android",
      blocks: [
        { type: "p", text: "Captain Bean est distribué via Google Play." },
        {
          type: "p",
          text: "Lors du téléchargement, de l'installation et de la mise à jour de l'application, Google et le système d'exploitation Android peuvent traiter indépendamment des données techniques et personnelles. Ce traitement a lieu en dehors des fonctionnalités propres au jeu et est soumis aux politiques de confidentialité respectives de Google.",
        },
        { type: "p", text: "Plus d'informations :" },
        {
          type: "link",
          label: "https://policies.google.com/privacy",
          href: "https://policies.google.com/privacy",
        },
      ],
    },
    {
      number: "9",
      slug: "droits",
      title: "Vos droits en matière de protection des données",
      blocks: [
        {
          type: "p",
          text: "Lorsque le RGPD s'applique, vous disposez notamment des droits d'accès, de rectification, d'effacement, de limitation du traitement, de portabilité et d'opposition, dans les conditions prévues par la loi.",
        },
        {
          type: "p",
          text: "Comme nous ne recevons ni ne stockons sur nos serveurs les sauvegardes ou les données utilisateur par l'intermédiaire de l'application, nous ne pouvons généralement pas fournir, modifier ou supprimer les données de jeu stockées par nos soins.",
        },
        {
          type: "p",
          text: "Vous pouvez supprimer les données présentes sur votre appareil directement dans le jeu ou en désinstallant l'application.",
        },
        {
          type: "p",
          text: "Vous avez également le droit d'introduire une réclamation auprès d'une autorité de contrôle compétente en matière de protection des données.",
        },
      ],
    },
    {
      number: "10",
      slug: "modifications",
      title: "Modifications de cette politique",
      blocks: [
        {
          type: "p",
          text: "Cette politique pourra être mise à jour si les fonctionnalités techniques ou les pratiques de traitement des données de l'application évoluent.",
        },
        {
          type: "p",
          text: "Elle sera notamment actualisée en cas d'intégration de services en ligne, de stockage cloud, de publicité, de fonctions d'analyse ou d'autres services externes.",
        },
        { type: "p", text: "La version publiée sur cette page est la version applicable." },
      ],
    },
    {
      number: "11",
      slug: "contact",
      title: "Contact",
      blocks: [
        {
          type: "p",
          text: "Pour toute question relative à la confidentialité ou au traitement des données personnelles, vous pouvez nous contacter :",
        },
        { type: "address", lines: ["Julian Böckmann"] },
        { type: "email", label: "E-mail", text: "moin@julianboeckmann.de" },
      ],
    },
  ],
  closingNote:
    "La présente politique de confidentialité s'applique exclusivement à l'application Android Captain Bean. Le traitement des données lié aux visites de julianboeckmann.de est distinct et peut être décrit dans une politique de confidentialité spécifique au site web.",
};

const it: PrivacyDocument = {
  title: "Informativa sulla privacy – Captain Bean",
  updatedLabel: "Ultimo aggiornamento",
  updated: "10 dicembre 2026",
  sections: [
    {
      number: "1",
      slug: "titolare-del-trattamento",
      title: "Titolare del trattamento",
      blocks: [
        { type: "p", text: "Il titolare del trattamento per l'app Captain Bean è:" },
        {
          type: "address",
          lines: ["Julian Böckmann", "Zum Ausspann 2a", "22419 Amburgo", "Germania"],
        },
        { type: "email", label: "E-mail", text: "moin@julianboeckmann.de" },
      ],
    },
    {
      number: "2",
      slug: "informazioni-generali",
      title: "Informazioni generali",
      blocks: [
        {
          type: "p",
          text: "Captain Bean è un gioco per dispositivi Android che si può giocare offline.",
        },
        {
          type: "p",
          emphasis: true,
          text: "La tutela della tua privacy ci sta a cuore. L'app è stata sviluppata per trattare il minor numero possibile di dati personali.",
        },
        {
          type: "p",
          text: "Per giocare non serve una connessione a Internet. L'app non offre account utente, sincronizzazione cloud, funzioni di analisi o tracciamento e nessuna pubblicità integrata.",
        },
        {
          type: "p",
          text: "L'app non trasmette dati di gioco o dati dell'utente a noi né a fornitori esterni.",
        },
      ],
    },
    {
      number: "3",
      slug: "quali-dati",
      title: "Quali dati tratta l'app?",
      blocks: [
        { type: "h3", text: "3.1 Nome del giocatore" },
        {
          type: "p",
          text: "Quando inizi una nuova partita puoi inserire facoltativamente un nome per il tuo salvataggio.",
        },
        {
          type: "ul",
          items: [
            "L'inserimento è facoltativo.",
            "Il campo può restare vuoto.",
            "Il nome viene salvato come parte del salvataggio locale.",
          ],
        },
        {
          type: "p",
          text: "Ti consigliamo di non inserire il tuo nome reale completo o altre informazioni personali.",
        },
        { type: "h3", text: "3.2 Salvataggi" },
        {
          type: "p",
          text: "L'app salva localmente i progressi di gioco sul tuo dispositivo, ad esempio:",
        },
        {
          type: "ul",
          items: [
            "Nome del giocatore",
            "Progressi e risultati di gioco",
            "Punti e valuta virtuale, se il gioco la utilizza",
            "Altre informazioni di gioco",
          ],
        },
        {
          type: "p",
          text: "Questi dati vengono salvati solo per permetterti di riprendere la partita in seguito.",
        },
        { type: "h3", text: "3.3 Impostazioni" },
        {
          type: "p",
          text: "Anche le impostazioni di gioco vengono salvate localmente, ad esempio:",
        },
        {
          type: "ul",
          items: [
            "Lingua",
            "Aspetto e carattere",
            "Formato dello schermo",
            "Impostazioni audio",
            "Opzioni di visualizzazione",
          ],
        },
        { type: "h3", text: "3.4 Informazioni tecniche di visualizzazione" },
        {
          type: "p",
          text: "Per adattare l'interfaccia, l'app utilizza alcune informazioni tecniche, ad esempio dimensioni dello schermo, orientamento, area di visualizzazione disponibile e altezza della tastiera virtuale.",
        },
        {
          type: "p",
          text: "Queste informazioni vengono usate solo localmente per la visualizzazione e non vengono trasmesse a noi.",
        },
        { type: "h3", text: "3.5 Diagnostica d'uso locale" },
        {
          type: "p",
          text: "La raccolta è attiva per impostazione predefinita e può essere disattivata nelle impostazioni dell'app; i dati salvati possono essere azzerati lì in qualsiasi momento. L'app conta localmente sul dispositivo gli avvii dell'app, gli avvii di partita e i salvataggi caricati, ciascuno con data e ora. Questi dati vengono salvati esclusivamente sul dispositivo e non vengono trasmessi.",
        },
      ],
    },
    {
      number: "4",
      slug: "conservazione-e-sicurezza",
      title: "Conservazione e sicurezza",
      blocks: [
        {
          type: "p",
          text: "I salvataggi e le impostazioni vengono memorizzati nell'area privata dell'app sul tuo dispositivo.",
        },
        {
          type: "p",
          text: "Le altre app normali non possono accedere a quest'area.",
        },
        {
          type: "p",
          text: "I dati di gioco vengono salvati localmente in file. Al momento l'app non applica una crittografia aggiuntiva ai salvataggi. La protezione è garantita soprattutto dall'isolamento dello spazio di archiviazione del sistema Android.",
        },
        {
          type: "p",
          text: "Non avviene alcun salvataggio sui nostri server né alcuna sincronizzazione con un servizio cloud.",
        },
        {
          type: "p",
          text: "Il backup automatico di Android nel cloud è disattivato nella configurazione di esportazione attuale.",
        },
      ],
    },
    {
      number: "5",
      slug: "trasmissione-dei-dati",
      title: "Trasmissione dei dati e terze parti",
      blocks: [
        { type: "p", text: "La versione attuale dell'app non integra:" },
        {
          type: "ul",
          items: [
            "Google Firebase Analytics",
            "Firebase Crashlytics",
            "Firebase Cloud Messaging",
            "Google AdMob",
            "Reti pubblicitarie o di tracciamento",
            "Servizi esterni di analisi o statistiche",
          ],
        },
        {
          type: "p",
          text: "Non vengono creati profili utente e nessun dato di gioco o dato dell'utente viene condiviso con terze parti senza un tuo intervento. L'uso facoltativo del modulo di feedback è descritto nella sezione 5.1.",
        },
        { type: "h3", text: "5.1 Modulo di feedback (Notion)" },
        {
          type: "p",
          text: "La trasmissione avviene sulla base del tuo consenso (art. 6, par. 1, lett. a, GDPR). Puoi revocarlo in qualsiasi momento non utilizzando il modulo; la liceità della trasmissione avvenuta fino a quel momento resta invariata.",
        },
        {
          type: "p",
          text: "I messaggi inviati vengono conservati presso Notion fino alla gestione della richiesta, per un massimo di 3 mesi, salvo obblighi legali di conservazione, e poi cancellati.",
        },
      ],
    },
    {
      number: "6",
      slug: "durata-della-conservazione",
      title: "Durata della conservazione e cancellazione",
      blocks: [
        {
          type: "p",
          text: "I tuoi salvataggi e le impostazioni restano sul dispositivo finché l'app è installata e non li elimini tu stesso.",
        },
        {
          type: "p",
          text: "Puoi eliminare singoli salvataggi tramite le funzioni corrispondenti nel gioco.",
        },
        {
          type: "p",
          text: "Se disinstalli l'app, il sistema operativo rimuove i relativi dati locali.",
        },
        {
          type: "p",
          text: "I dati di diagnostica si possono azzerare nelle impostazioni; la scelta attivo/disattivo resta salvata come impostazione.",
        },
        {
          type: "p",
          text: "Poiché non salviamo salvataggi o dati utente su nostri server, non esiste presso di noi una copia aggiuntiva da eliminare separatamente.",
        },
      ],
    },
    {
      number: "7",
      slug: "base-giuridica",
      title: "Base giuridica",
      blocks: [
        {
          type: "p",
          text: "L'app tratta localmente sul tuo dispositivo le informazioni di gioco che inserisci per offrire le funzioni di gioco che richiedi.",
        },
        {
          type: "p",
          text: "Queste informazioni non ci vengono trasmesse. Non veniamo quindi a conoscenza del tuo nome del giocatore, dei tuoi salvataggi o del tuo comportamento di gioco.",
        },
        {
          type: "p",
          text: "Se nell'ambito della fornitura dell'app trattiamo dati personali, lo facciamo esclusivamente nel rispetto delle norme applicabili in materia di protezione dei dati.",
        },
      ],
    },
    {
      number: "8",
      slug: "google-play",
      title: "Google Play e Android",
      blocks: [
        { type: "p", text: "Captain Bean è distribuito tramite Google Play." },
        {
          type: "p",
          text: "Durante il download, l'installazione e l'aggiornamento dell'app, Google e il sistema operativo Android possono trattare autonomamente dati tecnici e personali. Questo trattamento avviene al di fuori delle funzioni di gioco e segue le rispettive informative sulla privacy di Google.",
        },
        { type: "p", text: "Ulteriori informazioni:" },
        {
          type: "link",
          label: "https://policies.google.com/privacy",
          href: "https://policies.google.com/privacy",
        },
      ],
    },
    {
      number: "9",
      slug: "diritti",
      title: "I tuoi diritti in materia di privacy",
      blocks: [
        {
          type: "p",
          text: "Se si applica il Regolamento generale sulla protezione dei dati (GDPR), hai in particolare i seguenti diritti:",
        },
        {
          type: "ul",
          items: [
            "Diritto di accesso",
            "Diritto di rettifica",
            "Diritto alla cancellazione",
            "Diritto di limitazione del trattamento",
            "Diritto alla portabilità dei dati",
            "Diritto di opposizione, se sussistono i presupposti di legge",
          ],
        },
        {
          type: "p",
          text: "Poiché tramite l'app non riceviamo né salviamo salvataggi o dati utente su nostri server, di norma non possiamo fornire, modificare o cancellare dati di gioco conservati da noi.",
        },
        {
          type: "p",
          text: "I dati salvati sul tuo dispositivo puoi rimuoverli direttamente nel gioco o disinstallando l'app.",
        },
        {
          type: "p",
          text: "Hai inoltre il diritto di presentare reclamo a un'autorità di controllo competente.",
        },
      ],
    },
    {
      number: "10",
      slug: "modifiche",
      title: "Modifiche alla presente informativa",
      blocks: [
        {
          type: "p",
          text: "Possiamo aggiornare la presente informativa se cambiano le funzioni tecniche o il trattamento dei dati dell'app.",
        },
        {
          type: "p",
          text: "L'informativa viene aggiornata in particolare se in futuro vengono integrati servizi online, archiviazione cloud, pubblicità, funzioni di analisi o altri servizi esterni.",
        },
        { type: "p", text: "Si applica la versione pubblicata di volta in volta su questa pagina." },
      ],
    },
    {
      number: "11",
      slug: "contatti",
      title: "Contatti",
      blocks: [
        {
          type: "p",
          text: "Per domande sulla privacy o sul trattamento dei dati personali puoi contattarci:",
        },
        { type: "address", lines: ["Julian Böckmann"] },
        { type: "email", label: "E-mail", text: "moin@julianboeckmann.de" },
      ],
    },
  ],
  closingNote:
    "La presente informativa riguarda esclusivamente l'app Android Captain Bean. Il trattamento dei dati durante la visita a julianboeckmann.de è separato e può essere descritto in un'informativa dedicata al sito.",
};

const es: PrivacyDocument = {
  title: "Política de privacidad – Captain Bean",
  updatedLabel: "Última actualización",
  updated: "10 de diciembre de 2026",
  sections: [
    {
      number: "1",
      slug: "responsable-del-tratamiento",
      title: "Responsable del tratamiento",
      blocks: [
        { type: "p", text: "El responsable del tratamiento de la app Captain Bean es:" },
        {
          type: "address",
          lines: ["Julian Böckmann", "Zum Ausspann 2a", "22419 Hamburgo", "Alemania"],
        },
        { type: "email", label: "Correo electrónico", text: "moin@julianboeckmann.de" },
      ],
    },
    {
      number: "2",
      slug: "informacion-general",
      title: "Información general",
      blocks: [
        {
          type: "p",
          text: "Captain Bean es un juego para dispositivos Android que se puede jugar sin conexión.",
        },
        {
          type: "p",
          emphasis: true,
          text: "La protección de tu privacidad nos importa. La app se ha diseñado para tratar el menor número posible de datos personales.",
        },
        {
          type: "p",
          text: "No se necesita conexión a Internet para jugar. La app no ofrece cuentas de usuario, sincronización en la nube, funciones de análisis o seguimiento ni publicidad integrada.",
        },
        {
          type: "p",
          text: "La app no transmite datos de juego ni datos del usuario a nosotros ni a proveedores externos.",
        },
      ],
    },
    {
      number: "3",
      slug: "que-datos",
      title: "¿Qué datos trata la app?",
      blocks: [
        { type: "h3", text: "3.1 Nombre del jugador" },
        {
          type: "p",
          text: "Al empezar una partida nueva puedes introducir, de forma voluntaria, un nombre para tu partida guardada.",
        },
        {
          type: "ul",
          items: [
            "La introducción es voluntaria.",
            "El campo puede quedar vacío.",
            "El nombre se guarda como parte de tu partida guardada local.",
          ],
        },
        {
          type: "p",
          text: "Te recomendamos no introducir tu nombre real completo ni otros datos personales.",
        },
        { type: "h3", text: "3.2 Partidas guardadas" },
        {
          type: "p",
          text: "La app guarda tu progreso localmente en tu dispositivo, por ejemplo:",
        },
        {
          type: "ul",
          items: [
            "Nombre del jugador",
            "Progreso y resultados",
            "Puntos y moneda virtual, si el juego la utiliza",
            "Otra información del juego",
          ],
        },
        {
          type: "p",
          text: "Estos datos se guardan solo para que puedas continuar tu partida más tarde.",
        },
        { type: "h3", text: "3.3 Ajustes" },
        {
          type: "p",
          text: "Tus ajustes de juego también se guardan localmente, por ejemplo:",
        },
        {
          type: "ul",
          items: [
            "Idioma",
            "Apariencia y tipografía",
            "Formato de pantalla",
            "Ajustes de sonido",
            "Opciones de visualización",
          ],
        },
        { type: "h3", text: "3.4 Información técnica de visualización" },
        {
          type: "p",
          text: "Para adaptar la interfaz, la app usa cierta información técnica, como el tamaño de pantalla, la orientación, el área de visualización disponible y la altura del teclado virtual.",
        },
        {
          type: "p",
          text: "Esta información se usa solo localmente para la visualización y no se transmite a nosotros.",
        },
        { type: "h3", text: "3.5 Diagnóstico de uso local" },
        {
          type: "p",
          text: "El registro está activado por defecto y puede desactivarse en los ajustes de la app; los datos guardados pueden restablecerse allí en cualquier momento. La app cuenta localmente en tu dispositivo inicios de la app, inicios de partida y partidas guardadas cargadas, cada uno con fecha y hora. Estos datos se guardan exclusivamente en el dispositivo y no se transmiten.",
        },
      ],
    },
    {
      number: "4",
      slug: "almacenamiento-y-seguridad",
      title: "Almacenamiento y seguridad",
      blocks: [
        {
          type: "p",
          text: "Las partidas guardadas y los ajustes se almacenan en el área privada de la app en tu dispositivo.",
        },
        {
          type: "p",
          text: "Otras apps normales no pueden acceder a esta área.",
        },
        {
          type: "p",
          text: "Los datos del juego se guardan localmente en archivos. Actualmente la app no aplica un cifrado adicional a las partidas guardadas. La protección se basa sobre todo en el aislamiento de almacenamiento del sistema Android.",
        },
        {
          type: "p",
          text: "No se guardan datos en nuestros servidores ni se sincronizan con un servicio en la nube.",
        },
        {
          type: "p",
          text: "La copia de seguridad automática de Android en la nube está desactivada en la configuración de exportación actual.",
        },
      ],
    },
    {
      number: "5",
      slug: "transferencia-de-datos",
      title: "Transferencia de datos y terceros",
      blocks: [
        { type: "p", text: "La versión actual de la app no integra:" },
        {
          type: "ul",
          items: [
            "Google Firebase Analytics",
            "Firebase Crashlytics",
            "Firebase Cloud Messaging",
            "Google AdMob",
            "Redes publicitarias o de seguimiento",
            "Servicios externos de análisis o estadísticas",
          ],
        },
        {
          type: "p",
          text: "No se crean perfiles de usuario ni se comparten datos del juego o de los usuarios con terceros sin tu intervención. El uso voluntario del formulario de comentarios se describe en el apartado 5.1.",
        },
        { type: "h3", text: "5.1 Formulario de comentarios (Notion)" },
        {
          type: "p",
          text: "La transmisión se basa en tu consentimiento (art. 6, apartado 1, letra a, RGPD). Puedes retirarlo en cualquier momento dejando de utilizar el formulario; la licitud de la transmisión realizada hasta ese momento no se verá afectada.",
        },
        {
          type: "p",
          text: "Los mensajes enviados se almacenan en Notion hasta que se tramite la solicitud, durante un máximo de 3 meses, salvo que existan obligaciones legales de conservación, y después se eliminan.",
        },
      ],
    },
    {
      number: "6",
      slug: "plazo-de-conservacion",
      title: "Plazo de conservación y eliminación",
      blocks: [
        {
          type: "p",
          text: "Tus partidas guardadas y ajustes permanecen en tu dispositivo mientras la app esté instalada y no los elimines tú mismo.",
        },
        {
          type: "p",
          text: "Puedes eliminar partidas guardadas concretas con las funciones correspondientes dentro del juego.",
        },
        {
          type: "p",
          text: "Si desinstalas la app, el sistema operativo elimina los datos locales asociados.",
        },
        {
          type: "p",
          text: "Los datos de diagnóstico se pueden restablecer en los ajustes; la decisión de activar o desactivar se conserva como ajuste.",
        },
        {
          type: "p",
          text: "Como no guardamos partidas ni datos de usuario en servidores propios, no existe en nosotros una copia adicional que haya que eliminar por separado.",
        },
      ],
    },
    {
      number: "7",
      slug: "base-juridica",
      title: "Base jurídica",
      blocks: [
        {
          type: "p",
          text: "La app trata localmente en tu dispositivo la información de juego que introduces para ofrecerte las funciones que solicitas.",
        },
        {
          type: "p",
          text: "Esta información no se nos transmite. Por tanto, no conocemos tu nombre de jugador, tus partidas guardadas ni tu comportamiento en el juego.",
        },
        {
          type: "p",
          text: "Si en relación con la prestación de la app tratamos datos personales, lo hacemos exclusivamente conforme a la normativa aplicable de protección de datos.",
        },
      ],
    },
    {
      number: "8",
      slug: "google-play",
      title: "Google Play y Android",
      blocks: [
        { type: "p", text: "Captain Bean se distribuye a través de Google Play." },
        {
          type: "p",
          text: "Al descargar, instalar y actualizar la app, Google y el sistema operativo Android pueden tratar por su cuenta datos técnicos y personales. Este tratamiento ocurre fuera de las funciones del juego y se rige por las respectivas políticas de privacidad de Google.",
        },
        { type: "p", text: "Más información:" },
        {
          type: "link",
          label: "https://policies.google.com/privacy",
          href: "https://policies.google.com/privacy",
        },
      ],
    },
    {
      number: "9",
      slug: "derechos",
      title: "Tus derechos de protección de datos",
      blocks: [
        {
          type: "p",
          text: "Cuando se aplica el Reglamento General de Protección de Datos (RGPD), tienes en particular los siguientes derechos:",
        },
        {
          type: "ul",
          items: [
            "Derecho de acceso",
            "Derecho de rectificación",
            "Derecho de supresión",
            "Derecho a la limitación del tratamiento",
            "Derecho a la portabilidad de los datos",
            "Derecho de oposición, cuando se cumplan los requisitos legales",
          ],
        },
        {
          type: "p",
          text: "Como no recibimos ni almacenamos partidas ni datos de usuario en servidores propios, por lo general no podemos facilitar, modificar ni eliminar datos de juego guardados por nosotros.",
        },
        {
          type: "p",
          text: "Los datos guardados en tu dispositivo puedes eliminarlos dentro del juego o desinstalando la app.",
        },
        {
          type: "p",
          text: "También tienes derecho a reclamar ante una autoridad de control competente en materia de protección de datos.",
        },
      ],
    },
    {
      number: "10",
      slug: "cambios",
      title: "Cambios en esta política de privacidad",
      blocks: [
        {
          type: "p",
          text: "Podemos modificar esta política si cambian las funciones técnicas o el tratamiento de datos de la app.",
        },
        {
          type: "p",
          text: "La política se actualiza en particular si en el futuro se integran servicios en línea, almacenamiento en la nube, publicidad, análisis u otros servicios externos.",
        },
        { type: "p", text: "Se aplica la versión publicada en esta página." },
      ],
    },
    {
      number: "11",
      slug: "contacto",
      title: "Contacto",
      blocks: [
        {
          type: "p",
          text: "Si tienes preguntas sobre privacidad o sobre el tratamiento de datos personales, puedes contactarnos:",
        },
        { type: "address", lines: ["Julian Böckmann"] },
        { type: "email", label: "Correo electrónico", text: "moin@julianboeckmann.de" },
      ],
    },
  ],
  closingNote:
    "Esta política de privacidad se refiere exclusivamente a la app Android Captain Bean. El tratamiento de datos al visitar julianboeckmann.de es independiente y puede describirse en una política de privacidad propia del sitio web.",
};

export const captainBeanPrivacyDocuments: Partial<Record<PrivacyLanguageCode, PrivacyDocument>> = {
  de,
  en,
  fr,
  it,
  es,
};
